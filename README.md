# YaatraExpress 🏔️

A full-stack adventure-travel booking platform — a re-imagined, bolder take on
[yaatraexpress.com](https://yaatraexpress.com/). Browse vetted Himalayan treks, tiger safaris,
river rafting and paragliding, book a trip, and manage everything from an admin dashboard.

## Architecture

A polyglot microservice setup, exactly as requested:

```
┌──────────────┐      ┌─────────────────────┐      ┌──────────────────────┐
│   Frontend   │─────▶│   Node / Express     │─────▶│   Java / Spring Boot  │
│ React + TS   │ REST │   main API (TS)      │ REST │   booking service     │
│  (Vite)      │◀─────│ auth · experiences   │◀─────│   bookings ledger     │
└──────────────┘      └──────────┬───────────┘      └──────────┬───────────┘
                                 │                              │
                                 └──────────────┬───────────────┘
                                                ▼
                                        ┌──────────────┐
                                        │   MongoDB     │
                                        └──────────────┘
```

| Service           | Stack                                   | Port  | Responsibility                                   |
| ----------------- | --------------------------------------- | ----- | ------------------------------------------------ |
| `frontend`        | React 18 + TypeScript + Vite + Tailwind | 5173  | Bold adventure UI, booking flow, admin dashboard |
| `api`             | Node + Express + TypeScript + Mongoose  | 4000  | Auth (JWT), experiences CRUD, booking proxy, leads |
| `booking-service` | Java 21 + Spring Boot 3 + Spring Data   | 8080  | Booking ledger (create, list, status, payments)  |
| `mongo`           | MongoDB 7                               | 27017 | Shared datastore                                 |

The **Node API** owns users and experiences and acts as the gateway; when a booking is created it
calls the **Java service**, which owns the booking ledger. The browser only ever talks to the Node API.

> 📘 Full project documentation (architecture, data models, decisions, verification) lives in
> **[DOCUMENTATION.md](DOCUMENTATION.md)**.

## Quick start

### Easiest — the `run.sh` helper

```bash
./run.sh docker   # build & start the whole stack with Docker, then seed
./run.sh dev      # run all three services locally with hot reload (Ctrl+C stops all)
./run.sh seed     # seed MongoDB with experiences + demo accounts
./run.sh build    # build api, frontend and booking-service
./run.sh stop     # stop everything
```

### Option A — Docker (everything at once)

```bash
docker compose up --build
# Frontend  → http://localhost:5173
# Node API  → http://localhost:4000/api/health
# Java svc  → http://localhost:8080/api/v1/bookings/health
```

Then seed demo data (experiences + admin/demo users) into the running Mongo:

```bash
docker compose exec api node dist/seed/seed.js
```

### Option B — Run locally (dev mode, hot reload)

You need **Node 20+**, **Java 21 + Maven**, and **MongoDB** (or just run Mongo via Docker:
`docker run -d -p 27017:27017 --name yx-mongo mongo:7`).

```bash
# 1. Java booking service
cd booking-service
cp .env.example .env            # optional, defaults are fine
mvn spring-boot:run             # http://localhost:8080

# 2. Node API (new terminal)
cd api
cp .env.example .env
npm install
npm run seed                    # loads experiences + demo accounts
npm run dev                     # http://localhost:4000

# 3. Frontend (new terminal)
cd frontend
cp .env.example .env
npm install
npm run dev                     # http://localhost:5173
```

## Demo accounts

Created by the seed script:

| Role      | Email                          | Password    |
| --------- | ------------------------------ | ----------- |
| Admin     | `admin@yaatraexpress.com`      | `Admin@123` |
| Traveller | `traveller@yaatraexpress.com`  | `Travel@123`|

Sign in as admin to reach **/admin** (manage bookings, experiences and enquiries).

## Features

- **Bold, animated UI** — full-bleed hero, scroll reveals (framer-motion), category & experience cards
- **Experience catalogue** — filter by category, search by destination, rich detail pages with itineraries
- **Booking flow** — date/guests/contact, total calculation, confirmation with booking reference
- **Auth** — JWT register/login, protected routes, role-based admin access
- **User dashboard** — view your bookings with live status & payment state
- **Admin dashboard** — manage all bookings (update status), full experience CRUD, read enquiries
- **Enquiry capture** — contact form persists leads to MongoDB
- **WhatsApp-first** support, mirroring the original site's booking style

## API reference (Node, prefix `/api`)

| Method | Path                       | Auth   | Description                       |
| ------ | -------------------------- | ------ | -------------------------------- |
| POST   | `/auth/register`           | —      | Create account                   |
| POST   | `/auth/login`              | —      | Sign in                          |
| GET    | `/auth/me`                 | user   | Current user                     |
| GET    | `/experiences`             | —      | List (filters: category, q, featured) |
| GET    | `/experiences/:slug`       | —      | Single experience                |
| POST   | `/experiences`             | admin  | Create                           |
| PUT    | `/experiences/:id`         | admin  | Update                           |
| DELETE | `/experiences/:id`         | admin  | Delete                           |
| POST   | `/bookings`                | user   | Create booking (→ Java service)  |
| GET    | `/bookings/mine`           | user   | My bookings                      |
| GET    | `/bookings`                | admin  | All bookings                     |
| PUT    | `/bookings/:id/status`     | admin  | Update booking status            |
| POST   | `/leads`                   | —      | Submit enquiry                   |
| GET    | `/leads`                   | admin  | List enquiries                   |

### Java booking service (prefix `/api/v1`)

`POST /bookings` · `GET /bookings` · `GET /bookings/{id}` · `GET /bookings/user/{userId}` ·
`PUT /bookings/{id}/status`

## Project layout

```
yaatraexpress/
├── docker-compose.yml
├── frontend/          # React + TypeScript + Vite + Tailwind
├── api/               # Node + Express + TypeScript (main API / gateway)
└── booking-service/   # Java + Spring Boot (booking microservice)
```

## Notes

- Images are served from Unsplash placeholders — swap them for your own in the seed data and content files.
- Set a real `JWT_SECRET` and `WHATSAPP_NUMBER` before going to production
  (`api/.env` and `frontend/src/lib/constants.ts`).
- The Node API and Java service share one MongoDB database but own separate collections
  (`users`/`experiences`/`leads` vs `bookings`).
```
