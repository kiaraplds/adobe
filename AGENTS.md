# AGENTS

## Cursor Cloud specific instructions

This is a **Spectrum Dashboard** — a single-page React app (React 19 + TypeScript 6 + Vite 8) using Adobe's React Spectrum component library. There is no backend, database, or external API; all data is hardcoded.

### Commands

| Action | Command |
|--------|---------|
| Install | `npm install` |
| Dev server | `npm run dev` (Vite on port 5173) |
| Lint | `npm run lint` (ESLint) |
| Build | `npm run build` (tsc + Vite) |
| Preview prod build | `npm run preview` |

### Notes

- No test framework is configured; there are no automated tests to run.
- The dev server supports HMR; code changes are reflected immediately without restart.
- `npm start` is an alias for `npm run dev`.
