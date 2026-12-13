# Hotel Room Booking System

A simple full-stack, distributed hotel room booking system for a university group project.
Day 1 built the runnable skeleton: one React app, three small Node.js services, MongoDB and
Docker Compose. Day 2 adds the auth-service: staff accounts, login, JWT protection and roles.

## What is inside

- `client/`: React + Vite frontend with the public hotel site, the staff portal and the service status page.
- `services/auth-service/`: Express service for staff accounts, login and JWT-protected routes (port 4001).
- `services/hotel-api-service/`: Express service for future hotel and booking work (port 4002).
- `services/realtime-service/`: Express + Socket.IO service for future real-time updates (port 4003).
- `docker-compose.yml`: Starts MongoDB and all app containers with one command.

## Current scope

Day 1 scaffold:

- service structure and health endpoints
- Docker files
- linting, formatting and one simple test per service

Day 2 auth-service:

- `User` model with a hashed password and receptionist / admin roles
- staff login, admin-created staff accounts, `me` and temporary role-check routes
- JWT authentication and role middleware
- an idempotent seed command that creates the first admin
- central JSON error handling and request validation
- unit and integration tests

Day 3 staff portal:

- admin-only Users CRUD (`/users`) with search, filtering, pagination and safety rules
- a React client with a public site and a staff portal
- GitHub Actions CI for the services, the client and Docker Compose
- `docs/ENTITY_TEMPLATE.md`, a step-by-step guide for turning `/users` into the next
  admin-only resource

Not built yet: bookings and hotel data, real-time booking events, refresh tokens,
password reset and email verification.

## Prerequisites

- Docker Desktop (or Docker Engine + Docker Compose)
- Node.js 20.19+ (only needed if you want to run lint/tests outside Docker; the Docker image uses `node:20-alpine`)

## Run with Docker

1. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell you can use:

   ```powershell
   Copy-Item .env.example .env
   ```

2. Open `.env` and replace the `JWT_SECRET` placeholder with a long random string.
   All three backend services must receive the **same** secret, which is why it is a shared
   root value in `docker-compose.yml`. Never commit the real `.env` file.

3. Build and start everything:

   ```bash
   docker compose up --build
   ```

4. Open the app:

   - Frontend: http://localhost:5173

## Ports

| Service           | URL / Port                | Notes                                                |
| ----------------- | ------------------------- | ---------------------------------------------------- |
| Client (React)    | http://localhost:5173     | Vite dev server                                      |
| Auth service      | http://localhost:4001     | `GET /health` and all `/auth` routes                 |
| Hotel API service | http://localhost:4002     | `GET /health`                                        |
| Realtime service  | http://localhost:4003     | `GET /health` and Socket.IO                          |
| MongoDB           | mongodb://localhost:27017 | Data stored in the `hotel_booking` database / volume |

## Health checks

With the stack running, check each service:

```bash
curl http://localhost:4001/health
curl http://localhost:4002/health
curl http://localhost:4003/health
```

Expected shape:

- Auth/API: `{"status":"ok","service":"auth-service","db":"connected"}` (or `disconnected`)
- Realtime: `{"status":"ok","service":"realtime-service"}`

## Authentication API

Base URL: `http://localhost:4001`. All requests and responses use JSON.

Every error response has this shape:

```json
{ "error": { "code": "ERROR_CODE", "message": "Human-readable message" } }
```

### Staff-only model

The auth-service only manages hotel staff. There is no public registration: the first
`admin` is created with the seed command, and that admin then creates `receptionist`
accounts through `POST /auth/staff`. The only roles are `receptionist` and `admin`.

### Endpoint summary

| Method | Path               | Auth needed         | Success | Error codes                                                            |
| ------ | ------------------ | ------------------- | ------- | ---------------------------------------------------------------------- |
| POST   | `/auth/login`      | No                  | 200     | 400 validation, 401 invalid email or password                          |
| POST   | `/auth/staff`      | Admin bearer token  | 201     | 400 validation, 401 missing / invalid token, 403 not an admin, 409 email already exists |
| GET    | `/auth/me`         | Bearer token        | 200     | 401 missing / invalid token or deleted user                            |
| GET    | `/auth/admin-only` | Bearer token        | 200     | 401 missing / invalid token, 403 not an admin                          |
| GET    | `/auth/staff-only` | Bearer token        | 200     | 401 missing / invalid token, 403 not a staff member                    |

Notes:

