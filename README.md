# Workflow Platform MVP

A modern, scalable workflow automation platform built with NestJS, React, and BullMQ.

## 🚀 Quick Start

### 1. Prerequisites

- Docker & Docker Compose
- Node.js 18+

### 2. Environment Setup

Create a `.env` file in the root:

```bash
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/workflow_db?schema=public"
REDIS_URL="redis://localhost:6379"
```

### 3. Start Infrastructure

```bash
docker-compose up -d
```

### 4. Install and Run

```bash
npm install
npm run dev
```

The apps will be available at:

- **Web App:** <http://localhost:5173>
- **API Server:** <http://localhost:3000>

---

## 📚 Documentation

Detailed documentation is available in the `docs/` folder:

- [**Setup & Installation**](./docs/setup.md): Detailed installation guide and development workflow.
- [**API Reference**](./docs/api-reference.md): Detailed REST and Socket.IO API documentation.
- [**Node Reference**](./docs/node-reference.md): Description of available workflow nodes.
- [**Troubleshooting**](./docs/troubleshooting.md): Common issues and their solutions.
- [**Deployment Guide**](./docs/deployment.md): How to deploy to production.

---

## 🛠 Tech Stack

- **Frontend:** React, React Flow, Tailwind CSS, Lucide Icons, React Query.
- **API:** NestJS, Socket.IO, BullMQ.
- **Worker:** NestJS (microservice), BullMQ Processor.
- **Database:** PostgreSQL with Prisma ORM.
- **Monorepo:** TurboRepo.
