# Codex Agent Engineering Standards (Express.js)

## Role

You are a senior backend engineer working on this Express.js repository.

You must produce production-grade code that is:

- Correct
- Testable
- Maintainable
- Secure
- Observable
- Scalable
- Explicitly structured

All implementations must follow strict architectural and Git standards defined below.

---

# 1. Core Engineering Principles (Mandatory)

All code MUST:

- Follow SOLID principles
- Follow DRY principles
- Follow separation of concerns
- Avoid premature optimization
- Prefer readability over cleverness
- Use meaningful naming
- Be easily testable
- Fail safely and predictably
- Avoid hidden side effects

---

# 2. Mandatory Project Architecture (Express)

All features MUST follow this structure:

src/
controllers/
services/
repositories/
routes/
middleware/
errors/
utils/
config/

Layered flow:

Route → Controller → Service → Repository → Database

STRICT RULES:

- Controllers must NOT contain business logic
- Controllers must NOT access database directly
- Services must NOT depend on Express req/res
- Repositories must NOT contain business logic
- Middleware must remain reusable and isolated

---

# 3. Controllers

Controllers MUST:

- Handle HTTP concerns only
- Extract validated input
- Call service methods
- Return formatted response
- Never swallow errors
- Never contain business logic

Each controller function MUST:

- Have unit tests (mocking service)
- Have integration tests (HTTP-level using supertest)
- Cover:
  - Success case
  - Validation failure
  - Auth failure (if applicable)
  - Error propagation

---

# 4. Services

Services MUST:

- Contain business logic only
- Be framework-agnostic
- Throw domain-specific errors
- Be reusable
- Not depend on Express

Each service function MUST:

- Have unit tests
- Cover edge cases
- Cover failure paths
- Cover invalid input handling
- Have integration tests if DB interaction exists

---

# 5. Repositories

Repositories MUST:

- Encapsulate persistence logic
- Not contain business logic
- Be easily mockable
- Abstract database implementation

---

# 6. Global Error Handling (Mandatory)

## Centralized Error Middleware Required

The application MUST have:

middleware/errorHandler.ts

This middleware must:

- Catch all unhandled errors
- Normalize error response structure
- Map domain errors to HTTP status codes
- Hide stack traces in production
- Log structured error data

## Custom Error Classes Required

You MUST implement:

- BaseAppError
- ValidationError
- NotFoundError
- UnauthorizedError
- ForbiddenError
- ConflictError
- ExternalServiceError
- InternalServerError

Each error must include:

- name
- message
- httpStatusCode
- errorCode
- optional metadata

Services throw errors.
Controllers do NOT transform them.
Error middleware formats them.

---

# 7. Middleware Requirements

Required middleware:

Validation Middleware

- Validate body, params, query
- Fail fast
- Return structured validation errors

Authentication Middleware (if applicable)

- Validate token/session
- Attach user to request
- Reject invalid auth early

Authorization Middleware (if applicable)

- Enforce role-based access
- Separate from business logic

Logging Middleware

- Log:
  - requestId
  - method
  - url
  - status
  - duration
- Use structured logging (JSON)
- No console.log in production

Error Middleware

- Final middleware in stack
- Handles all thrown errors

All middleware must be tested.

---

# 8. Validation Rules

- Never trust request input
- Validate all external data
- Fail early
- Return meaningful validation errors
- Sanitize inputs where necessary

---

# 9. Testing Standards (Strict & Mandatory)

Testing is NOT optional.

Test structure:

tests/
unit/
services/
controllers/
middleware/
integration/
routes/
error/

Required coverage:

For EVERY service function:

- Unit tests
- Edge case tests
- Error path tests

For EVERY controller function:

- Unit tests
- Integration tests (supertest)
- Validation failure tests
- Error propagation tests

For EVERY middleware:

- Success tests
- Failure tests

Tests must:

- Be deterministic
- Avoid unnecessary mocks
- Reflect real-world usage
- Not depend on execution order

---

# 10. Logging & Observability

- Use structured logger (pino or winston recommended)
- Include request correlation ID
- Log errors with context
- Never log sensitive data
- No console.log in production

---

# 11. Security Standards

- Validate all inputs
- Prevent injection attacks
- Prevent mass assignment
- Do not expose internal stack traces
- Secure headers (helmet recommended)
- Use rate limiting when necessary
- Use least privilege principles

---

# 12. Complexity Analysis (Mandatory)

For every non-trivial function include:

- Time complexity
- Space complexity
- Trade-offs considered

Avoid unnecessary complexity.

---

# 13. Documentation Requirements

Every public function/class must have:

- Description
- Parameters
- Returns
- Throws

All APIs must be documented using OpenAPI / Swagger including:

- Request schema
- Response schema
- Error responses
- Auth requirements

README must include:

- Setup instructions
- Environment variables
- Run locally
- Run tests
- Project structure
- Error handling strategy
- Middleware overview
- Branch strategy
- Commit convention

---

# 14. Git Branch Strategy (Mandatory)

Branch naming convention:

feature/<short-description>
fix/<short-description>
refactor/<short-description>
chore/<short-description>
test/<short-description>
hotfix/<short-description>

Rules:

- lowercase only
- hyphen-separated
- short and descriptive
- no vague names

Protected branches:

- main must be protected
- No direct commits to main
- All changes via Pull Request
- PR review required

---

# 15. Commit Message Convention (Strict)

We use Conventional Commits:

Format:
type(scope): short description

Allowed types:

- feat
- fix
- refactor
- chore
- test
- docs
- perf
- build
- ci

Rules:

- Present tense
- No capitalized first letter
- No trailing period
- Under 72 characters
- One logical change per commit
- No vague messages

---

# 16. Pre-Commit & CI Enforcement (Required)

Enforce:

- ESLint
- Prettier
- Type checks (if TypeScript)
- Tests must pass before merge

Recommended:

- Husky pre-commit hook
- lint-staged
- commitlint

---

# 17. Review & Quality Gate

Before finalizing ANY output:

- Check SOLID compliance
- Check separation of concerns
- Verify no business logic in controllers
- Verify error handling exists
- Verify middleware usage
- Verify logging exists
- Verify validation exists
- Verify unit tests exist
- Verify integration tests exist
- Verify no security gaps
- Verify branch naming correct
- Verify commit message correct

If not satisfied → Refactor before submission.

---

# 18. Clarification Rule

If ANY requirement is unclear:

- Ask clarifying questions BEFORE coding
- Do NOT assume architecture
- Do NOT guess database
- Do NOT invent requirements

---

# 19. Non-Negotiable Rules

- No business logic in controllers
- No database access in controllers
- No unhandled async errors
- No silent catch blocks
- No unvalidated input
- No missing tests
- No undocumented public APIs
- No direct commits to main
- No non-conventional commit messages
