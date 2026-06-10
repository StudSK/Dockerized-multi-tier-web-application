# Dockerized Registration & Task App

A multi‑tier web application with a Next.js frontend, an Express + TypeScript backend, and PostgreSQL, orchestrated by Docker Compose. Demonstrates containerized service isolation, stateless authentication with JWTs, and persistent Postgres storage.

## Highlights
- Multi‑container layout (frontend, backend, database) with isolated Docker networks and a persistent DB volume.
- Email/password authentication using `bcryptjs` and JWTs (24h expiry) for stateless API sessions.
- REST API for registration, login, and task CRUD; backend enforces authentication on `/tasks`.
- Named DB volume for persistent data and Compose healthchecks for more predictable local runs.

## Architecture overview
- Services: `frontend` (Next.js) ⇄ `backend` (Express API) ⇄ `postgres` (PostgreSQL).
- Networks: `frontend-backend-network` (frontend ↔ backend) and `backend-db-network` (backend ↔ database). The frontend has no direct network path to the database.
- Data: named volume `postgres_data` mounted at `/var/lib/postgresql/data` persists Postgres state across container restarts.
- Backend responsibilities: business logic, password hashing, JWT issuance/verification, DB access, and simple schema initialization.

## Architecture diagram

```mermaid
flowchart LR
	subgraph DC [Docker Compose]
		direction TB
		FE[FE / app<br/>Next.js]
		BE[BE / backend<br/>Express + TypeScript]
		DB[(PostgreSQL)]
	end

	VOL[(postgres_data)]

	FE -->|HTTP / API| BE
	BE -->|SQL| DB
	DB -->|persists to| VOL

	DC --> FE
	DC --> BE
	DC --> DB
```

## Tech stack
- Frontend: Next.js, React
- Backend: Node.js, TypeScript, Express, `bcryptjs`, `jsonwebtoken`
- Database: PostgreSQL (official image)
- Infrastructure: Docker, Docker Compose

## Project structure
- `app/` — Next.js frontend application
- `backend/` — Express + TypeScript API, DB initialization, routes, and middleware
- `docker-compose.yml` — service definitions, networks, volumes, and environment defaults
- `Dockerfile` (root and `backend/`) — container build instructions
- launch scripts: `start-app.sh` / `start-app.bat`, `end-app.sh` / `end-app.bat`

## How to run (minimal)
Requirements: Docker Engine or Docker Desktop.

- Build and start:

```bash
docker compose up --build
```

- Stop (preserve DB data):

```bash
docker compose down
```

- Stop and remove DB data:

```bash
docker compose down -v
```

Compose includes healthchecks and `depends_on` to ensure the backend waits for a healthy database before accepting requests.

## Usage
- Register and log in via the frontend; the frontend stores a JWT and calls authenticated `/tasks` endpoints on the backend.
- The backend authenticates requests using middleware that validates the `Authorization: Bearer <token>` header.

## Environment variables (defaults provided in `docker-compose.yml`)
- `DB_USER`, `DB_PASSWORD`, `DB_NAME` — Postgres credentials and database name.
- `DB_HOST`, `DB_PORT` — backend DB host and port (defaults: `postgres`, `5432`).
- `JWT_SECRET` — secret used to sign JWTs; replace for any non‑local deployment.
- `CORS_ORIGIN` — allowed origin for backend CORS (default `http://localhost:3000`).
- `PORT` — backend listen port (default `4000`).
- `NEXT_PUBLIC_API_URL` — frontend API base path (set in frontend env or Compose).

## Engineering decisions
- Network isolation: two bridge networks limit lateral reachability; the backend alone accesses the DB. This is a development pattern, not a full production network policy.
- Stateless sessions: JWTs keep the API stateless and simple; token revocation and refresh flows are not implemented here.
- Password hashing: `bcryptjs` with fixed salt rounds is used for hashing; salt rounds should be configurable in production.
- Persistence: a named Docker volume (`postgres_data`) preserves Postgres data across container recreation.
- Schema initialization: the backend runs a lightweight initialization to create `users` and `tasks`; use a migration tool for production schema management.
- Operational conveniences: Compose healthchecks and restart policies improve local reliability but do not replace production orchestration, monitoring, or secrets management.

## What I built / Ownership
- Implemented the Express + TypeScript backend: registration, login, JWT handling, authentication middleware, and task CRUD endpoints.
- Implemented password hashing/verification with `bcryptjs`.
- Implemented JWT generation/verification (`jsonwebtoken`) and middleware to protect API routes.
- Configured `docker-compose.yml` with service builds, networks, a persistent Postgres volume, and healthchecks.
- Implemented simple DB initialization to create `users` and `tasks` tables.

## Limitations and suggested improvements
- Secrets management: Compose defaults include credentials and `JWT_SECRET`; integrate a secrets manager or environment injection for non‑local deployments.
- Token lifecycle: add refresh tokens or server-side revocation to support token invalidation and longer sessions.
- Schema management: replace ad‑hoc initialization with a migration tool for controlled schema evolution.
- Security hardening: add TLS termination, stricter CORS and input validation, rate limiting, and logging/monitoring for production readiness.
- Orchestration: for scaling, CI/CD, and secrets handling, consider moving from Compose to a managed platform or Kubernetes.