- `POST /auth/staff` accepts `name`, `email`, `password` and an optional `role`. Unknown fields
  are ignored. An omitted `role` defaults to `receptionist`; the only accepted values are
  `receptionist` and `admin`. An invalid role returns `400`.
- Validation: `name` is 1–100 characters, `email` must look like an email address, and
  `password` must be 8–72 **bytes** (not characters) of UTF-8. Values that are not strings
  (objects, arrays, numbers, booleans, `null`) return `400` before the database is queried.
- `passwordHash` is stored with bcryptjs and is never returned by any response.
- `POST /auth/login` returns `{ "token": "...", "user": { ... } }`. Send the token as
  `Authorization: Bearer <token>`. The token payload is `{ "sub": "<userId>", "role": "<role>" }`.
- `GET /auth/me` returns `{ "user": { ... } }` for the user in the token.
- `GET /auth/admin-only` and `GET /auth/staff-only` are temporary routes that only exist to
  prove the role checks work.

The examples below use Windows PowerShell 5.1. Run the login example first: every other
example reuses the `$token` variable it sets.

### First admin account (seed)

Set the three seed values in `.env` before starting the containers:

```dotenv
SEED_ADMIN_NAME=Hotel Admin
SEED_ADMIN_EMAIL=admin@example.com
SEED_ADMIN_PASSWORD=ChangeMe123!
```

Then create the admin inside the running auth-service container:

```powershell
docker compose exec auth-service npm run seed:admin
```

The command is safe to run more than once. It validates the same rules as the API, creates an
`admin` only when that email does not exist yet, and never overwrites an existing password or
role. It never prints the password or the password hash. To run it outside Docker instead, set
`MONGO_URI` and the same `SEED_ADMIN_*` variables, then run `npm run seed:admin` from
`services/auth-service`.

### Login

```powershell
$body = @{
  email    = 'admin@example.com'
  password = 'ChangeMe123!'
} | ConvertTo-Json

$login = Invoke-RestMethod -Method Post -Uri 'http://localhost:4001/auth/login' `
  -ContentType 'application/json' -Body $body

$token = $login.token
```

Success `200`:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "665f...",
    "name": "Hotel Admin",
    "email": "admin@example.com",
    "role": "admin",
    "createdAt": "2026-12-11T10:00:00.000Z"
  }
}
```

Wrong password and unknown email both return the same `401`:

```json
{ "error": { "code": "INVALID_CREDENTIALS", "message": "Invalid email or password" } }
```

### Create a staff account (admin only)

This is the admin-creates-receptionist flow. Reuse `$token` from the login example.

```powershell
$body = @{
  name     = 'Front Desk'
  email    = 'reception@example.com'
  password = 'ChangeMe123!'
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri 'http://localhost:4001/auth/staff' `
  -ContentType 'application/json' -Headers @{ Authorization = "Bearer $token" } -Body $body
```

Success `201`:

```json
{
  "user": {
    "id": "665f...",
    "name": "Front Desk",
    "email": "reception@example.com",
    "role": "receptionist",
    "createdAt": "2026-12-11T10:00:00.000Z"
  }
}
```

Validation `400` example:
`{"error":{"code":"VALIDATION_ERROR","message":"Validation failed: email must be a valid email address"}}`.
Duplicate email `409` example:
`{"error":{"code":"EMAIL_ALREADY_EXISTS","message":"An account with this email already exists"}}`.
A receptionist token on this route returns `403 FORBIDDEN`.

### Current user (`me`)

```powershell
Invoke-RestMethod -Method Get -Uri 'http://localhost:4001/auth/me' `
  -Headers @{ Authorization = "Bearer $token" }
```

Success `200`:

```json
{
  "user": {
    "id": "665f...",
    "name": "Hotel Admin",
    "email": "admin@example.com",
    "role": "admin",
    "createdAt": "2026-12-11T10:00:00.000Z"
  }
}
```

Missing, malformed, expired or tampered token: `401 UNAUTHORIZED`.
Deleted user: `401 UNAUTHORIZED`.

### Admin-only check

```powershell
Invoke-RestMethod -Method Get -Uri 'http://localhost:4001/auth/admin-only' `
  -Headers @{ Authorization = "Bearer $token" }
```

- Admin token: `200 { "message": "admin ok" }`
- Receptionist token: `403 FORBIDDEN`

### Staff-only check

```powershell
Invoke-RestMethod -Method Get -Uri 'http://localhost:4001/auth/staff-only' `
  -Headers @{ Authorization = "Bearer $token" }
```

