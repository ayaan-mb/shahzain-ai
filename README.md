# SHAHZAIN AI Platform

SHAHZAIN AI is a premium full-stack AI platform inspired by ChatGPT-style product UX with a futuristic yellow-white design system, modern dashboard, and streaming-ready backend.

## Quick Start (Fix for "localhost refused to connect")
Run these commands exactly from repository root:

```bash
npm install
npm run install:all
npm run dev
```

Then open:
- Frontend: `http://localhost:3000`
- Dashboard: `http://localhost:3000/dashboard`
- Backend health: `http://localhost:5000/health`

> If port 3000 is busy, Next.js may switch to 3001 automatically. Check terminal output.

## Why it failed earlier
- The apps were not started from a single root command.
- Backend could stop if MongoDB was unavailable.

This update adds a root-level dev runner and demo-safe DB startup.

## Stack
- Frontend: Next.js 14, React 18, TypeScript, Tailwind CSS, Framer Motion
- Backend: Node.js, Express, TypeScript, OpenAI SDK
- DB: MongoDB (optional in demo mode)

## Structure
- `frontend/`: landing + dashboard app
- `backend/`: API server with auth + streaming route

## Environment
Copy and edit:
```bash
cp backend/.env.example backend/.env
```

For AI streaming endpoint:
- set `OPENAI_API_KEY`
- optionally set `OPENAI_MODEL` (default: `gpt-4.1-mini`)
- call `/api/auth/login` first to receive token
- pass `Authorization: Bearer <token>` to `/api/chat/stream`

## Scripts
- `npm run dev` → run frontend + backend together
- `npm run dev:frontend`
- `npm run dev:backend`
