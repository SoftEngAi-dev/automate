# API Reference

The Workflow Platform API is built with NestJS and provides RESTful endpoints for managing workflows and monitoring runs. It also uses Socket.IO for real-time updates.

## Base URL

Default development URL: `http://localhost:3000`

---

## 1. Workflows

### List Workflows

`GET /workflows`
Returns an array of all workflows and their run counts.

### Get Workflow by ID

`GET /workflows/:id`
Returns detailed information about a single workflow, including its definition and run history.

### Create Workflow

`POST /workflows`
Creates a new workflow.

**Body:**

```json
{
  "name": "My Workflow",
  "definition": {
    "nodes": [],
    "edges": []
  }
}
```

### Update Workflow

`PATCH /workflows/:id`
Updates an existing workflow.

### Delete Workflow

`DELETE /workflows/:id`
Removes a workflow and its associated run history.

### Execute Workflow

`POST /workflows/:id/execute`
Triggers an immediate execution of the workflow. Returns a `runId`.

**Body (Optional):**

```json
{
  "key": "value"
}
```

---

## 2. Workflow Runs

### List All Runs

`GET /runs`
Returns a list of all workflow executions across the system.

### Get Run by ID

`GET /runs/:id`
Returns the status, input, output, and node-level execution details for a specific run.

---

## 3. Real-time Events (Socket.IO)

The platform emits real-time events to connected clients.

| Event | Data | Description |
|-------|------|-------------|
| `run:started` | `{ runId, workflowId }` | Emitted when a workflow run begins. |
| `run:updated` | `{ runId, status, progress }` | Emitted during execution with status updates. |
| `run:completed` | `{ runId, status, output }` | Emitted when a run finishes successfully. |
| `run:failed` | `{ runId, status, error }` | Emitted if a run encounters an error. |
| `node:started` | `{ runId, nodeId, status }` | Emitted when an individual node starts executing. |
| `node:completed` | `{ runId, nodeId, status, output }` | Emitted when a node finishes successfully. |
| `node:failed` | `{ runId, nodeId, status, error }` | Emitted if a node fails. |
