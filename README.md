# AI-Assisted Playwright Automation Framework

A multi-layer automation testing framework built using **Playwright, TypeScript and Node.js**, covering UI automation, API testing and database validation.

This project demonstrates practical QA automation engineering concepts, including Page Object Model (POM), reusable fixtures, test data factories, API client abstraction, schema validation, database testing and Continuous Integration using GitHub Actions.

The framework was developed with AI assistance as part of exploring modern AI-assisted QA automation practices.

---

## Project Overview

The framework covers three independent testing layers:

| Testing Layer | Application / System | Approach |
|---|---|---|
| UI Automation | [TutorialsNinja OpenCart Demo](https://tutorialsninja.com/demo/) | Page Object Model |
| API Testing | [Restful-Booker API](https://restful-booker.herokuapp.com/) | Reusable API Client + Zod Validation |
| Database Testing | [Chinook SQLite Database](https://github.com/lerocha/chinook-database) | SQL Queries + Isolated Database Copies |

## Technology Stack

- **Language:** TypeScript
- **Automation:** Playwright Test
- **Runtime:** Node.js
- **Architecture:** Page Object Model (POM)
- **API Validation:** Zod
- **Database:** SQLite
- **Environment Configuration:** dotenv
- **Code Quality:** ESLint and Prettier
- **CI/CD:** GitHub Actions
- **Version Control:** Git and GitHub

---

## Framework Architecture

The framework follows a modular structure to maintain separation between test scenarios, application interactions, test data and reusable utilities.

```text
Playwright_POM_Framework_AI/
│
├── .github/
│   └── workflows/
│       └── tests.yml
│
├── data/
│   ├── Chinook_Sqlite.sqlite
│   └── CHINOOK_LICENSE.md
│
├── src/
│   ├── config/
│   │   └── env.ts
│   │
│   ├── fixtures/
│   │   └── test.ts
│   │
│   ├── pages/
│   │   ├── components/
│   │   │   └── Header.ts
│   │   ├── BasePage.ts
│   │   ├── HomePage.ts
│   │   ├── LoginPage.ts
│   │   ├── RegisterPage.ts
│   │   ├── AccountPage.ts
│   │   ├── SearchResultsPage.ts
│   │   └── CartPage.ts
│   │
│   ├── api/
│   │   ├── BookingClient.ts
│   │   └── schemas.ts
│   │
│   ├── db/
│   │   └── ChinookDb.ts
│   │
│   └── data/
│       ├── userFactory.ts
│       └── bookingFactory.ts
│
├── tests/
│   ├── ui/
│   │   ├── account.spec.ts
│   │   └── shopping.spec.ts
│   │
│   ├── api/
│   │   └── booking.spec.ts
│   │
│   └── db/
│       └── chinook.spec.ts
│
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

---

## UI Automation Testing

**Application:** [TutorialsNinja OpenCart Demo](https://tutorialsninja.com/demo/)

UI automation follows the Page Object Model design pattern. Page-specific locators and interactions are maintained separately from test scenarios.

### Test Scenarios

**Account Management**
- Register a new user with dynamically generated test data.
- Log in using previously registered user credentials.
- Validate error messages for invalid login attempts.
- Validate mandatory field and empty form validations.

**Product Search and Shopping Cart**
- Search for available products such as iPhone and MacBook.
- Validate search results.
- Validate behavior when searching for unavailable products.
- Add a product to the shopping cart.
- Verify cart contents and product quantity.

### UI Automation Practices

- Reusable page objects and shared components.
- Centralized locators and page interactions.
- Web-first assertions using Playwright expect.
- Dynamic test data generation.
- Reusable custom fixtures.
- Screenshot, video and trace capture on test failures.

---

## API Automation Testing

**API Under Test:** [Restful-Booker](https://restful-booker.herokuapp.com/)

API testing uses Playwright's APIRequestContext with a reusable BookingClient class to separate API operations from test scenarios.

### Test Scenarios

- Verify API health using the ping endpoint.
- Create a new booking.
- Retrieve booking details.
- Update an existing booking.
- Partially update booking information.
- Delete an existing booking.
- Validate unauthorized update attempts.
- Validate invalid authentication credentials.
- Verify responses for unknown booking IDs.

### API Automation Practices

- Reusable API client methods.
- Centralized API endpoint interactions.
- Dynamic booking test data generation.
- Response validation using Zod schemas.
- HTTP status code assertions.
- Positive and negative API scenarios.
- Authentication token handling.

---

## Database Testing

**Database:** Chinook SQLite Sample Database.

Database testing uses Node.js SQLite functionality to validate database structure, relationships and data integrity.

### Test Scenarios

- Verify the existence of expected database tables.
- Validate table columns and database structure.
- Verify records exist in key tables.
- Validate invoice totals against invoice line items.
- Identify orphan album records.
- Verify customer email uniqueness.
- Perform INSERT, UPDATE and DELETE operations.
- Validate foreign key constraints.
- Verify transaction rollback behavior.

### Database Automation Practices

- Reusable database helper class.
- Parameterized SQL queries.
- Independent database copies for tests.
- Foreign key constraint validation.
- Database connection cleanup.

Each database test works with its own database copy to prevent changes from leaking between tests.

---

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js 22.13 or newer
- npm
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/harshvaishnav14/Playwright_POM_Framework_AI.git
```

### 2. Navigate to the Project

```bash
cd Playwright_POM_Framework_AI
```

### 3. Install Dependencies

```bash
npm install
```

Alternatively, use `npm ci` for a clean installation based on the committed lockfile.

### 4. Install Playwright Browser

```bash
npx playwright install chromium
```

### 5. Configure Environment Variables

Create a local `.env` file from the example:

```bash
cp .env.example .env
```

Environment configuration:

```env
UI_BASE_URL=https://tutorialsninja.com/demo/
API_BASE_URL=https://restful-booker.herokuapp.com
API_USERNAME=admin
API_PASSWORD=password123
```

The supplied API credentials are the public demo credentials documented by Restful-Booker.

The framework also provides default demo configuration values in `src/config/env.ts`.

---

## Running Tests

### Run All Tests

```bash
npm test
```

### Run UI Automation Tests

```bash
npm run test:ui
```

### Run API Tests

```bash
npm run test:api
```

### Run Database Tests

```bash
npm run test:db
```

### Run Smoke Tests

```bash
npm run test:smoke
```

### Run UI Tests in Headed Mode

```bash
npm run test:headed
```

### Generate and View HTML Report

```bash
npm run report
```

### Code Quality Checks

Run ESLint:

```bash
npm run lint
```

Run TypeScript type checking:

```bash
npm run typecheck
```

Format project files:

```bash
npm run format
```

---

## Playwright Configuration

The framework uses separate Playwright projects for UI, API and database testing.

Configuration highlights:

- Fully parallel test execution.
- Separate test directories for each testing layer.
- Chromium desktop configuration for UI tests.
- HTML and list reporters.
- Automatic screenshots on test failure.
- Video and trace retention on failure.
- Retry configuration for CI execution.

---

## Continuous Integration – GitHub Actions

The project includes a GitHub Actions workflow:

`.github/workflows/tests.yml`

The workflow is configured to execute on:

- Pushes to the `main` branch.
- Pull requests.
- Manual workflow dispatch.

### CI Execution Pipeline

1. Checkout repository.
2. Set up Node.js 22.
3. Install dependencies using `npm ci`.
4. Execute ESLint.
5. Execute TypeScript type checking.
6. Run database tests.
7. Run API tests.
8. Install Chromium and required dependencies.
9. Run UI automation tests.
10. Upload the Playwright HTML report as a workflow artifact.

This provides automated validation of the framework whenever code is pushed or a pull request is created.

---

## Key Automation Concepts Demonstrated

| Concept | Implementation |
|---|---|
| Page Object Model | Separate page classes |
| Reusable Components | Shared Header component |
| Custom Fixtures | Centralized Playwright fixtures |
| Test Data Management | User and booking factories |
| API Abstraction | BookingClient class |
| Schema Validation | Zod |
| Database Validation | SQLite helper and SQL assertions |
| Test Isolation | Independent database copies |
| Parallel Execution | Playwright configuration |
| Failure Debugging | Screenshots, videos and traces |
| CI/CD | GitHub Actions |
| Code Quality | ESLint, TypeScript and Prettier |

---

## Project Limitations and Notes

- UI and API tests use publicly available demo environments. Their availability, response times and behavior may change.
- The demo environments are shared with other users, so occasional test failures may occur due to external service availability or data changes.
- The database tests use a local Chinook SQLite sample database.
- API credentials included in `.env.example` are public demo credentials, not production credentials.
- This is a demonstration automation framework and is not intended for production systems.

---

## Purpose of This Project

This project was created to demonstrate practical automation testing skills across UI, API and database layers using Playwright and TypeScript.

It also explores AI-assisted framework development and modern QA automation practices, with an emphasis on reusable architecture, maintainability, test isolation and continuous integration.

---

**Author:** Harsh Vaishnav

**GitHub Repository:** [Playwright_POM_Framework_AI](https://github.com/harshvaishnav14/Playwright_POM_Framework_AI)