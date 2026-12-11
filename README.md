# Hotel Room Booking System

A simple full-stack, distributed hotel room booking system for a university group project.
Day 1 built the runnable skeleton: one React app, three small Node.js services, MongoDB and
Docker Compose. Day 2 adds the auth-service: user registration, login, JWT protection and roles.

## What is inside

- `client/`: React + Vite frontend that shows the health of the three backend services.
- `services/auth-service/`: Express service for registration, login and JWT-protected routes (port 4001).
- `services/hotel-api-service/`: Express service for future hotel and booking work (port 4002).
- `services/realtime-service/`: Express + Socket.IO service for future real-time updates (port 4003).
- `docker-compose.yml`: Starts MongoDB and all app containers with one command.

## Current scope

Day 1 scaffold:

- service structure and health endpoints
- Docker files
- linting, formatting and one simple test per service

Day 2 auth-service:

- `User` model with a hashed password and guest / receptionist / admin roles
- register, login, `me` and a temporary admin-only route
- JWT authentication and role middleware
- central JSON error handling and request validation
- unit and integration tests

Not built yet: Users CRUD, bookings and hotel data, real-time booking events, refresh tokens,
password reset, email verification and GitHub Actions CI.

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

### Endpoint summary

| Method | Path               | Auth needed  | Success | Error codes                                   |
| ------ | ------------------ | ------------ | ------- | --------------------------------------------- |
| POST   | `/auth/register`   | No           | 201     | 400 validation, 409 email already exists      |
| POST   | `/auth/login`      | No           | 200     | 400 validation, 401 invalid email or password |
| GET    | `/auth/me`         | Bearer token | 200     | 401 missing / invalid token or deleted user   |
| GET    | `/auth/admin-only` | Bearer token | 200     | 401 missing / invalid token, 403 not an admin |

Notes:

- `POST /auth/register` accepts `name`, `email` and `password`. Any `role` sent by the client is
  ignored, so every new account is a `guest`.
- `passwordHash` is stored with bcryptjs and is never returned by any response.
- `POST /auth/login` returns `{ "token": "...", "user": { ... } }`. Send the token as
  `Authorization: Bearer <token>`.
- `GET /auth/me` returns `{ "user": { ... } }` for the user in the token.
- `GET /auth/admin-only` is temporary and only exists to prove the role check works.

### Register

```bash
curl -X POST http://localhost:4001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Guest","email":"test@example.com","password":"password123"}'
```

Success `201`:

```json
{
  "user": {
    "id": "665f...",
    "name": "Test Guest",
    "email": "test@example.com",
    "role": "guest",
    "createdAt": "2026-12-11T10:00:00.000Z"
  }
}
```

Validation `400` example: `{"error":{"code":"VALIDATION_ERROR","message":"Validation failed: email must be a valid email address"}}`.
Duplicate email `409` example: `{"error":{"code":"EMAIL_ALREADY_EXISTS","message":"An account with this email already exists"}}`.

### Login

```bash
curl -X POST http://localhost:4001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

Success `200`:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "665f...",
    "name": "Test Guest",
    "email": "test@example.com",
    "role": "guest",
    "createdAt": "2026-12-11T10:00:00.000Z"
  }
}
```

Wrong password and unknown email both return the same `401`:

```json
{ "error": { "code": "INVALID_CREDENTIALS", "message": "Invalid email or password" } }
```

### Current user (`me`)

```bash
curl http://localhost:4001/auth/me -H "Authorization: Bearer <token>"
```

Success `200`:

```json
{
  "user": {
    "id": "665f...",
    "name": "Test Guest",
    "email": "test@example.com",
    "role": "guest",
    "createdAt": "2026-12-11T10:00:00.000Z"
  }
}
```

Missing, malformed, expired or tampered token: `401 UNAUTHORIZED`.
Deleted user: `401 UNAUTHORIZED`.

### Admin-only check

```bash
curl http://localhost:4001/auth/admin-only -H "Authorization: Bearer <token>"
```

- Guest token: `403 FORBIDDEN`
- Admin token: `200 { "message": "admin ok" }`

To promote the demo user for a manual test, run this inside the MongoDB container:

```bash
docker compose exec mongo mongosh hotel_booking --eval 'db.users.updateOne({email:"test@example.com"},{$set:{role:"admin"}})'
```

Then log in again so the new token contains the `admin` role.

## Lint and test (per service)

Run these inside a service folder, for example `services/auth-service`:

```bash
npm install
npm run lint
npm test
```

For auth-service, `npm test -- --coverage` also prints a coverage report. The integration tests
start an in-memory MongoDB with `mongodb-memory-server`, so they do not need the Docker stack.

The same lint command works in:

- `services/auth-service`
- `services/hotel-api-service`
- `services/realtime-service`
- `client` (`npm run lint` only)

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
