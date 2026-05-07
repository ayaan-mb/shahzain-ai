# SHAHZAIN AI Platform

SHAHZAIN AI is a premium full-stack AI platform inspired by ChatGPT-style product UX with a futuristic yellow-white design system, modern dashboard, and streaming-ready backend.

## What is included
- Production-style monorepo structure (`frontend` + `backend`)
- Futuristic landing page with hero, trust, feature grid, demo, testimonials, pricing, and premium footer
- ChatGPT-like dashboard with sidebar, suggestions, markdown messages, copy/regenerate actions, voice/file controls
- Secure backend scaffold using JWT auth middleware and protected streaming chat endpoint
- OpenAI streaming Server-Sent Events route pattern for real-time token delivery

## Tech Stack
### Frontend
- Next.js 14, React 18, TypeScript
- Tailwind CSS + custom design tokens
- Framer Motion animations

### Backend
- Node.js, Express, TypeScript
- MongoDB (Mongoose)
- JWT authentication
- OpenAI SDK streaming

## Structure
- `frontend/src/app/page.tsx`: landing page
- `frontend/src/app/dashboard/page.tsx`: AI dashboard
- `frontend/src/components/landing/sections.tsx`: complete marketing sections
- `frontend/src/components/chat/chat-ui.tsx`: platform chat UI
- `backend/src/server.ts`: API bootstrap
- `backend/src/routes/auth.routes.ts`: token login scaffold
- `backend/src/routes/chat.routes.ts`: protected AI streaming route
- `backend/src/middleware/auth.middleware.ts`: JWT gate

## Setup
1) Install dependencies
```bash
cd frontend && npm install
cd ../backend && npm install
```

2) Configure backend env
```bash
cp backend/.env.example backend/.env
```

3) Run apps
```bash
cd backend && npm run dev
cd frontend && npm run dev
```

## API quick reference
- `POST /api/auth/login`
  - body: `{ "email": "you@example.com" }`
  - response: `{ token, user }`

- `POST /api/chat/stream` (requires `Authorization: Bearer <token>`)
  - body: `{ "messages": [{"role":"user","content":"Hello"}] }`
  - response: text/event-stream chunks + `[DONE]`

## Next production upgrades
- Add persistent user/chat/message Mongo models
- Add Google OAuth verification flow
- Add request validation (zod), rate limit, logging, and observability
- Add tests (frontend component tests + backend integration tests)
