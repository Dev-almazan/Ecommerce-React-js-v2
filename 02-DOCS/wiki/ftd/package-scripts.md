---
author: Copilot
branch: default
status: done
---
# Package scripts

## Intent

Provide clear npm commands to start, test and build the ecommerce application.

## Scope

- Add `npm run dev` as a development-server alias.
- Keep `npm start` for Create React App compatibility.
- Add a non-interactive test command.
- Document the available package scripts in the README.

## Checklist

- [x] Development scripts execute the existing `react-scripts` server.
- [x] Test scripts cover interactive and one-shot execution.
- [x] README documents every relevant project command.

## Evidence

- `package.json` declares `dev`, `start`, `test`, `test:ci` and `build`.
- `package.json` retains Create React App's existing `react-scripts` implementation.
- README contains the commands for development and testing.

## Next

Run `npm run dev`, then verify the application at `http://localhost:3000`.
