# AGENTS.md

## General

- Ask before making architectural decisions, introducing patterns or adding dependencies. Never silently assume requirements.
- Implement only what is requested. Do not refactor unrelated code or introduce speculative functionality.
- Follow established conventions and favour simple, maintainable code over unnecessary abstractions.
- Use native framework capabilities rather than reinventing them.

## TypeScript and contracts

- Use strict TypeScript, descriptive names and no unnecessary abbreviations.
- Prefer `type` over `interface` and inferred types where appropriate. Never use `any` or bypass type safety.
- Define contracts with Zod, infer types from schemas and validate untrusted data at application boundaries. Never duplicate contracts.

## Backend

- Use Node.js 26 LTS, Hono and the official MongoDB driver.
- Organise code by domain, keeping route handlers thin, business logic framework-independent and database access within domain repositories.
- Introduce architectural layers only when needed and reuse the MongoDB client.
- Define request and response contracts using `@hono/zod-openapi` before implementation. Document supported status codes and generate OpenAPI documentation with Scalar as the interactive reference.
- Centralise HTTP error handling in Hono using consistent Zod-defined responses and appropriate status codes. Never swallow errors, expose internal details or add redundant error handling.

## Frontend

- Use React, Vite and TypeScript with a feature-based architecture.
- Keep components focused, separate presentation from business logic and prefer composition. Extract shared code only when genuinely reusable.
- Generate API types using `openapi-typescript` and consume endpoints using `openapi-fetch`.
- Use TanStack Query for server state. Keep API requests, queries and mutations outside UI components and within their owning features.
- Never fetch server data through `useEffect`. Invalidate relevant queries after successful mutations.

## Testing

- Follow TDD using Vitest: write failing tests before implementing functionality.
- Test observable behaviour rather than implementation details. Never weaken tests to make implementations pass.
- Use real database connections for integration tests with isolated test data.
- Run relevant tests, linting and type checking before completing changes.

## Development environment

- Use Docker Compose for application runtimes and MongoDB, with hot reloading and named database volumes. No VSCode Dev Containers.
- Validate environment variables at startup using Zod. Maintain a secret-free `.env.example` and never commit credentials.
- Use pnpm exclusively, pin its version in `package.json`, commit lockfiles and use frozen installations in CI and production.