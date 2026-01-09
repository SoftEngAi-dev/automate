# Workflow Platform MVP

Next-generation workflow platform with event-driven architecture, decoupled execution, and durable state.

## Structure

workflow-platform/
├── apps/
│   ├── api/              # NestJS API Gateway + BFF
│   ├── worker/           # Node Workers (ejecutores)
│   └── web/              # React Frontend (Editor)
├── packages/
│   ├── core/             # Lógica de negocio compartida
│   ├── execution-engine/ # Motor de ejecución
│   ├── node-registry/    # Sistema de plugins/nodos
│   ├── database/         # Schemas, migraciones, repos
│   └── shared/           # Tipos, utils compartidos
└── infrastructure/
    ├── docker/           # Dockerfiles
    └── k8s/              # Manifests Kubernetes

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Docker & Docker Compose (for local development)

### Installation

```bash
npm install
```

### Development

```bash
# Start all apps in development mode
npm run dev

# Build all packages and apps
npm run build

# Run linter
npm run lint

# Format code
npm run format


## Technology Stack

**Backend:**

- NestJS
- TypeORM / Prisma
- BullMQ (Redis)
- PostgreSQL
- Socket.IO

**Frontend:**

- React
- TypeScript
- React Flow
- Zustand
- React Query

**Infrastructure:**

- Turborepo (Monorepo)
- Docker
- Kubernetes (planned)
