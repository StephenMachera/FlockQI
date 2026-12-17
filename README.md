# FlockIQ

**Smarter Flocks. Healthier Futures.**

FlockIQ is an AI-powered poultry health monitoring platform that helps farmers detect early signs of illness, understand flock health and access expert support. (Working name during planning: *Jicho*, Swahili for "eye".)

This repository holds the **MVP website**: a Next.js frontend and a FastAPI backend.

## What's in the MVP

| Page | Route | What it shows |
|---|---|---|
| Home | `/` | Value proposition, Monitor / Detect / Protect / Support, the problem, who it's for |
| Features | `/features` | Behaviour tracking, bird classification, droppings photos, disease suggestions, insights, vets, agrovets, learning over time |
| How it works | `/how-it-works` | Six steps from camera to next step, plus the system flow (inputs → cloud processing → results) |
| Vet marketplace | `/marketplace` | Searchable directory of vets and agrovets (with product lists and prices), call/WhatsApp links, and a sign-up form for providers |
| About us | `/about` | The story behind FlockIQ, mission, roadmap, values |
| Contact | `/contact` | Contact form for farmers, vets, agrovets and partners |

> Marketplace listings are **sample data** for the MVP. Online ordering of animal drugs is intentionally not included until the regulatory requirements in Kenya are confirmed.

## Tech stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- **Backend:** FastAPI, Pydantic v2, Uvicorn
- **Storage:** in-memory (MVP). Swap for a database (e.g. Postgres) when providers start registering.

## Project structure

```
backend/
  app/main.py        # FastAPI app and routes
  app/data.py        # sample vets, agrovets, products
  requirements.txt
frontend/
  src/app/           # pages: /, features, how-it-works, marketplace, about, contact
  src/components/    # Header, Footer, PageHero, CtaBand, Icons
  src/lib/           # API client, navigation
  public/            # logo and icon (cropped from docs/brand-sheet.jpeg)
docs/brand-sheet.jpeg
```

## Deploy on Vercel (multi-service)

This repo is one Vercel project with two services, configured in root `vercel.json`:

| Service | Folder | Public path |
|---|---|---|
| `frontend` | `frontend/` | `/` (Next.js site + admin) |
| `backend` | `backend/` | `/api/*` (FastAPI) |

Marketplace/contact forms call same-origin `/api/...`; Vercel rewrites those to the FastAPI service. Leave `NEXT_PUBLIC_API_URL` empty on Vercel. Locally, set it to `http://localhost:8000`.

No service binding is used: the browser talks to `/api` publicly; Next.js does not call FastAPI from server code today.

## Running locally

### 1. Backend (port 8000)

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate   macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Interactive API docs: http://localhost:8000/docs

### 2. Frontend (port 3000)

```bash
cd frontend
cp .env.example .env.local   # sets NEXT_PUBLIC_API_URL
npm install
npm run dev
```

Open http://localhost:3000. If you run the frontend on another port, add it to `CORS_ORIGINS` for the backend (see `backend/.env.example`).

## Admin dashboard

Uses the **same Supabase project** as Valire, but a separate table: `flockiq_profiles` (see `supabase/flockiq_schema.sql`). Valire’s `profiles` / companies are not modified.

1. Put Supabase + Resend + `INITIAL_SUPER_ADMIN_EMAIL` in `frontend/.env.local` (copy from `.env.example`).
2. Run the SQL in `supabase/flockiq_schema.sql` once in the Supabase SQL editor (already applied if you used the shared project).
3. Open http://localhost:3000/admin/login, sign in with the bootstrap email, then claim super admin at `/admin/setup`.
4. Super admins can add other **admins** / **super admins** and send password resets from `/admin/settings`.

## API

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/vets?q=&county=&available=` | List and filter vets |
| GET | `/api/vets/{id}` | One vet |
| GET | `/api/agrovets?county=` | Agrovets with their products |
| GET | `/api/products?q=&category=` | Products across agrovets |
| GET | `/api/counties` | Counties with listings |
| POST | `/api/contact` | Contact form submission |
| POST | `/api/providers/apply` | Vet or agrovet sign-up (status `pending_review`) |

## Brand

| Name | Hex |
|---|---|
| Deep Forest | `#102B29` |
| Forest Green | `#1D4940` |
| Brand green (IQ) | `#2DB87F` |
| Mint Green | `#A9DCC0` |
| Off White | `#F2F6F1` |

## Roadmap

1. **Monitoring**: behaviour tracking, bird classification, droppings photos, alerts to the farmer's phone
2. **Advice**: possible conditions and next steps (always "possible, confirm with a vet")
3. **Vet and agrovet access**: directory and contact (MVP preview in this repo)
4. **Drug listing**: agrovets list drugs and farmers order, after checking regulations

Long term: livestock health in general, with poultry as phase one.
