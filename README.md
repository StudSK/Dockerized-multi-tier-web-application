# Docker Registration & Task App

A Dockerized multi-tier web application for secure user registration, login, and personal task management.

This project demonstrates end-to-end application development using separate frontend, backend, and database services, with Docker Compose orchestration and secure service isolation.

### Project summary for HR
- Developed a customer-facing interface with registration, login, and task dashboard.
- Implemented secure authentication with password hashing and JWT tokens.
- Designed a multi-service architecture using Docker for frontend, backend, and PostgreSQL database.
- Ensured production-like isolation: frontend only talks to backend, backend only talks to database.

### Key skills demonstrated
- Frontend: React, Next.js, Tailwind CSS
- Backend: Express.js, TypeScript, JWT authentication
- Infrastructure: Docker, Docker Compose, container networking, PostgreSQL

Live at: [**http://localhost:3000**](http://localhost:3000)

---

## Architecture

The application is split into three separate services, each running in
its own Docker container:

**Frontend (Next.js)**
Serves the user interface. Handles registration, login, and the task
dashboard. Communicates with the backend over an internal Docker network —
never directly with the database.

**Backend (Express.js)**
REST API server. Handles all business logic: authentication, JWT token
management, and task CRUD operations. The only service that talks to
the database.

**Database (PostgreSQL)**
Stores users and tasks. Not reachable from the frontend — only accessible
by the backend container.

```
Frontend  --[frontend-backend-network]-->  Backend  --[backend-db-network]-->  Database
port 3000                                 internal port 4000                   internal port 5432
```

---

## Technologies

| Component  | Technology       | Version     |
|------------|------------------|-------------|
| Frontend   | Next.js          | 16.2.1      |
| UI Library | React            | 19.2.4      |
| Styling    | Tailwind CSS     | 4.0         |
| Backend    | Express.js       | 4.18.2      |
| Runtime    | Node.js          | 20 Alpine   |
| Database   | PostgreSQL       | 17 Alpine   |
| Auth       | JSON Web Tokens  | 9.1.2       |
| Passwords  | bcryptjs         | 2.4.3       |
| HTTP Client| axios            | latest      |

---

## Networks

The app uses two isolated Docker networks:

**frontend-backend-network**
Connects the frontend and backend containers.
The frontend uses a Next.js proxy at `/api` to reach the backend at `http://backend:4000`.

**backend-db-network**
Connects the backend and database containers.
The backend reaches the database at `postgres:5432`.

The database has no connection to the frontend network.
This means the frontend cannot access the database directly — all data
goes through the backend API.

---

## Volume

**postgres_data** — a named Docker volume that stores the PostgreSQL data files.

- Data survives a normal `docker-compose down`
- Data is deleted only if you run `docker-compose down -v`

```bash
# List volumes
docker volume ls

# Inspect the volume
docker volume inspect postgres_data
```

---

## How to Run

### Requirements

- Docker Desktop (Windows / Mac) or Docker Engine (Linux)
- Port 3000 must be free for the frontend

### Windows

```bash
cd c:\Docker_project1\doker-registration
./start-app.bat
```

### Linux / Mac

```bash
cd /path/to/doker-registration
chmod +x start-app.sh end-app.sh
./start-app.sh
```

Wait about 30-60 seconds for everything to start (Next.js needs to compile
on first run). Then open your browser at:

[**http://localhost:3000**](http://localhost:3000)

### Stop the Application

```bash
# Windows
end-app.bat

# Linux / Mac
./end-app.sh

# Or manually (keeps database data)
docker-compose down

# Stop and delete all data
docker-compose down -v
```

---

## Manual Docker Commands

```bash
# Build and start all containers
docker-compose up -d --build

# Follow logs from all services
docker-compose logs -f

# Check running containers
docker ps

# View logs for a specific service
docker logs docker-app-frontend
docker logs docker-app-backend
docker logs docker-app-postgres
```

---

## Using the Application

### 1. Register

1. Open [**http://localhost:3000**](http://localhost:3000)
2. Click **Register**
3. Enter your email and a password (minimum 6 characters)
4. Click **Register** — you will be redirected to the dashboard

### 2. Login

1. From the home page, click **Login**
2. Enter your email and password
3. Click **Login** — you will be redirected to the dashboard

### 3. Manage Tasks

From the dashboard you can:

- **Add a task** — fill in the title (required) and description (optional), click **Add Task**
- **Complete a task** — check the checkbox next to the task title
- **Delete a task** — click the **Delete** button
- **Logout** — click **Logout** to return to the home page

---

## Environment Variables

### Frontend (`.env.local`)
```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### Backend (`.env`)
```
NODE_ENV=production
PORT=4000
DB_HOST=postgres
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres_password
DB_NAME=registration_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production
CORS_ORIGIN=http://localhost:3000
```

---

## Troubleshooting

**Page does not load at http://localhost:3000**
Next.js is still compiling. Wait 30-60 seconds and refresh.
Check with: `docker logs docker-app-frontend`

**Backend cannot connect to the database**
PostgreSQL takes 10-20 seconds to initialize on first start.
Check with: `docker logs docker-app-postgres`

**Port already in use**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux / Mac
lsof -ti:3000 | xargs kill -9
```

**Docker daemon error**
Make sure Docker Desktop is running before executing any commands.

---

*March 2026 — Docker course project*
