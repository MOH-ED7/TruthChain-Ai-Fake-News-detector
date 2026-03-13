# TruthChain AI Web App

TruthChain AI is a full‑stack news verification platform that combines AI claim extraction, cross‑source validation, and a blockchain‑style audit hash to deliver transparent credibility scores for articles and links.

## Key Capabilities
- Verify articles by URL or full text
- AI claim extraction and reasoning (Gemini)
- Cross‑source verification using RSS feeds
- Domain credibility and publish‑date validity checks
- Confidence scoring with clear labels
- Result history, analytics dashboard, and audit log

## Architecture Overview
- Frontend: React + Vite SPA
- Backend: Express API with JWT auth
- Data: MongoDB with in‑memory fallback
- Integrations: Gemini AI + RSS feeds

## Project Structure
- `client/` Frontend app (React + Vite)
- `server/` Backend API
- `docs/` Project guidelines and documentation
- `.env` Local runtime configuration

See `docs/PROJECT_STRUCTURE.md` for details.

## Quick Start
1. Install dependencies
```bash
npm install
```

2. Create `.env` in the project root and set required variables.

3. Run frontend and backend together
```bash
npm run dev:full
```

Or run separately:
```bash
npm run dev
npm run dev:backend
```

## Environment Variables
Required backend variables:
- `MONGODB_URI`
- `JWT_SECRET`
- `GEMINI_API_KEY`

Common frontend variables:
- `VITE_API_BASE_URL` (defaults to `http://localhost:4000/api`)

Use `.env.example` as a template.

## Scripts
- `npm run dev` — Start Vite frontend
- `npm run dev:backend` — Start Express backend
- `npm run dev:full` — Run both concurrently
- `npm run build` — Build frontend to `dist/client`

## API Endpoints
- `GET /api/health`
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/analysis`
- `GET /api/analysis/:id`
- `GET /api/analysis`
- `GET /api/analysis/stats/dashboard`
- `GET /api/analysis/blockchain`

## Deployment Notes
- Frontend builds to `dist/client` (Vite config).
- Backend reads `PORT` and binds accordingly.
- Set `CLIENT_URL` to the deployed frontend origin for CORS.

## Security
- JWT‑based authentication
- Protected analysis routes
- No secrets should be committed to Git

## License
Add your license here.
