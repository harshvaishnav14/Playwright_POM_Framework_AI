# OpenCart AI-Assisted Playwright Framework (UI + API + DB)

Built with AI assistance. TypeScript + Playwright Test framework covering three layers.

| Layer    | System under test                                                         | Design                           |
| -------- | ------------------------------------------------------------------------- | -------------------------------- |
| UI       | [TutorialsNinja demo shop](https://tutorialsninja.com/demo/)              | Page Object Model                |
| API      | [Restful-Booker](https://restful-booker.herokuapp.com)                    | Client class + Zod schema checks |
| Database | [Chinook](https://github.com/lerocha/chinook-database) sample DB (SQLite) | Isolated copy per test           |

## Setup

Requires Node.js 22.13 or newer.

```bash
npm install
npx playwright install chromium
cp .env.example .env
npm test
```

## Commands

| Command                                    | Runs                            |
| ------------------------------------------ | ------------------------------- |
| `npm test`                                 | Everything                      |
| `npm run test:ui` / `test:api` / `test:db` | One layer                       |
| `npm run test:smoke`                       | Tests tagged `@smoke`           |
| `npm run test:headed`                      | UI tests with a visible browser |
| `npm run report`                           | HTML report                     |

## Structure

```
src/config     environment settings
src/pages      page objects and shared components
src/api        API client and response schemas
src/db         database helper
src/data       test data factories
src/fixtures   custom Playwright fixtures
tests/         ui, api and db specs
```

## Practices used

- Assertions live in tests; page objects hold locators and actions
- Web-first assertions, no hard waits
- Independent, parallel-safe tests with unique data
- Failure screenshots, video and trace
- Lint, type check and tests in GitHub Actions

## Notes

The UI and API targets are shared public demo sites, so they can be slow or temporarily down.
The Chinook database is by Luis Rocha; see its repository for the license.
