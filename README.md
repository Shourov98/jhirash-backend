# backend-jhirash

Production-grade TypeScript + Express backend scaffold following strict layered architecture and engineering standards from `agent.md`.

## Setup instructions

```bash
npm install
cp .env.example .env
npm run dev
```

## Environment variables

- `NODE_ENV`: `development` | `test` | `production`
- `PORT`: API port (default `4000`)
- `LOG_LEVEL`: pino level (default `info`)
- `API_PREFIX`: route prefix (default `/api/v1`)

## Run locally

```bash
npm run dev
```

## Build and start

```bash
npm run build
npm start
```

## Run tests

```bash
npm test
npm run test:coverage
```

## Quality checks

```bash
npm run lint
npm run typecheck
npm run format:check
```

## Project structure

```text
src/
  config/
  controllers/
  services/
  repositories/
  routes/
  middleware/
  errors/
  utils/
tests/
  unit/
  integration/
docs/
  openapi.yaml
```

Flow: `Route -> Controller -> Service -> Repository -> Database`.

## Error handling strategy

- Domain errors extend `BaseAppError` with `errorCode`, `httpStatusCode`, and optional metadata.
- Services throw domain errors.
- Controllers forward errors unchanged.
- `errorHandlerMiddleware` normalizes response payloads and hides stack traces in production.

## Middleware overview

- `requestContextMiddleware`: request correlation ID.
- `requestLoggerMiddleware`: structured request logs (JSON).
- `validate`: body/params/query schema validation with Zod.
- `authenticationMiddleware`: bearer auth parsing and user injection.
- `authorize`: role-based authorization.
- `notFoundMiddleware`: consistent 404 errors.
- `errorHandlerMiddleware`: final global error middleware.

## API docs

- OpenAPI spec: `docs/openapi.yaml`
- Prefix: `/api/v1`
- Included endpoints: `/health`, `/tasks`, `/tasks/{taskId}/status`

## Branch strategy

- `feature/<short-description>`
- `fix/<short-description>`
- `refactor/<short-description>`
- `chore/<short-description>`
- `test/<short-description>`
- `hotfix/<short-description>`

Rules: lowercase, hyphen-separated, no vague names, no direct commits to `main`.

## Commit convention

Conventional Commits format:

```text
type(scope): short description
```

Allowed types: `feat`, `fix`, `refactor`, `chore`, `test`, `docs`, `perf`, `build`, `ci`.

## Pre-commit and CI

- Husky hooks: `pre-commit`, `commit-msg`
- lint-staged for formatting/linting staged files
- commitlint for commit message checks
- GitHub Actions CI runs lint, typecheck, and tests
