# YaatraExpress — Project Documentation

A full-stack, polyglot adventure-travel booking platform — a re-imagined, bolder take on
[yaatraexpress.com](https://yaatraexpress.com/). This document explains **what was built, why,
how the pieces fit together, and how to run and extend it.**

- **Frontend:** React 18 + TypeScript (Vite + TailwindCSS + framer-motion)
- **Main API / gateway:** Node.js + Express + TypeScript (Mongoose)
- **Booking microservice:** Java 21 + Spring Boot 3 (Spring Data MongoDB)
- **Database:** MongoDB 7

---

## 1. Goal & approach

The original site is a marketing/booking site for vetted Indian adventures (Himalayan treks,
Sundarban tiger safaris, Rishikesh rafting, Bir Billing paragliding) that pushes WhatsApp for booking.

We rebuilt it as a **complete booking platform** with a sharper, bolder UI and a real backend:

| Requirement                | Decision                                                                 |
| -------------------------- | ------------------------------------------------------------------------ |
| React + TypeScript         | Vite SPA, Tailwind design system, framer-motion animations               |
| Express + Node             | Main REST API: auth, experiences, leads — and the **gateway**            |
| Java                       | Spring Boot **booking microservice** (the booking ledger)                |
| MongoDB                    | Shared database; Node owns `users`/`experiences`/`leads`, Java owns `bookings` |
| "Better UI"                | "Modern adventure / bold": full-bleed hero, scroll reveals, dark palette |
| Full booking platform      | Catalogue, detail pages, booking flow, accounts, user + admin dashboards |

### Why split Node and Java?

You asked for **both** Node/Express and Java. Rather than pick one, we used each for what it's good at:

- **Node/Express** is the public-facing API and **gateway**. It owns identity (JWT auth) and the
  content catalogue (experiences), validates input, and is the only service the browser talks to.
- **Java/Spring Boot** owns the **booking ledger** — a self-contained domain (references, status
  transitions, payment state). The Node gateway calls it server-to-server when a booking is made.

This is a realistic microservice boundary: the gateway handles auth/content; a dedicated service
owns the transactional booking domain.

---

## 2. Architecture

```
   Browser (React SPA)
        │  REST + JWT (only ever talks to the gateway)
        ▼
┌─────────────────────────┐        server-to-server REST         ┌──────────────────────────┐
│  Node / Express  :4000   │ ───────────────────────────────────▶ │  Java / Spring Boot :8080 │
│  (gateway / main API)    │ ◀─────────────────────────────────── │  (booking microservice)   │
│                          │                                      │                            │
│  • JWT auth (users)      │                                      │  • create booking          │
│  • experiences CRUD      │                                      │  • list (by user / all)    │
│  • leads / enquiries     │                                      │  • update status / payment │
│  • booking PROXY ────────┼──────────────────────────────────────┤  • generates YX-###### ref │
└───────────┬──────────────┘                                      └─────────────┬──────────────┘
            │ Mongoose                                                          │ Spring Data
            │ users · experiences · leads                                       │ bookings
            └───────────────────────────────┬───────────────────────────────────┘
                                             ▼
                                   ┌────────────────────┐
                                   │   MongoDB  :27017   │
                                   │  db: yaatraexpress  │
                                   └────────────────────┘
```

### Booking sequence (the cross-service path)

```
User clicks "Confirm booking" in the React modal
  → POST /api/bookings            (Node, requires JWT)
      → Node validates body (zod) + looks up the Experience in Mongo
      → Node computes totalAmount = price × guests
      → POST http://booking-service:8080/api/v1/bookings   (server-to-server)
          → Java assigns reference YX-######, status=PENDING, payment=UNPAID
          → Java saves to Mongo `bookings`
      ← Java returns the Booking
  ← Node returns the Booking to the browser → success screen shows the reference
```

Admin later `PUT /api/bookings/:id/status` → Node proxies to Java → on `CONFIRMED` the Java
service also flips `paymentStatus` to `PAID` (and `REFUNDED` on cancel of a paid booking).

---

## 3. Repository structure

```
yaatraexpress/
├── README.md                  Quick start + API reference
├── DOCUMENTATION.md           ← this file
├── run.sh                     One-stop run script (docker | dev | seed | build | stop)
├── docker-compose.yml         mongo + booking-service + api + frontend
│
├── frontend/                  React + TypeScript + Vite + Tailwind
│   ├── index.html             Fonts (Sora/Inter), meta
│   ├── tailwind.config.js     Design tokens (ember/forest/ink palette, animations)
│   ├── vite.config.ts         Vite + @ alias
│   ├── Dockerfile             Multi-stage build → nginx
│   ├── nginx.conf             SPA fallback
│   └── src/
│       ├── main.tsx           App bootstrap: Router + React Query + AuthProvider
│       ├── App.tsx            Route table
│       ├── lib/               api client, queries, formatting, constants
│       ├── context/           AuthContext (JWT, current user)
│       ├── components/        Navbar, Footer, ExperienceCard, BookingModal, …
│       ├── layouts/           MainLayout (navbar + footer + WhatsApp FAB)
│       ├── pages/             Home, Experiences, Detail, About, Contact, Login,
│       │                      Register, Dashboard, Admin, NotFound
│       ├── data/              Static content (categories, testimonials, FAQ, gallery)
│       ├── types/             Shared TS types
│       └── styles/            Tailwind entry + component classes
│
├── api/                       Node + Express + TypeScript
│   ├── Dockerfile             Multi-stage → node:20-alpine
│   └── src/
│       ├── server.ts          Boot: connect Mongo, listen
│       ├── app.ts             Express app: helmet, cors, json, routes, error handler
│       ├── config/            env, db connection
│       ├── models/            User, Experience, Lead (Mongoose schemas)
│       ├── middleware/        auth (JWT/admin), validate (zod), error
│       ├── controllers/       auth, experience, booking, lead
│       ├── services/          bookingService — HTTP client to the Java service
│       ├── routes/            REST route table (/api/*)
│       ├── utils/             asyncHandler, ApiError, token (JWT)
│       └── seed/              experiences.ts (data) + seed.ts (runner)
│
└── booking-service/           Java 21 + Spring Boot 3 (Maven)
    ├── pom.xml                Spring Web, Data MongoDB, Validation, Lombok
    ├── Dockerfile             Multi-stage Maven build → temurin JRE
    └── src/main/
        ├── resources/application.yml   port, mongo uri, CORS
        └── java/com/yaatraexpress/booking/
            ├── BookingServiceApplication.java
            ├── model/         Booking, BookingStatus, PaymentStatus
            ├── dto/           CreateBookingRequest, UpdateStatusRequest
            ├── repository/    BookingRepository (Mongo)
            ├── service/       BookingService (reference gen, status logic)
            ├── controller/    BookingController, GlobalExceptionHandler
            └── config/        CorsConfig
```

---

## 4. Data models

### User (`users`, owned by Node)
`name`, `email` (unique), `passwordHash` (bcrypt), `role` (`user` | `admin`), `phone`, timestamps.

### Experience (`experiences`, owned by Node)
`title`, `slug` (unique), `category` (`trekking`|`wildlife`|`rafting`|`paragliding`), `subtitle`,
`location`, `region`, `durationDays`, `price`, `difficulty`, `rating`, `reviewCount`, `heroImage`,
`gallery[]`, `shortDescription`, `description`, `highlights[]`, `inclusions[]`, `exclusions[]`,
`itinerary[{day,title,description}]`, `bestSeason`, `groupSize`, `maxAltitude`, `featured`,
`trending`, `active`, timestamps.

- `featured` → shown in the home "Featured expeditions" grid.
- `trending` → the single trek shown in the home **"Most Trending Right Now" spotlight** (with `maxAltitude`).

### Lead (`leads`, owned by Node)
`name`, `email`, `phone`, `experienceSlug?`, `message`, `status`, timestamps.

### Booking (`bookings`, owned by Java)
`reference` (`YX-######`, unique), `userId`, `userEmail`, `userName`, `experienceId`,
`experienceTitle`, `experienceSlug`, `travelDate`, `guests`, `pricePerPerson`, `totalAmount`,
`contactPhone`, `notes`, `status` (`PENDING`|`CONFIRMED`|`CANCELLED`|`COMPLETED`),
`paymentStatus` (`UNPAID`|`PAID`|`REFUNDED`), `createdAt`, `updatedAt`.

---

## 5. API reference

### Node gateway — prefix `/api`

| Method | Path                    | Auth  | Description                                   |
| ------ | ----------------------- | ----- | --------------------------------------------- |
| GET    | `/health`               | —     | Liveness                                      |
| POST   | `/auth/register`        | —     | Create account → `{token, user}`              |
| POST   | `/auth/login`           | —     | Sign in → `{token, user}`                     |
| GET    | `/auth/me`              | user  | Current user from token                       |
| GET    | `/experiences`          | —     | List; filters: `category`, `q`, `featured`, `trending` |
| GET    | `/experiences/:slug`    | —     | Single experience                             |
| POST   | `/experiences`          | admin | Create                                        |
| PUT    | `/experiences/:id`      | admin | Update                                        |
| DELETE | `/experiences/:id`      | admin | Delete                                        |
| POST   | `/bookings`             | user  | Create booking → **proxied to Java**          |
| GET    | `/bookings/mine`        | user  | My bookings                                   |
| GET    | `/bookings`             | admin | All bookings                                  |
| PUT    | `/bookings/:id/status`  | admin | Update status                                 |
| POST   | `/leads`                | —     | Submit enquiry                                |
| GET    | `/leads`                | admin | List enquiries                                |

Auth is a `Bearer <jwt>` header. JWT payload = `{id, email, name, role}`, signed with `JWT_SECRET`.

### Java booking service — prefix `/api/v1`

| Method | Path                       | Description                |
| ------ | -------------------------- | -------------------------- |
| POST   | `/bookings`                | Create (validated DTO)     |
| GET    | `/bookings`                | All, newest first          |
| GET    | `/bookings/{id}`           | One                        |
| GET    | `/bookings/user/{userId}`  | By user, newest first      |
| PUT    | `/bookings/{id}/status`    | Update status + payment    |
| GET    | `/bookings/health`         | Liveness                   |

The browser never calls this directly — only the Node gateway does (server-to-server).

---

## 6. Frontend — pages & design

### Pages
- **Home** — animated hero; **"Most Trending Right Now" spotlight** (a single featured trek with a
  two-tone title, highlights and 2×2 fact tiles — duration, max altitude, difficulty, season);
  category tiles; featured experiences; value props; stats; testimonials; gallery; FAQ accordion; CTA.
  The spotlight trek is whichever experience is flagged `trending` (managed from the admin panel).
- **Experiences** — category filter chips + destination search (URL-synced query params).
- **Experience detail** — hero, quick-facts, overview, highlights, day-by-day itinerary,
  inclusions/exclusions, gallery, sticky booking sidebar → booking modal.
- **Login / Register** — split-screen auth shell; demo accounts shown on login.
- **Dashboard** (auth) — your bookings with live status + payment badges.
- **Admin** (admin only) — tabs for **Bookings** (status dropdown), **Experiences** (full CRUD via a
  modal form), **Enquiries** (read leads).
- **About / Contact** — founder story + values; contact form persists a lead.
- **404** — themed not-found.

### Design system (`tailwind.config.js` + `styles/index.css`)
- **Palette:** `ember` (warm sunset orange — brand), `forest` (deep green), `ink` (near-black
  green-grey backgrounds), plus `sand`.
- **Type:** `Sora` (display) + `Inter` (body).
- **Motion:** framer-motion scroll reveals (`Reveal`), hover lifts on cards, animated hero.
- **Reusable classes:** `.btn-primary`, `.btn-ghost`, `.card`, `.input`, `.chip`, `.eyebrow`,
  `.container-px`.

### State & data
- **TanStack React Query** for all server data (caching, loading/error states).
- **AuthContext** stores the JWT (localStorage) and the current user; an axios interceptor attaches
  the `Bearer` token to every request. `ProtectedRoute` guards `/dashboard` and `/admin`.

---

## 7. Configuration (environment variables)

### `api/.env`
```
PORT=4000
MONGO_URI=mongodb://localhost:27017/yaatraexpress
BOOKING_SERVICE_URL=http://localhost:8080
JWT_SECRET=change-me-in-production
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
ADMIN_EMAIL=admin@yaatraexpress.com
ADMIN_PASSWORD=Admin@123
```

### `booking-service/.env` (or env vars)
```
SERVER_PORT=8080
SPRING_DATA_MONGODB_URI=mongodb://localhost:27017/yaatraexpress
APP_CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:4000
```

### `frontend/.env`
```
VITE_API_URL=http://localhost:4000/api
```

`.env.example` files exist in each service — copy them to `.env`.

---

## 8. Running the project

The easiest path is the **`run.sh`** helper (see section 9). Manual options:

### A) Docker (everything at once)
```bash
docker compose up --build -d
docker compose exec api node dist/seed/seed.js   # seed once
# Frontend  http://localhost:5173
# API       http://localhost:4000/api/health
# Booking   http://localhost:8080/api/v1/bookings/health
```

### B) Local dev (hot reload)
Needs Node 20+, Java 21 + Maven, and MongoDB (or `docker run -d -p 27017:27017 --name yx-mongo mongo:7`).
```bash
# terminal 1 — Java
cd booking-service && mvn spring-boot:run
# terminal 2 — Node
cd api && cp .env.example .env && npm install && npm run seed && npm run dev
# terminal 3 — Frontend
cd frontend && cp .env.example .env && npm install && npm run dev
```

### Demo accounts (created by the seed)
| Role      | Email                         | Password     |
| --------- | ----------------------------- | ------------ |
| Admin     | `admin@yaatraexpress.com`     | `Admin@123`  |
| Traveller | `traveller@yaatraexpress.com` | `Travel@123` |

---

## 9. The `run.sh` helper

```bash
./run.sh docker     # build & start the whole stack with Docker Compose, then seed
./run.sh dev        # run all three services locally with hot reload (Ctrl+C stops all)
./run.sh seed       # seed MongoDB with experiences + demo accounts
./run.sh build      # build api, frontend and booking-service
./run.sh stop       # stop the Docker stack and any local dev processes
./run.sh help       # usage
```

`dev` mode automatically: ensures MongoDB (starts a `mongo:7` Docker container if needed), builds
the Java jar on first run, seeds the DB, then launches Java + Node (hot reload) + Vite, wiring the
ports together. Override ports/URI via env vars, e.g. `WEB_PORT=3000 ./run.sh dev`.

---

## 10. What was verified

All three services were built and the **full stack was exercised end-to-end** (with an in-process
MongoDB, since Docker needs elevated permissions in the build sandbox):

- ✅ Node API `tsc` build — clean
- ✅ Frontend `tsc` typecheck + `vite build` — clean (≈456 KB JS / 31 KB CSS gzip 142 KB)
- ✅ Java `mvn package` — clean
- ✅ **End-to-end smoke test: 13/13 passed**
  - seeded 8 experiences + admin/demo users
  - public reads: health, experiences list (8), category filter (trekking = 5), single by slug
  - auth: register returns JWT; admin login returns JWT
  - **booking flow Node→Java→Mongo**: created `YX-######`, `totalAmount = price × guests` (₹2400) correct
  - `GET /bookings/mine` returns the booking
  - admin sees all bookings; **non-admin blocked with 403**
  - admin status update → `CONFIRMED`
  - lead/enquiry capture → 201

---

## 11. Production checklist & next steps

Before deploying:
- [ ] Set a strong `JWT_SECRET`; never use the dev default.
- [ ] Set the real WhatsApp number in `frontend/src/lib/constants.ts` (`WHATSAPP_NUMBER`).
- [ ] Replace Unsplash placeholder images (in `api/src/seed/experiences.ts` and
      `frontend/src/data/content.ts`) with your own assets/CDN.
- [ ] Lock CORS (`CLIENT_ORIGIN`, `APP_CORS_ALLOWED_ORIGINS`) to your real domains.
- [ ] Use managed MongoDB (Atlas) and rotate credentials.
- [ ] Put the booking service behind the gateway only (don't expose :8080 publicly).

Natural enhancements:
- **Payments** — integrate Razorpay/Stripe in the Java service; drive `paymentStatus` from webhooks.
- **Image uploads** — admin media upload (S3/Cloudinary) instead of URL fields.
- **Reviews** — let travellers review completed trips (feeds `rating`/`reviewCount`).
- **Email/WhatsApp notifications** — booking confirmations and reminders.
- **Tests** — Jest/supertest for the Node API, JUnit/Testcontainers for the Java service,
  Playwright for the frontend.
- **CI/CD** — build + test + image push pipeline; deploy via the existing Dockerfiles.
```
