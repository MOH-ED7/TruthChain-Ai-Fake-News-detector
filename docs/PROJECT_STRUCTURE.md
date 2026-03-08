# Project Structure

This repository is organized as a full-stack application with a clear split between frontend and backend concerns.

## Folders

- `client/` React + Vite frontend
  - `client/src/app/components/` reusable UI and layout components
  - `client/src/app/pages/` route-level pages
  - `client/src/app/services/` API/service modules
  - `client/src/app/contexts/` app-wide contexts
  - `client/src/app/config/` frontend runtime configuration
  - `client/src/styles/` global and theme styles
- `server/` Express API backend
  - `server/routes/` API route handlers
  - `server/services/` business/service integrations (Gemini, etc.)
  - `server/models/` MongoDB models
  - `server/middleware/` auth and request middleware
  - `server/config/` server environment/config helpers
  - `server/store/` fallback storage implementations
- `docs/` internal project documentation

## Root Files

- `.env` environment values for frontend/backend
- `.env.example` example env template
- `package.json` scripts and dependencies
- `vite.config.ts` frontend build/dev config (points to `client/`)
- `README.md` setup and run instructions

## Conventions

- Keep UI code in `client/` only.
- Keep API and data logic in `server/` only.
- Put docs in `docs/` instead of scattering markdown files.
- Add new feature pages in `client/src/app/pages/` and services in `client/src/app/services/`.
