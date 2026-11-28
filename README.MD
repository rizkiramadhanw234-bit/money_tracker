# Money Tracker

Money Tracker is a personal expense-tracking web application. Record and manage
expenses, review spending by month and year, and export expense reports as PDF.

## Features

- Email/password sign-in with email OTP verification
- Google sign-in via Better Auth
- Create, view, update, and delete personal expenses
- Browse expenses by month and year
- Export expense reports to PDF
- Protected expense routes with session handling and token refresh

## Tech stack

- **Frontend:** Next.js, React, Axios, TanStack Query
- **Backend:** Express.js, TypeScript, TypeORM (modular class-based services and controllers)
- **Database:** MySQL
- **Authentication:** Better Auth (Google OAuth) and the backend's own email/OTP flow

## Project structure

```text
backend/                   Express API, TypeORM entities and migrations
frontend/                  Next.js web application
docker.compose.dev.yaml    Backend development container
```

The frontend and backend are separate pnpm projects. Install dependencies in
each directory.

## Requirements

- Node.js 22 or later
- pnpm (via Corepack, bundled with Node.js 22)
- MySQL
- SMTP credentials (email OTP and password reset)
- Google OAuth client credentials (optional, only for Google sign-in)
- Docker with Docker Compose (optional, only for the Docker setup)

## Configuration

### Backend

Create the `money_tracker` MySQL database, then create `backend/.env`:

```dotenv
NODE_ENV=development
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your-mysql-password
DB_NAME=money_tracker

FRONTEND=http://localhost:3000
BASE_URL=http://localhost:5000
JWT_SECRET_KEY=replace-with-a-long-random-secret
JWT_EXPIRES=15m
BETTER_AUTH_SECRET=replace-with-a-different-long-random-secret

# Optional: only for Google sign-in
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Required for email OTP and password reset
SMTP_HOST=smtp.example.com
SMTP_PORT=465
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
```

Generate secrets with:

```bash
openssl rand -base64 32
```

For Google sign-in, configure the OAuth consent screen and add
`http://localhost:5000/api/oauth/callback/google` as an authorized redirect URI
in your Google OAuth client.

### Frontend

Create `frontend/.env`:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_CALLBACK_URL=http://localhost:3000/
```

## Run locally

### 1. Backend

```bash
cd backend
corepack pnpm install
corepack pnpm migration:run
corepack pnpm dev
```

The API listens on port `5000`.

### 2. Frontend

```bash
cd frontend
corepack pnpm install
corepack pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Run locally with Docker

`docker.compose.dev.yaml` runs the **backend** in a container with live file
sync. MySQL is not included, and the frontend still runs on your machine.

### 1. Backend

1. Use the same `backend/.env` as in [Configuration](#configuration), but point
   the database to your host machine:

   ```dotenv
   DB_HOST=host.docker.internal
   ```

2. Start the container with file watching:

   ```bash
   docker compose -f docker.compose.dev.yaml up --build --watch
   ```

3. In another terminal, run the migrations inside the container (first run only,
   and after new migrations are added):

   ```bash
   docker compose -f docker.compose.dev.yaml exec backend pnpm migration:run
   ```

The API listens on port `5000`. Changes in `backend/` are synced into the
container automatically. Changing `package.json` or `pnpm-lock.yaml` triggers a
rebuild.

### 2. Frontend

Run the frontend as described in [Run locally](#2-frontend).

### Stop

```bash
docker compose -f docker.compose.dev.yaml down
```

## Useful commands

Run from the corresponding `backend/` or `frontend/` directory:

| Project  | Command                            | Description                              |
| -------- | ---------------------------------- | ---------------------------------------- |
| Backend  | `corepack pnpm dev`                | Start the API with file watching         |
| Backend  | `corepack pnpm build`              | Compile TypeScript into `dist/`          |
| Backend  | `corepack pnpm start`              | Run the compiled API                     |
| Backend  | `corepack pnpm test`               | Run the Vitest suite                     |
| Backend  | `corepack pnpm migration:generate` | Generate a migration from entity changes |
| Backend  | `corepack pnpm migration:run`      | Apply pending migrations                 |
| Backend  | `corepack pnpm migration:revert`   | Revert the latest migration              |
| Frontend | `corepack pnpm dev`                | Start the Next.js development server     |
| Frontend | `corepack pnpm build`              | Build the frontend for production        |
| Frontend | `corepack pnpm start`              | Serve the production build               |
| Frontend | `corepack pnpm lint`               | Check frontend code with Biome           |

## API overview

Route groups under `/api`:

- `/auth` — email/password login, OTP verification, token refresh, logout, password reset
- `/oauth` — Better Auth endpoints, including Google sign-in
- `/user` — user endpoints
- `/expense` — authenticated expense management and PDF export
- `/month`, `/year` — month and year endpoints

`NEXT_PUBLIC_API_URL` must point to the API base including `/api`
(e.g. `http://localhost:5000/api`).
