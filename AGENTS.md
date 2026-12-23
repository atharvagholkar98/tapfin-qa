
# TapFin QA Automation Assignment

## 1. Project Overview

Build a maintainable QA automation framework for the TapFin QA Automation Engineer take-home assignment.

The framework must cover:

1. UI automation using Sauce Demo.
2. API automation using Restful Booker.
3. SQL-based data validation using PostgreSQL.
4. CI/CD automation using GitHub Actions.

Prioritize clean, reliable, independent and maintainable tests over unnecessary complexity.

---

## 2. Technology Stack

- Programming language: TypeScript
- UI automation: Playwright
- Test runner: @playwright/test
- API automation: Playwright APIRequestContext
- Database: PostgreSQL
- PostgreSQL client: pg (node-postgres)
- CI/CD: GitHub Actions
- Package manager: npm
- Version control: Git and GitHub

Use TypeScript throughout the automation framework.

---

## 3. Project Architecture

Follow Page Object Model (POM) for UI automation.

Use the following responsibilities:

- tests/: UI, API and database test specifications.
- pages/: Page Object classes containing locators and UI interactions.
- fixtures/: Custom Playwright fixtures and dependency injection.
- api/: API clients and reusable API-related methods.
- data/: Test data and CSV files.
- sql/: SQL validation queries.
- utils/: Reusable utility functions.
- .github/workflows/: GitHub Actions CI configuration.

Keep responsibilities separated and avoid unnecessary dependencies between layers.

---

## 4. Page Object Model Guidelines

- Follow POM consistently for UI automation.
- Create a separate Page Object for each relevant application page.
- Keep locators inside Page Object classes.
- Expose reusable UI interaction methods.
- Avoid placing application locators directly inside spec files.
- Keep Page Objects focused on their respective responsibilities.
- Use inheritance or composition only when it provides genuine value.
- Avoid duplicating locator and interaction logic.
- Do not place test-specific assertions inside Page Objects.
- Return relevant values from Page Objects when tests need to validate application behaviour.

### Initial Page Objects

- BasePage
- LoginPage
- InventoryPage
- CartPage
- CheckoutPage

---

## 5. Test Design and Independence

- Every test must be independently executable.
- Tests must not depend on execution order.
- Tests must support parallel execution.
- Each test must establish its own required application state.
- Avoid sharing mutable browser state between tests.
- Use custom fixtures for Page Object initialization.
- Use descriptive test names.
- Keep test scenarios focused on one primary behaviour.
- Avoid unnecessary duplication while maintaining test independence.


## Test Data Management

- Store all test data inside test-data/.
- Organize test data by domain: ui/, api/, database/.
- Keep test data separate from test implementation.
- Use TypeScript files for structured test data.
- Preserve original CSV files in test-data/database/.
- Avoid duplicating test data across test files.
- Never store secrets or credentials in test-data/.

### Authentication

- Login tests must independently test their respective scenarios.
- Authenticated UI tests should reuse authentication state where practical.
- Use Playwright storageState when appropriate.
- Each test must still receive an isolated browser context.
- Do not share cart state or other mutable application state between tests.

---

## 6. Locator Strategy

Prefer the following locator strategies:

1. getByRole()
2. getByLabel()
3. getByPlaceholder()
4. getByText()
5. getByTestId()
6. CSS selectors when necessary.

For Sauce Demo, use stable data-test attributes wherever appropriate.

Avoid:

- Fragile XPath expressions.
- Unnecessary positional selectors.
- Hardcoded DOM traversal.
- Fixed sleeps using page.waitForTimeout().
- Arbitrary timeout increases to hide failures.

Use Playwright's built-in auto-waiting capabilities.

---

## 7. Assertions and Validation

- Use Playwright's expect assertions.
- Keep test assertions in spec files.
- Prefer auto-retrying assertions.
- Validate positive and negative scenarios.
- Verify actual application behaviour rather than implementation details.
- Use meaningful assertion messages where useful.
- Avoid assertions that merely confirm an element exists when stronger validation is possible.

---

## 8. API Automation Guidelines

Use Playwright APIRequestContext for API testing.

- Keep API-related reusable methods inside the api/ directory.
- Separate API request handling from test assertions.
- Use appropriate HTTP methods and headers.
- Validate HTTP status codes.
- Validate response bodies and individual fields.
- Validate response structure and data types.
- Include positive and negative test scenarios.
- Handle authentication tokens securely.
- Each test must create its own data where necessary.
- Clean up test data after execution.
- Avoid dependencies between API tests.
- Record unexpected API behaviour rather than silently ignoring it.

