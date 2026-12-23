# TapFin QA Automation

## 1. Running the tests

**Prerequisites:** Node.js, npm and PostgreSQL.

```bash
npm ci
npx playwright install chromium
```

Copy `.env.example` to `.env` and configure the UI URL, API URL and PostgreSQL connection details.

Run the complete suite:

```bash
npm run typecheck && npm test
```

The UI, API and database suites can also be run individually using `npm run test:ui`, `npm run test:api` and `npm run test:database`.

## 2. Project structure

The project uses TypeScript and Playwright Test for UI and API automation, with PostgreSQL for data validation.

- `tests/ui/` – UI test scenarios.
- `pages/` – Page Object Model classes and UI interactions.
- `fixtures/` – Reusable test setup.
- `tests/api/` – API scenarios and assertions.
- `api/services/` – Authentication and booking API operations.
- `api/schemas/` – JSON response schema.
- `test-data/` – Input data for UI, API and database tests.
- `sql/` – SQL data-quality queries.
- `tests/database/` – Automated database validation tests.
- `.github/workflows/` – CI pipeline configuration.

The structure separates test scenarios, application interactions, test data and SQL queries to keep the implementation readable and maintainable.

## 3. Bugs and data-quality findings

**API – Empty booking payload**

- Steps: Send POST `/booking` with an empty JSON object.
- Expected: HTTP 400 – validation error.
- Actual: HTTP 500 – Internal Server Error.

**Database – Missing telemetry**

- Steps: Compare the asset list with telemetry readings for 20 December 2026.
- Expected: Every asset has telemetry.
- Actual: Asset A4 (ORG2) has no telemetry.

**Database – Duplicate readings**

- Steps: Check for repeated asset and timestamp combinations.
- Expected: One reading per asset per timestamp.
- Actual: A1 has two readings at 12:00.

**Database – Backwards odometer**

- Steps: Compare consecutive timestamped readings for each asset.
- Expected: Odometer readings should not decrease.
- Actual: A3 decreases from 2200 km to 2180 km.

**Database – Daily report mismatch**

- Steps: Compare computed organisation distances with the daily report.
- Expected: Computed and reported totals match.
- Actual: ORG2 computes to 50 km, while the report states 70 km.

These database findings are intentional failures detected in the supplied dataset, not suppressed by the tests.

## 4. Future improvements

With two additional development days, I would focus on:

- **UI end-to-end coverage:** Expand complete user journey testing, including login, product selection, cart management, checkout, validation errors and interrupted flows.

- **API end-to-end coverage:** Extend booking lifecycle testing with additional negative scenarios, authorization checks, boundary cases and data persistence validation.

- **Security testing:** Validate access control, unauthorized requests, sensitive data exposure and improper input handling.

- **Performance testing:** Introduce basic API response-time checks and load testing to identify latency and throughput bottlenecks.

- **Data quality:** Add checks for stale records, invalid telemetry values and inconsistencies across datasets.



## 5. AI tool usage

AI tools were used to accelerate the initial project setup and development process. I used GitHub Copilot Agent to help establish the project skeleton, assist with implementation and review code. Playwright MCP was used to support browser-based test execution and debugging.

I also created an AGENTS.md file to define project conventions, coding guidelines and instructions for AI-assisted development.

I reviewed and tested the generated suggestions, made implementation decisions and refined the code to ensure the final solution met the assignment requirements. I remain responsible for the final implementation and its behaviour.
