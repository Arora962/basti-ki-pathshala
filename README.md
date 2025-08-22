# Basti Ki Pathshala — MERN Starter

Lightweight MERN starter for the NGO **Basti Ki Pathshala**.

Overview
- Frontend: React (Vite) in `/client`
- Backend: Node + Express + Mongoose in `/server`

Quick start (macOS, zsh):

1. Copy `.env.example` to `.env` in both `server` and `client` (if needed) and update values.
2. Install dependencies for server and client:

```bash
# from project root
npm run install:all
```

3. Start development (runs server + client concurrently):

```bash
npm run dev
```

Open `http://localhost:5173` for the frontend. The backend runs on `http://localhost:5500` by default.

## How to run (dev)

1. Copy example env: `cp .env.example .env`
2. Install dependencies and start dev servers:

```bash
npm run install:all
npm run dev
```

Open `http://localhost:5173` for the frontend. The backend runs on `http://localhost:5000` by default.

## Requirements coverage

- Home page — Done (React `Home` page)
- Intern/Volunteer Registration form — Done (`/apply` page, POST /api/applicants)
- Admin view to see applicants — Done (`/admin` page, GET /api/applicants)
- MERN stack scaffold — Done (client/server folders)

Replace this README section with your GitHub/demo link once you push the project.

Notes
- The server exposes a basic applicants API at `/api/applicants`.
- Fill in `MONGODB_URI` in `.env` (or use a local MongoDB) before starting.
- Add your GitHub/demo link here once deployed.

Project structure (partial):
- client/  — React app (Vite)
- server/  — Express API