---

## 9. Database and SQL Guidelines

Use PostgreSQL for all database validation.

Technology:
- PostgreSQL
- pg (node-postgres)

Requirements:

- Load the provided CSV files into PostgreSQL tables.
- Maintain appropriate column types and constraints.
- Keep SQL queries inside the sql/ directory.
- Use parameterized queries where applicable.
- Validate data integrity and consistency.
- Identify duplicate telemetry readings.
- Identify missing telemetry for assets.
- Identify odometer readings that move backwards.
- Calculate daily distance per asset.
- Reconcile computed organisation totals against daily_report.csv.
- Document assumptions used in distance calculations.
- Ensure automated tests fail with clear messages when data issues are identified.
- Close database connections and pools properly.

### Database configuration

- Read database configuration from environment variables.
- Never hardcode database credentials.
- Provide an example environment file without actual secrets.
- Use PostgreSQL service containers in GitHub Actions.
- Keep local and CI database setup consistent.

---

## 10. Test Data Management

- Keep reusable test data separate from test implementation.
- Avoid unnecessary hardcoded values.
- Use independent test data wherever possible.
- Use environment variables for configuration.
- Do not commit credentials or sensitive information.
- Preserve the original CSV datasets.
- Make database loading repeatable and predictable.

---

## 11. TypeScript and Coding Standards

- Enable strict TypeScript mode.
- Use explicit types where appropriate.
- Avoid unnecessary use of any.
- Use async/await consistently.
- Use descriptive class, method and variable names.
- Keep functions small and focused.
- Follow DRY principles without overengineering.
- Avoid unnecessary abstractions.
- Handle errors appropriately.
- Ensure code remains understandable and maintainable.

---

## 12. Playwright Configuration

- Configure Playwright Test through playwright.config.ts.
- Support Chromium execution.
- Run UI tests in headless mode in CI.
- Enable parallel test execution.
- Configure appropriate timeouts.
- Generate HTML reports.
- Capture screenshots on failure.
- Capture traces on failure.
- Use reusable configuration through environment variables where appropriate.
- Do not introduce unnecessary browser dependencies.

---

## 13. CI/CD Guidelines

Use GitHub Actions.

The workflow must:

1. Trigger on every push and pull request.
2. Install project dependencies.
3. Set up Node.js.
4. Start PostgreSQL using a service container.
5. Run API tests first.
6. Run database/data validation tests.
7. Run UI tests after API and database tests.
8. Execute UI tests in parallel and headless mode.
9. Generate an HTML report.
10. Upload the HTML report and failure screenshots/traces as build artifacts.

The workflow must not require MCP to execute.

---

## 14. MCP Usage

Use Playwright MCP during development for:

- Browser exploration.
- Inspecting application behaviour.
- Identifying and verifying locators.
- Exploring user workflows.
- Debugging UI behaviour.

MCP is a development and inspection tool, not a runtime dependency.

All submitted automated tests must execute independently through Playwright Test.

Do not make the submitted framework dependent on an active MCP connection.

---

## 15. Documentation

Maintain a concise README.md containing:

- Project overview.
- Technology stack.
- Project structure.
- Installation instructions.
- Environment configuration.
- Commands to execute tests.
- CI/CD workflow information.
- Bugs and unexpected behaviour discovered.
- Future improvements.
- AI tool usage disclosure.

Keep the documentation accurate and aligned with the actual implementation.

---

## 16. Important Constraints

- Follow the original TapFin assignment requirements.
- Prioritize all mandatory requirements over bonus features.
- Do not invent application behaviour.
- Do not silently ignore unexpected API responses.
- Do not silently ignore data-quality anomalies.
- Do not use fixed sleeps.
- Do not introduce unnecessary framework complexity.
- Do not make tests dependent on execution order.
- Do not compromise test isolation for execution speed.
- Do not add dependencies without a clear reason.
- Ensure the implementation is explainable during the CTO walkthrough.

---

## 17. Development Workflow

Follow this workflow when implementing each feature:

1. Understand the requirement.
2. Inspect the application or API using appropriate tools.
3. Identify expected behaviour.
4. Identify stable locators or API endpoints.
5. Implement reusable components.
6. Write independent automated tests.
7. Execute the tests.
8. Verify actual results.
9. Fix failures instead of masking them.
10. Update documentation where necessary.

Make incremental changes and preserve existing working functionality.

Do not generate the entire framework in one step.

Prioritize correctness, readability, maintainability and reliable execution.
