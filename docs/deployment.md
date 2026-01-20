# Deployment Guide

This document outlines how to build and deploy the Workflow Platform for production use.

## 1. Prerequisites

- Docker & Docker Compose
- Node.js 18+
- A production database (PostgreSQL) and message broker (Redis).

## 2. Environment Configuration

Create a `.env` file in the root with production values:

```bash
POSTGRES_USER=prod_user
POSTGRES_PASSWORD=prod_password
DATABASE_URL="postgresql://prod_user:prod_password@localhost:5432/workflow_db?schema=public"
REDIS_URL="redis://localhost:6379"
VITE_API_URL="https://api.yourdomain.com"
```

## 3. Build Process

The project uses a monorepo structure managed by Turbo.

1. **Install Dependencies:**

   ```bash
   npm install
   ```

2. **Run Build:**

   ```bash
   npx turbo run build
   ```

   This will generate optimized builds for:
   - `apps/api` (`dist/` folder)
   - `apps/worker` (`dist/` folder)
   - `apps/web` (`dist/` folder)

## 4. Database Migrations

Run migrations against the production database:

```bash
npx prisma migrate deploy --schema packages/database/prisma/schema.prisma
```

## 5. Deployment Options

### Docker Deployment (Recommended)

You can use the provided `docker-compose.yml` but modify it to use your pre-built images or a production-ready container registry.

### Standalone Deployment

1. **API:** Run `node apps/api/dist/main.js`.
2. **Worker:** Run `node apps/worker/dist/main.js`.
3. **Web:** Serve the `apps/web/dist` folder using Nginx, Apache, or a static hosting service like Vercel or Netlify.

## 6. Security Checklist

- [ ] Change all default passwords (DB, Redis).
- [ ] Disable dev-mode features (NestJS watch mode, etc.).
- [ ] Enable SSL/TLS for API and Web.
- [ ] Configure proper CORS settings in `apps/api/src/main.ts`.
