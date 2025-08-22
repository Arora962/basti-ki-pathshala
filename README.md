# Basti Ki Pathshala — MERN full-stack

This repository contains a simple, deployable MERN app created for the NGO "Basti Ki Pathshala". It includes a responsive React (Vite) frontend and an Express + Mongoose backend with an applicants API.

## Features

- Home, About, Our Impact pages
- Volunteer / Intern registration form (POST /api/applicants)
- Admin view listing applicants (GET /api/applicants)
- Mobile responsive styles and improved UI

## Project structure

- `client/` — React (Vite) frontend
- `server/` — Express API with Mongoose models

## Prerequisites

- Node.js 18+ and npm
- MongoDB (local or Atlas)

## Quickstart (development)

1. Copy environment example and update values as needed:

```bash
cp .env.example .env
# then edit .env to set MONGODB_URI and PORT if required
```

2. Install dependencies and run both apps locally:

```bash
npm run install:all
npm run dev
```

Open the frontend at `http://localhost:5173` and the backend at the port you set in `.env`.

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

Notes
- The server exposes a basic applicants API at `/api/applicants`.
- Fill in `MONGODB_URI` in `.env` (or use a local MongoDB) before starting.
- Add your GitHub/demo link here once deployed.

Project structure (partial):
- client/  — React app (Vite)
- server/  — Express API

