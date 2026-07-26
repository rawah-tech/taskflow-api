# TaskFlow API (Node.js + Express + PostgreSQL + Prisma)

A portfolio-grade REST API with:
- JWT auth (access + refresh with rotation)
- RBAC (ADMIN/USER)
- Projects + Tasks
- Zod validation + centralized error handling
- Swagger docs (`/docs`)
- Jest + Supertest integration tests
- Docker Compose Postgres

## Requirements
- Node.js 20+
- Docker (for Postgres)

## Quick start

```bash
# 1) Start Postgres
docker compose up -d

# 2) Install deps
npm i

# 3) Create env
cp .env.example .env

# 4) Prisma generate + migrate
npx prisma generate
npx prisma migrate dev --name init

# 5) Seed demo users (admin + user)
npm run seed

# 6) Run API
npm run dev
```

API: http://localhost:4000  
Docs: http://localhost:4000/docs  
Health: http://localhost:4000/health

### Seeded accounts
- Admin: `admin@taskflow.dev` / `AdminPass123!`
- User: `user@taskflow.dev` / `UserPass123!`

## Auth endpoints
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh` (rotates refresh tokens)
- `POST /auth/logout`
- `GET /auth/me`

## Projects endpoints (USER owns their projects)
- `POST /projects`
- `GET /projects?page=&limit=&search=`
- `GET /projects/:id`
- `PATCH /projects/:id`
- `DELETE /projects/:id`

## Tasks endpoints
- `POST /tasks` (requires `projectId`)
- `GET /tasks?projectId=&status=&assigneeId=&page=&limit=`
- `GET /tasks/:id`
- `PATCH /tasks/:id`
- `DELETE /tasks/:id`

## Admin endpoints
- `GET /users`
- `GET /users/:id`
- `DELETE /users/:id`

## Quality checks

Database-backed integration tests require a reachable PostgreSQL database
matching `DATABASE_URL` in `.env.test`.

```bash
cp .env.test.example .env.test

# Lint the TypeScript source
npm run lint

# Compile the project
npm run build

# Run the test suite
npm test

# Run tests and generate a coverage report
npm run test:coverage

# Run lint, build, and tests together
npm run check
```

## Continuous integration

GitHub Actions runs on pushes to `main` and on pull requests with Node.js 20 and
PostgreSQL 16. It installs the locked dependencies, generates the Prisma client,
prepares the test schema, and then runs lint, TypeScript compilation, and
integration tests. The workflow also uses read-only repository permissions, a
timeout, and concurrency cancellation for superseded runs.

## Notes
- In production, store refresh token expiry based on decoded JWT `exp`, and consider device/session identifiers.
