# AGENTS.md

## Cursor Cloud specific instructions

This is **Spectrum Dashboard**, a single-page React + TypeScript front-end app built with Vite and Adobe's React Spectrum component library. There are no backend services, databases, or external APIs.

### Key commands

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (Vite on port 5173) |
| Lint | `npm run lint` |
| Build | `npm run build` (runs `tsc -b && vite build`) |
| Preview prod build | `npm run preview` |

### Notes

- The lockfile is `package-lock.json` — always use **npm** (not pnpm/yarn).
- All table data is hardcoded in `src/App.tsx` (`SAMPLE_ROWS`); there is no API layer.
- The build produces a chunk-size warning (>500 kB) from React Spectrum's bundle; this is expected and not an error.