- Receptionist or admin token: `200 { "message": "staff ok" }`

## Users API (admin only)

These routes are the template for future entities. Every `/users` route needs an **admin**
bearer token: a receptionist gets `403 FORBIDDEN` and a missing or invalid token gets
`401 UNAUTHORIZED`. Responses never include `passwordHash`.

| Method | Path          | Auth        | Success | Error codes                                                     |
| ------ | ------------- | ----------- | ------- | --------------------------------------------------------------- |
| GET    | `/users`      | Admin token | 200     | 400 validation, 401/403 auth                                    |
| GET    | `/users/:id`  | Admin token | 200     | 400 invalid id, 401/403 auth, 404 not found                     |
| POST   | `/users`      | Admin token | 201     | 400 validation, 401/403 auth, 409 email already exists          |
| PUT    | `/users/:id`  | Admin token | 200     | 400 validation, 401/403 auth, 404 not found, 409 safety rules   |
| DELETE | `/users/:id`  | Admin token | 204     | 400 invalid id, 401/403 auth, 404 not found, 409 safety rules   |

`GET /users` query parameters:

- `page` (default `1`, integer >= 1) and `limit` (default `20`, integer 1 to 100).
- `search` (optional, trimmed, max 100): matches `name` OR `email`, case-insensitive. Regex
  special characters are escaped, so `search=.*` looks for a literal `.*`.
- `role` (optional): must be `receptionist` or `admin`.

The response envelope is
`{ "data": [...], "page": 1, "limit": 20, "total": 0, "totalPages": 0 }`, sorted by
`createdAt` descending and then `_id` descending.

Safety rules (`409`): an admin cannot change their own role (`CANNOT_CHANGE_OWN_ROLE`),
cannot delete themselves (`CANNOT_DELETE_SELF`), and the last remaining admin cannot be
demoted or deleted (`LAST_ADMIN`). The last-admin check is not atomic; that is an accepted
limitation for this project.

`PUT /users/:id` accepts only `name`, `role` and `password`. `email` is immutable and unknown
fields are ignored. Send at least one of those three fields.

The examples below reuse `$token` from the login example above.

### List users

```powershell
Invoke-RestMethod -Method Get `
  -Uri 'http://localhost:4001/users?page=1&limit=20&search=front&role=receptionist' `
  -Headers @{ Authorization = "Bearer $token" }
```

### Get one user

```powershell
$userId = '<the id returned by list or create>'

Invoke-RestMethod -Method Get -Uri "http://localhost:4001/users/$userId" `
  -Headers @{ Authorization = "Bearer $token" }
