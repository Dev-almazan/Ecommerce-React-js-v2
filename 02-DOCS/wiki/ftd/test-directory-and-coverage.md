---
author: Copilot
branch: default
status: done
---
# Test directory and coverage

## Intent

Organize project tests outside application source and provide a coverage command.

## Scope

- Add a top-level `test/` directory mirroring application areas.
- Discover tests only from `test/**/*.test.js`.
- Collect coverage from JavaScript and JSX under `src`.
- Document the Jest interactive, CI and coverage commands.

## Checklist

- [x] Jest discovers tests in `test/`.
- [x] Coverage output is generated under `coverage/`.
- [x] Existing package scripts remain compatible.

## Evidence

- `npm run test:coverage`: 2 suites passed, 2 tests passed.
- Coverage reports generated in `coverage/` as text, LCOV and HTML.
- App shell coverage: 100% statements, branches, functions and lines.
- Cart context coverage: 100% statements, branches, functions and lines.

## Next

Add mirror tests for product, authentication and checkout areas as those behaviors grow.
