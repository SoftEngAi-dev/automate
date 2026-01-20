# Setup & Installation Guide

This guide provides step-by-step instructions for setting up the development environment for the Workflow Platform.

## 1. Prerequisites

- **Node.js**: Version 18 or higher.
- **npm**: Version 9 or higher.
- **Docker**: For running PostgreSQL and Redis.
- **Turbo**: Recommended to install globally: `npm install -g turbo`.

## 2. Project Initialiation

1. **Clone the repository:**

   ```bash
   git clone <repo-url>
   cd automate
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

   *Note: Ensure `DATABASE_URL` and `REDIS_URL` point to your local docker instances.*

## 3. Running with Docker Compose

The easiest way to start the required infrastructure is via Docker Compose:

```bash
docker-compose up -d
```

This starts:

- **PostgreSQL**: Port 5432
- **Redis**: Port 6379

## 4. Development Commands

Run the full stack in development mode:

```bash
npm run dev
```

This uses Turbo to concurrently run:

- `api`: NestJS server with watch mode.
- `worker`: Background job processor with watch mode.
- `web`: React frontend with Vite HMR.
- `core`: Shared logic with TypeScript watch.

### Useful Commands

- `npm run build`: Build all applications and packages.
- `npm run lint`: Run linting across the monorepo.
- `npm run format`: Format code using Prettier.
- `npx prisma studio`: Open the Prisma database explorer.

## 5. Directory Structure

```text
automate/
├── apps/
│   ├── api/       # NestJS Backend
│   ├── worker/    # Background Job Processor
│   └── web/       # React Frontend
├── packages/
│   ├── core/      # Workflow logic & Validation
│   ├── database/  # Prisma schema & Client
│   └── shared/    # Common types & Constants
└── docs/          # Detailed documentation
```