```

### Create a user

`POST /users` behaves exactly like `POST /auth/staff` and reuses the same controller.

```powershell
$body = @{
  name     = 'Front Desk'
  email    = 'reception2@example.com'
  password = 'ChangeMe123!'
  role     = 'receptionist'
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri 'http://localhost:4001/users' `
  -ContentType 'application/json' -Headers @{ Authorization = "Bearer $token" } -Body $body
```

### Update a user

```powershell
$body = @{
  name = 'Front Desk Team'
  role = 'receptionist'
} | ConvertTo-Json

Invoke-RestMethod -Method Put -Uri "http://localhost:4001/users/$userId" `
  -ContentType 'application/json' -Headers @{ Authorization = "Bearer $token" } -Body $body
```

Leave `password` out to keep the current password, or include a new one (8 to 72 bytes).

### Delete a user

```powershell
Invoke-RestMethod -Method Delete -Uri "http://localhost:4001/users/$userId" `
  -Headers @{ Authorization = "Bearer $token" }
```

Success is `204 No Content` with an empty body.

## Client

The React client is a Vite app. It needs Node.js 20.19+ and the backend services for the
staff sign-in and the status page; the public pages work on their own with sample room data.

```bash
cd client
npm install
npm run dev
```

| Script            | What it does                                                        |
| ----------------- | ------------------------------------------------------------------- |
| `npm run dev`     | Vite dev server at http://localhost:5173                            |
| `npm run lint`    | ESLint over `src/` and `tests/`                                     |
| `npm test`        | Jest + Testing Library suite (jsdom)                                |
| `npm run build`   | Production build into `client/dist/`                                |
| `npm run preview` | Serve the production build locally                                  |

Client environment values (all optional, read only by `src/config.js`):

| Variable                | Default                 | Used for                            |
| ----------------------- | ----------------------- | ----------------------------------- |
| `VITE_HOTEL_NAME`       | `Serendib Bay`          | Brand name in the header/footer     |
| `VITE_CURRENCY`         | `USD`                   | `Intl.NumberFormat` currency        |
| `VITE_CURRENCY_LOCALE`  | `en-US`                 | Currency symbol and grouping        |
| `VITE_HOTEL_TIMEZONE`   | `Asia/Colombo`          | Hotel-local "today" and validation  |
| `VITE_PHONE`            | _(empty)_               | Optional telephone link in footer   |
| `VITE_WHATSAPP_NUMBER`  | _(empty)_               | Optional WhatsApp link in footer    |
| `VITE_AUTH_URL`         | `http://localhost:4001` | Staff login and `/users`            |
| `VITE_API_URL`          | `http://localhost:4002` | Service status page                 |
| `VITE_REALTIME_URL`     | `http://localhost:4003` | Service status page                 |

All public prices are in US dollars (USD) and every page shows a short note to say so.
Booking dates are compared in the hotel's time zone (`Asia/Colombo`, UTC+5:30), so a guest
booking from another country sees the same minimum check-in date as the front desk. The date
helpers in `src/utils/dates.js` use UTC day arithmetic and never read the device time zone.
See `docs/DESIGN.md` for the colour tokens, type scale and component inventory.

Routes:

- `/` public landing page with a sample availability search
- `/rooms` room listing with date, guest, price and sort filters
- `/rooms/:slug` room detail with a local (non-persistent) booking preview
- `/booking/confirmation` preview of the confirmation screen
- `/status` live `/health` checks for the three services
- `/styleguide` lazy, noindex design-system reference (tokens, components, motifs)
- `/staff/login` staff sign-in
- `/staff`, `/staff/bookings`, `/staff/users` protected staff portal (Users is admin-only)

The public site uses inline SVG icons, local `@font-face` stacks with system fallbacks, hand-written CSS with custom
properties, and sample room data from `src/services/publicRooms.js`. Room and booking data are
clearly labelled as samples until the hotel API and bookings service are built. The site is
light-theme only and the staff session lives in `sessionStorage`; no token or theme preference is
written to `localStorage` and no secret is committed.

## Lint and test (per service)

Run these inside a service folder, for example `services/auth-service`:

```bash
npm install
npm run lint
npm test
```

For auth-service, `npm test -- --coverage` also prints a coverage report. The integration tests
start an in-memory MongoDB with `mongodb-memory-server`, so they do not need the Docker stack.

The client has the same lint plus a Jest suite and a production build:

```bash
cd client
npm run lint
npm test
npm run build
```

## Continuous integration

`.github/workflows/ci.yml` runs on pushes to `main`, `develop` and `feature/**`, and on pull
requests into `main` or `develop`. It has three jobs:

1. **services** — a matrix over `auth-service`, `hotel-api-service` and `realtime-service`:
   `npm ci`, `npm run lint`, `npm test`.
2. **client** — `npm ci`, `npm run lint`, `npm test -- --ci`, `npm run build`.
3. **compose** — copies `.env.example` to `.env` (placeholders only), runs
   `docker compose config --quiet` and `docker compose build`.

The workflow uses Node.js 20, read-only repository permissions, per-job timeouts and
`concurrency` to cancel superseded runs. It never needs a real secret and never prints the
contents of `.env`. Reproduce the jobs locally with the same commands in each folder. The
Docker job needs Docker Desktop/Engine; the other jobs do not.

## Notes for the team

- `src/app.js` builds the Express app but does not start listening. `src/server.js` starts it.
  This makes testing easier because Supertest can import `app.js` directly.
- The auth-service refuses to start when `JWT_SECRET` is missing, because tokens could not be
  signed or verified safely.
- JWTs are signed with HS256, contain `{ sub: <userId>, role }`, and expire after
  `JWT_EXPIRES_IN` (default `1h`).
- `node --watch` is used for development so code changes reload without nodemon.
- Socket.IO code is kept in one file (`services/realtime-service/src/socket.js`) so it can be
  swapped for the `ws` library later if needed.
- `docs/ENTITY_TEMPLATE.md` shows how to repeat the `/users` slice for the next admin-only
  resource: model, validators, controller, router, tests, client service, page and route.
