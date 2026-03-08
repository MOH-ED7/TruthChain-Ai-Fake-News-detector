# TruthChain AI Web App

TruthChain AI is a full-stack web app for news verification with:
- React + Vite frontend
- Express + MongoDB backend
- Gemini-powered analysis API
- JWT-based auth (login/signup)

## Project Structure

- `client/` Frontend app (React + Vite)
- `server/` Backend API
- `docs/` Project guidelines and documentation
- `.env` Local runtime configuration

See detailed structure notes in `docs/PROJECT_STRUCTURE.md`.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Ensure `.env` exists in the project root (already created in this workspace).

3. Run frontend and backend together:
```bash
npm run dev:full
```

Or run them separately:
```bash
npm run dev
npm run dev:backend
```

## API Endpoints

- `GET /api/health`
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/analysis`
- `GET /api/analysis/:id`

## Build

```bash
npm run build
```
