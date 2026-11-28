# Money Tracker

Money Tracker is a personal expense-tracking application. Users can record and
manage expenses, review spending by month and year, and export an expense report
as a PDF.

## Features

- Email and password sign-in with email OTP verification
- Google sign-in using Better Auth
- Create, view, update, and delete personal expenses
- Browse expenses by month and year
- Export expense reports to PDF
- Session-aware frontend requests and protected expense routes

## Tech stack

- **Frontend:** Next.js, React, Axios, TanStack Query
- **Backend:** Express.js, TypeScript, TypeORM (modular class-based services and
  controllers)
- **Database:** MySQL
- **Authentication:** Better Auth for Google OAuth, plus the backend's
  email/OTP authentication flow

## Project structure

```text
backend/     Express API, TypeORM entities and migrations
frontend/    Next.js web application
docker.compose.dev.yaml
docker.compose.prod.yaml
```

The frontend and backend are separate pnpm projects; install dependencies in
each directory.

## Requirements

- Node.js 22 or later
- pnpm (Corepack is included with Node.js)
- MySQL
- SMTP credentials for email OTP and password-reset messages
- Google OAuth client credentials if you want to enable Google sign-in

## Local setup

### 1. Configure the backend

Create `backend/.env` with your local settings:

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

GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

SMTP_HOST=smtp.example.com
SMTP_PORT=465
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
```

Create the `money_tracker` MySQL database before running migrations. For Google
sign-in, configure the OAuth consent screen and add
`http://localhost:5000/api/oauth/callback/google` as an authorized redirect URI
in your Google OAuth client. Google credentials are only needed if using
Google sign-in. SMTP settings are needed for email OTP and password reset.

Install dependencies, then run the TypeORM migrations:

```bash
cd backend
corepack pnpm install
corepack pnpm migration:run
```

Start the API in development mode:

```bash
corepack pnpm dev
```

The API listens on port `5000` with the configuration above.

### 2. Configure the frontend

Create `frontend/.env`:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_CALLBACK_URL=http://localhost:3000/
```

Install dependencies and start the Next.js development server:

```bash
cd frontend
corepack pnpm install
corepack pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Useful commands

Run these commands from the corresponding `backend/` or `frontend/` directory:

| Project  | Command                            | Description                               |
| -------- | ---------------------------------- | ----------------------------------------- |
| Backend  | `corepack pnpm dev`                | Start the API with file watching          |
| Backend  | `corepack pnpm build`              | Compile TypeScript into `dist/`           |
| Backend  | `corepack pnpm start`              | Run the compiled API                      |
| Backend  | `corepack pnpm test`               | Run the Vitest suite                      |
| Backend  | `corepack pnpm migration:generate` | Generate a migration from entity changes  |
| Backend  | `corepack pnpm migration:run`      | Apply pending migrations                  |
| Backend  | `corepack pnpm migration:revert`   | Revert the latest migration               |
| Frontend | `corepack pnpm dev`                | Start the Next.js development server      |
| Frontend | `corepack pnpm build`              | Build the frontend for production         |
| Frontend | `corepack pnpm start`              | Serve the production build on port `3001` |
| Frontend | `corepack pnpm lint`               | Check frontend code with Biome            |

## API overview

The backend exposes these route groups under `/api`:

- `/auth` — email/password login, OTP verification, token refresh, logout, and
  password reset
- `/oauth` — Better Auth endpoints, including Google sign-in
- `/user` — user endpoints
- `/expense` — authenticated expense management and PDF export
- `/month` and `/year` — month and year endpoints

The frontend's `NEXT_PUBLIC_API_URL` should point to the API base, including
`/api` (for example, `http://localhost:5000/api`).
