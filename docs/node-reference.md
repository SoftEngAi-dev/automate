# Workflow Node Reference

This reference describes the various node types available for building workflows in the platform.

---

## 1. Triggers

Triggers are the starting points of a workflow.

### HTTP Trigger

Starts the workflow when an HTTP request is received.

- **Config Fields:**
  - `method`: HTTP Method (GET, POST, PUT, DELETE)
  - `path`: Endpoint path (e.g., `/api/webhook`)

### Webhook

A generic webhook listener.

- **Config Fields:**
  - `secret`: Optional secret key for verification.

### Schedule

Runs the workflow on a recurring cron schedule.

- **Config Fields:**
  - `cron`: standard cron expression (e.g., `0 * * * *`)
  - `timezone`: e.g., `America/New_York`

---

## 2. Actions

Actions perform operations like sending emails or calling external APIs.

### HTTP Request

Makes an outgoing HTTP call.

- **Config Fields:**
  - `url` (Required): The target URL.
  - `method`: GET, POST, etc.
  - `headers`: JSON string of headers.
  - `body`: Request payload.

### Send Email

Sends an email via SMTP.

- **Config Fields:**
  - `to` (Required): Recipient address.
  - `subject` (Required): Email subject.
  - `body` (Required): Email content.
  - `html`: Boolean toggle for HTML content.

### Database Query

Executes SQL on a connected database.

- **Config Fields:**
  - `connection`: postgres, mysql, etc.
  - `query` (Required): The SQL statement.

---

## 3. Logic

Nodes that control the flow of execution.

### If/Else

Branch execution based on a condition.

- **Outputs:** `True` and `False`.
- **Config Fields:**
  - `condition` (Required): JavaScript expression (e.g., `data.value > 10`).

### Loop

Iterates over an array of items.

- **Outputs:** `Each Item` and `Complete`.
- **Config Fields:**
  - `arrayPath` (Required): JSON path to the array in the context.

---

## 4. Data

Nodes for processing and transforming data.

### Transform

Maps data structures using templates.

- **Config Fields:**
  - `mapping` (Required): JSON object with template strings (e.g., `{"newKey": "{{data.oldKey}}"}`).

### JavaScript

Executes custom JavaScript code.

- **Config Fields:**
  - `code` (Required): The function body.
