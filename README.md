# Hotel Room Booking System

A simple full-stack, distributed hotel room booking system for a university group project.
The goal for Day 1 is only a working skeleton: one React app, three small Node.js services,
MongoDB, and Docker Compose so the whole system starts together.

## What is inside

- `client/`: React + Vite frontend that shows the health of the three backend services.
- `services/auth-service/`: Express service for future login and user work (port 4001).
- `services/hotel-api-service/`: Express service for future hotel and booking work (port 4002).
- `services/realtime-service/`: Express + Socket.IO service for future real-time updates (port 4003).
- `docker-compose.yml`: Starts MongoDB and all app containers with one command.

## Day 1 scope

This scaffold includes only the basics:

- service structure
- health endpoints
- Docker files
- linting, formatting and one simple test per service

It does **not** include authentication, JWT, database models, CRUD endpoints, business logic,
or real-time booking events yet.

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

2. Build and start everything:

   ```bash
   docker compose up --build
   ```

3. Open the app:

   - Frontend: http://localhost:5173

## Ports

| Service           | URL / Port                | Notes                        |
| ----------------- | ------------------------- | ---------------------------- |
| Client (React)    | http://localhost:5173     | Vite dev server              |
| Auth service      | http://localhost:4001     | `GET /health`                |
| Hotel API service | http://localhost:4002     | `GET /health`                |
| Realtime service  | http://localhost:4003     | `GET /health` and Socket.IO  |
| MongoDB           | mongodb://localhost:27017 | Data stored in Docker volume |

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

## Lint and test (per service)

Run these inside a service folder, for example `services/auth-service`:

```bash
npm install
npm run lint
npm test
```

The same commands work in:

- `services/auth-service`
- `services/hotel-api-service`
- `services/realtime-service`
- `client` (`npm run lint` only; no Jest test on Day 1)

## Notes for the team

- `src/app.js` builds the Express app but does not start listening. `src/server.js` starts it.
  This makes testing easier because Supertest can import `app.js` directly.
- `node --watch` is used for development so code changes reload without nodemon.
- Socket.IO code is kept in one file (`services/realtime-service/src/socket.js`) so it can be
  swapped for the `ws` library later if needed.
