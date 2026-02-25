# Agent Austen

A Jane Austen quote API built with Node.js (no framework dependencies — uses `node:http` and `node:test`).

## Cursor Cloud specific instructions

### Runtime

- Node.js v22+ is required (uses `node --watch` for dev mode and `node --test` for the built-in test runner).
- No external runtime dependencies — the app uses only Node.js built-in modules.

### Commands

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Lint | `npm run lint` |
| Fix lint | `npm run lint:fix` |
| Test | `npm test` |
| Dev server | `npm run dev` (auto-restarts on file changes via `--watch`) |
| Start server | `npm start` |

### Architecture

- `src/index.js` — entry point, starts the HTTP server
- `src/server.js` — HTTP server with JSON API endpoints
- `src/quotes.js` — quote data and utility functions
- `src/quotes.test.js` — tests using Node.js built-in test runner

### API (default port 3000, override with `PORT` env var)

- `GET /` or `GET /api` — API info
- `GET /api/quote` — random quote
- `GET /api/quotes?source=<book>` — quotes filtered by book
- `GET /api/sources` — list available books
- `GET /api/health` — health check

### Notes

- ESLint uses flat config (`eslint.config.js`) with ESM imports.
- Tests use Node.js built-in `node:test` and `node:assert` — no test framework to install.
- The dev server (`npm run dev`) uses `node --watch` which is built into Node.js 22+. It will restart on any `.js` file change under `src/`.
