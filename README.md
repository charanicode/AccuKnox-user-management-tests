# AccuKnox User Management Tests

## Tech Stack
- Playwright
- JavaScript
- Node.js

## Features Automated
- Login
- Navigate to Admin Module
- Add User
- Validate User Creation

## Project Setup

Install dependencies:

```bash
npm install
```

Install browsers:

```bash
npx playwright install
```

## Run Tests

```bash
npx playwright test --headed
```

## Playwright Version

```bash
@playwright/test latest
```
---

# Additional Python Tasks

## 1. System Health Monitoring Script

This script monitors:

- CPU Usage
- Memory Usage
- Disk Usage
- Running Processes

It generates alerts when system resource usage exceeds predefined thresholds.

### Run

```bash
python health_monitor.py
```

---

## 2. Application Health Checker

This script checks whether a web application is UP or DOWN using HTTP status codes.

### Run

```bash
python app_health_checker.py
```

### Example Output

```bash
Application Status: UP
HTTP Status Code: 200
```

---

## Python Libraries Used

- psutil
- requests