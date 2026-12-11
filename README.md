# NEXA Solutions

A fictional digital services company website, built as a full-stack learning project.

- **Frontend:** Vue 3, Vite, Tailwind CSS (in `client/`, added in a later milestone)
- **Backend:** Node.js, Express, Knex, SQLite (in `server/`)
- **Features:** public marketing site, contact enquiry form, admin dashboard

## Requirements

- Node.js 22 or newer
- Git

## Getting started

```bash
cd server
npm install
cp .env.example .env    # on Windows PowerShell: Copy-Item .env.example .env
npm run dev
```

The API runs at http://localhost:3000. Check it with `GET /api/health`.

## Project structure

- `server/`: Express REST API
  - `src/app.js`: builds the Express app (no port; testable)
  - `src/server.js`: starts the app listening
  - `src/config/`: validated environment configuration
  - `src/middleware/`: shared middleware such as error handling
- `client/`: Vue 3 application (not created yet)
- `docs/`: project notes and decisions

## Status

- Milestone 0: project setup (done)
- Milestone 1: Express foundation (done)