# Troubleshooting Guide

This guide covers common issues encountered while setting up or using the Workflow Platform.

---

## 1. Local Setup Issues

### "Docker connection refused"

**Symptom:** The API or Worker cannot connect to PostgreSQL/Redis.
**Fix:**

1. Ensure Docker Desktop is running.
2. Run `docker-compose up -d` in the root directory.
3. Check containers with `docker ps`.

### "Port 5173/3000 already in use"

**Symptom:** Vite or NestJS fails to start.
**Fix:**

1. Identify the process: `netstat -ano | findstr :5173`.
2. Kill the process: `taskkill /PID <PID> /F`.
3. Or change the port in `.env`.

---

## 2. Execution Engine Issues

### Nodes are stuck in "PENDING"

**Symptom:** Trigger is pressed, but nothing happens.
**Fix:**

1. Ensure the `worker` application is running: `npm run dev --filter=worker`.
2. Check Redis connection in `worker` logs.
3. Verify that BullMQ is correctly picking up jobs.

### "Skipped: Unknown type"

**Symptom:** A node is skipped during execution.
**Fix:**

1. This occurs if the `WorkflowProcessor` does not have a handler for that specific `nodeType`.
2. Check `apps/worker/src/workflow.processor.ts` and add the missing handler if necessary.

---

## 3. UI and Editor Issues

### "Cannot drag nodes to canvas"

**Symptom:** Nodes in the sidebar are not draggable.
**Fix:**

1. Ensure you are dragging from the node icon/label.
2. Check for JavaScript errors in the browser console.

### "Save failed"

**Symptom:** Error toast when clicking the save button.
**Fix:**

1. Ensure the `api` service is running.
2. Verify that the workflow definition is valid (e.g., no missing required fields).
3. Check `api` logs for database constraint violations.
