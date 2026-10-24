# PawketDoc

**A Portable and Centralized Digital Pet Health Record System for Continuity of Veterinary Care in the Philippines**

PawketDoc keeps a pet's health records in one place so they can follow the pet from clinic to clinic. Pet owners record and share their pets' history. Veterinarians add clinical records for pets shared with them. Local Government Units (LGUs) see vaccination coverage in their area. Administrators verify professional accounts and manage the vaccine catalog.

## Contents

1. [Project Overview](#project-overview)
2. [Project Features](#project-features)
3. [Technology Stack](#technology-stack)
4. [System Architecture](#system-architecture)
5. [Project Structure](#project-structure)
6. [Prerequisites](#prerequisites)
7. [Installation and Local Setup](#installation-and-local-setup)
8. [Environment Configuration](#environment-configuration)
9. [Database Configuration](#database-configuration)
10. [Running the Application](#running-the-application)
11. [User Roles and Permissions](#user-roles-and-permissions)
12. [API Documentation](#api-documentation)
13. [Testing and Validation](#testing-and-validation)
14. [Deployment](#deployment)
15. [Known Limitations](#known-limitations)
16. [Troubleshooting](#troubleshooting)

## Project Overview

Pet health information in the Philippines is often scattered across paper booklets and individual clinic systems. When a pet changes clinics, or its owner moves, its history is easily lost. PawketDoc gives every pet one portable digital record that the owner controls.

**Objectives**

- Give pet owners one place to keep pet profiles, health records, documents and appointments.
- Let owners share a pet's history with a verified veterinarian, or temporarily with anyone through a link or QR code.
- Let veterinarians add clinical records to pets they have been given access to.
- Give LGUs aggregate vaccination coverage for pets in their city or municipality.
- Let administrators verify professional accounts, manage users and the vaccine catalog, and review an audit trail.

**Intended users:** pet owners, veterinarians, LGU officers and system administrators.

## Project Features

### Module status

| Module | Status | Notes |
| --- | --- | --- |
| Authentication and User Management | Implemented | Email verification for owners, admin approval for vets and LGUs, admin-created accounts, enable/disable |
| Pet Management | Implemented | Dogs and cats only |
| Pet Health Records | Implemented | Seven record types with attachments |
| Document Management | Implemented | Upload, list, download and delete per pet |
| Record Sharing | Implemented | Vet access grants, and 15-minute public links with a QR code |
| Vaccination Management and Records | Implemented | Admin-managed catalog and a vaccine request queue. Manufacturers are seed-only |
| Automated Reminders and Notifications | Partial | Appointment reminder emails only. There are no vaccine due-date reminders and no in-app notifications |
| Veterinarian Features | Implemented | Work happens through shared pets. The older `/api/vets` endpoints are not used (see [Known Limitations](#known-limitations)) |
| LGU Dashboard | Implemented | Aggregate statistics only |
| Data Export | Partial | Pet owner export only. There is **no LGU export** |
| Administrative Features | Implemented | Verifications, users, vaccines, vaccine requests, audit logs |

### Accounts

- **Pet owners** register and must confirm their email address through a link that expires after 30 minutes. They can request a new link after 60 seconds.
- **Veterinarians and LGU officers** upload a proof document when registering (JPG, PNG or PDF). They can log in only after an admin approves them, and they are emailed when approved or rejected. Rejected accounts are deleted.
- **Admins** can create accounts of any role on the **Users** page. The new user is emailed a one-time link, valid for 24 hours, to set a password. Admin-created vet and LGU accounts are pre-approved.
- Admins can disable or re-enable accounts, but cannot disable their own account or another admin's.
- Pet owners can delete their own account on the **Account** page. Only the user account is removed; their pets and records stay in the database.

### Pet Owner

- **Pets**: name, species (Dog or Cat), breed, birthdate, sex, neutered status, optional biography, optional photo and weight. The pet's weight is updated automatically from its most recent health record. The pet list can be searched and filtered.
- **Health records**: Vaccination, Medical Examination, Treatment, Medication, Laboratory Test, Procedure and Observation. Each record has a title, date, weight and notes, plus fields specific to its type. You can attach up to 5 files per upload. Only the person who created a record can edit or delete it.
- **Vaccination records**: the vaccine list shows only active, approved vaccines for the pet's species. If a vaccine is missing, the owner can submit it as a request for admin review together with the record.
- **Documents**: upload, list, download and delete files for each pet.
- **Appointments**: a calendar for each pet. Owners can create and view appointments (there is no edit or delete yet). A reminder email is sent at 8:00 AM, Philippine time, the day before.
- **Dashboard**: total pets, a count of vaccination records whose next due date is in the future, the 3 most recent records, and upcoming appointments.
- **Sharing**:
  - Grant a verified, enabled veterinarian access to a pet, and revoke it later.
  - Generate a link and QR code that lets anyone view the pet's profile, records, attachments and documents for 15 minutes without logging in.
- **Export**: download a ZIP from the **Account** or **Pets** page. It contains `pets.csv` and one `Record/<Record Type>.csv` file for each record type that has data.

Attachments and documents accept JPG, PNG, WebP and PDF files up to 5 MB each. Download links are signed and expire after 5 minutes.

### Veterinarian

- **Shared with me**: pets whose owners granted access, with their records and documents.
- Add health records to shared pets (including vaccine requests), add attachments, and upload documents. A vet can edit or delete only the records and documents they created.
- **Clinical Records**: every record the vet has created.
- Access stops working as soon as the owner revokes it, or if the vet's account is disabled.

### LGU

- **Dashboard**: covers pets whose owner's `location` exactly matches the LGU account's `location`. It shows registered pets, vaccinated and unvaccinated pets, overall coverage, coverage by vaccine, and vaccination by species. A pet counts as "vaccinated" if it has at least one Vaccination record.

### Admin

- **Verifications**: review a vet's or LGU officer's details and proof document, then approve, or reject with a reason.
- **Users**: search, filter by role, create, enable and disable accounts.
- **Audit Logs**: search who did what and when. This covers logins and logouts, account changes, pet, record and document changes, access grants and revocations, share links, appointments and vaccine changes.
- **Vaccines**:
  - Add a vaccine with a name, species (Dog or Cat), one or more manufacturers and an optional Verified badge. Names must be unique per species, ignoring letter case.
  - Edit manufacturers, the Verified badge and the active status at any time. Name and species are locked once a vaccination record uses the vaccine.
  - Deactivate instead of delete. Inactive vaccines disappear from the vaccination form; existing records are unchanged.
  - **Vaccine requests**: review vaccines submitted by owners and vets. Approving adds the vaccine to the catalog as active and verified. Rejecting keeps it in the catalog as inactive.

On startup the backend adds 16 default vaccines (10 for dogs, 6 for cats) and 7 manufacturers if they are missing. Manufacturers cannot yet be managed in the app.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript 6, Vite 8 (with React Compiler), Tailwind CSS 4, TanStack Query 5, React Router 7, React Hook Form 7, Zod 4, Axios, Recharts 3, react-big-calendar, react-datepicker, react-pdf, qrcode.react, Tabler Icons |
| Backend | Node.js, Express 5, TypeScript 7, Mongoose 9, tsyringe (dependency injection), Zod 4, jsonwebtoken, bcrypt, Multer 2, node-cron 4, express-rate-limit 8 |
| Database | MongoDB (local via Docker Compose; any MongoDB reachable through `MONGODB_URI`) |
| External services | Cloudinary (private file storage), Resend (transactional email) |
| Hosting / CI | GitHub Actions. Backend runs on Azure Web App (`pawketdoc`). Frontend deploys through a Cloudflare deploy hook (default production URL `https://pawketdoc.pages.dev`) |

## System Architecture

```mermaid
flowchart LR
  B[Browser<br/>React SPA] -- "HTTPS + httpOnly cookie" --> API[Express API<br/>/api/*]
  API --> DB[(MongoDB)]
  API -- "authenticated uploads,<br/>5-min signed URLs" --> C[Cloudinary]
  API -- "verification, approval,<br/>setup and reminder emails" --> R[Resend]
  CRON[node-cron<br/>08:00 daily] --> API
```

- **Frontend** (`frontend/`): a single-page app. Each feature has its own folder with `api` calls (Axios), `hooks` (TanStack Query), `components`, `pages`, `schemas` (Zod) and `types`. Routes live in `src/router.tsx`. `ProtectedRoute` requires a logged-in user, and sidebar links are filtered by role. Role permissions themselves are enforced by the backend.
- **Backend** (`backend/`): each request goes through route → middleware → controller → service → Mongoose model. The middleware handles authentication (JWT in the `accessToken` cookie), role checks (`authorizeRoles` / `requireRole`), Zod validation and rate limiting. Services are injected with tsyringe. Errors are returned as `{ "message": "..." }`.
- **Files** are uploaded to Cloudinary as `authenticated` assets, and the API returns short-lived signed download URLs.
- **Background job**: `lib/appointment-reminder.service.ts` runs daily at 08:00 (`APPOINTMENT_REMINDER_TIMEZONE`) and emails owners about the next day's appointments.

## Project Structure

```
pawketdoc/
├── .github/workflows/main_pawketdoc.yml   # CI/CD: frontend deploy hook, backend build + Azure deploy
├── docker-compose.yml                     # Local MongoDB
├── backend/
│   ├── .env.template                      # Copy to .env
│   └── src/
│       ├── index.ts        # Entry point: DB connect → seed → reminder job → listen
│       ├── app.ts          # Express app, CORS, rate limits, route mounting, error handler
│       ├── config/         # MongoDB, Cloudinary, Multer (5 MB, JPG/PNG/WebP/PDF), Resend
│       ├── features/       # One folder per feature: *.routes, *.controller, *.service, *.model, *.schema, *.types
│       │   ├── access/  analytics/  appointment/  audit-log/  auth/  document/  export/
│       │   └── pet/  record/  sharing/  user/  vaccines/  veterinarian/ (legacy)
│       ├── lib/            # Token, password, upload, email, appointment reminders, ZIP writer
│       ├── middleware/     # Auth, role checks, vet access, validation, rate limiting
│       └── seed/           # Default admin account and vaccine catalog
└── frontend/
    ├── public/             # Static images and logo
    └── src/
        ├── features/       # analytics, appointment, audit-log, auth, document, export, pet,
        │                   # record, sharing, user, vaccines (api, hooks, components, pages, schemas, types)
        ├── lib/            # Axios instance and React Query client
        ├── routes/         # ProtectedRoute guard
        ├── shared/         # Shared components, layouts, pages (account, terms, privacy), constants
        ├── utils/          # Date formatting
        └── router.tsx      # Application routes
```

## Prerequisites

| Requirement | Notes |
| --- | --- |
| [Node.js](https://nodejs.org/) 22.x and npm | CI uses Node 22.x |
| Docker Desktop or Docker Engine | Runs the local MongoDB. Alternatively, point `MONGODB_URI` at any MongoDB instance |
| [Resend](https://resend.com) API key | **Required.** The backend will not start without `RESEND_API_KEY` and `RESEND_FROM_EMAIL` |
| [Cloudinary](https://cloudinary.com) account | **Required for any upload**: pet photos, documents, record attachments, and veterinarian/LGU registration (which uploads a proof document) |

## Installation and Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/kurtsanor/pawketdoc.git
cd pawketdoc
```

### 2. Start MongoDB

From the project root:

```bash
docker compose up -d
```

On older Docker installs, use `docker-compose up -d`. This starts a container named `mongo` on port `27017` with a persistent `mongo-data` volume.

### 3. Configure the backend

```bash
cd backend
cp .env.template .env
```

Fill in `.env` as described in [Environment Configuration](#environment-configuration). For local development, add `FRONTEND_URL=http://localhost:5173` so that email links open your local app.

### 4. Install dependencies

```bash
# in backend/
npm install

# in frontend/ (second terminal, from the project root)
cd frontend
npm install
```

### 5. Start both apps

See [Running the Application](#running-the-application).

## Environment Configuration

### Backend (`backend/.env`)

Variables in `.env.template`:

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | **Yes** | none | Resend API key for all emails |
| `RESEND_FROM_EMAIL` | **Yes** | none | Sender, e.g. `PawketDoc <onboarding@resend.dev>` |
| `MONGODB_URI` | No | `mongodb://localhost:27017/pawketdoc` | MongoDB connection string |
| `JWT_SECRET` | No (dev) / **Yes** (deployed) | development placeholder | Signs login tokens |
| `INIT_ADMIN_EMAIL` | No (dev) / **Yes** (deployed) | `admin@gmail.com` | Admin account created on first start if missing |
| `INIT_ADMIN_PASSWORD` | No (dev) / **Yes** (deployed) | `admin123` | Password for that admin |
| `CLOUDINARY_CLOUD_NAME` | For uploads | placeholder | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | For uploads | placeholder | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | For uploads | placeholder | Cloudinary API secret |

Optional variables (not in the template):

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | Backend port |
| `FRONTEND_URL` | `http://localhost:5173` for CORS | The allowed CORS origin **and** the base address for links in emails. If it is unset, verification and setup emails link to `https://pawketdoc.pages.dev` (production), while the approval email links to `http://localhost:5173` |
| `NODE_ENV` | none | Set to `production` when deployed so the login cookie is marked `Secure` |
| `APPOINTMENT_REMINDER_TIMEZONE` | `Asia/Manila` | Time zone for the 8:00 AM reminder job |
| `RATE_LIMIT_WINDOW_MS` | `900000` (15 min) | Rate-limit window for `/api` and `/api/auth` |
| `RATE_LIMIT_MAX_REQUESTS` | `400` | Maximum requests per window per client for `/api` |
| `AUTH_RATE_LIMIT_MAX_REQUESTS` | `10` | Maximum requests per window per client for `/api/auth` (this includes `/api/auth/me`, which the app calls on page load) |

Example local `backend/.env` (placeholders only, never commit real values):

```bash
MONGODB_URI=mongodb://localhost:27017/pawketdoc
INIT_ADMIN_EMAIL=admin@example.com
INIT_ADMIN_PASSWORD=change-me-please
JWT_SECRET=replace-with-a-long-random-string
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
RESEND_API_KEY=re_xxxxxxxxxxxxxxxx
RESEND_FROM_EMAIL=PawketDoc <onboarding@resend.dev>
FRONTEND_URL=http://localhost:5173
AUTH_RATE_LIMIT_MAX_REQUESTS=100   # optional: makes local testing easier
```

`.env` files are git-ignored. Only `.env.template` and `.env.example` are tracked.

### Frontend (`frontend/.env`, optional)

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_BACKEND_URL` | `http://localhost:3000` | API base URL |
| `VITE_FRONTEND_URL` | current site address | Base address used to build share links and QR codes |

## Database Configuration

- **Engine**: MongoDB, accessed through Mongoose. Locally, `docker-compose.yml` runs the `mongo:latest` image.
- **No migrations**: collections and indexes are created by Mongoose on first use. The database name comes from `MONGODB_URI` (`pawketdoc` by default).
- **Connection**: on startup the backend retries the connection up to 10 times with exponential backoff (`config/database.ts`).
- **Seeding** (runs on every start and never overwrites existing data):
  - `seed/seed-admin.ts` creates the admin from `INIT_ADMIN_EMAIL` / `INIT_ADMIN_PASSWORD` if that email doesn't exist.
  - `seed/seed-vaccines.ts` upserts 7 manufacturers and 16 vaccines.

**Main collections and relationships**

| Collection (model) | Purpose | Key relationships |
| --- | --- | --- |
| `users` (`User` with `role` discriminators `OWNER`, `VETERINARIAN`, `LGU`, `ADMIN`) | Accounts. Vets add `clinicName`, `veterinaryLicenseNumber` (unique) and `isVerified`; LGUs add `isVerified` | none |
| `registrationattachments` | Vet/LGU proof documents | `userId` → User |
| `pets` | Pet profiles | `userId` → owner |
| `records` (`Record` with `type` discriminators) | Health records with embedded `attachments` | `petId` → Pet, `userId` → creator |
| `petdocuments` | Pet documents | `petId` → Pet, `userId` → uploader |
| `appointments` | Appointments | `petId` → Pet |
| `accesses` | Vet access grants (`active` / `revoked`) | `petId` → Pet, `userId` → Vet, unique together |
| `shares` | Hashed share-link tokens, auto-deleted by a TTL index on `expiresAt` | `petId`, `ownerId` |
| `vaccines`, `manufacturers` | Vaccine catalog and requests (`approvalStatus`) | `manufacturerIds` → Manufacturer |
| `auditlogs` | Audit trail | `actorId` → User |

## Running the Application

**Backend** (from `backend/`):

```bash
npm run dev
```

The API runs on http://localhost:3000. You should see log lines similar to:

```
Connected to MongoDB
Seeded 16 vaccines and 7 manufacturers.
Appointment reminder job scheduled for 8:00 AM (Asia/Manila)
Server successfully broadcasting on http://localhost:3000
```

Health check: `GET http://localhost:3000/health` returns `{ "status": "ok", ... }`.

**Frontend** (from `frontend/`):

```bash
npm run dev
```

The app runs on http://localhost:5173. Open it and log in with the admin account, or register a new account.

**Scripts**

| Folder | Command | Description |
| --- | --- | --- |
| `backend` | `npm run dev` | Start with auto-reload (`tsx watch`) |
| `backend` | `npm run build` | Compile TypeScript to `dist/` |
| `backend` | `npm start` | Run the compiled build (`node dist/index.js`) |
| `frontend` | `npm run dev` | Start the Vite dev server |
| `frontend` | `npm run build` | Type-check (`tsc -b`) and build to `dist/` |
| `frontend` | `npm run lint` | Run ESLint |
| `frontend` | `npm run preview` | Preview the production build |

## User Roles and Permissions

| Capability | Owner | Vet | LGU | Admin |
| --- | :-: | :-: | :-: | :-: |
| Manage own pets | ✓ | | | |
| View a pet | own | shared | | |
| Add records, attachments and documents | own pets | shared pets | | |
| Edit or delete records and documents | own creations | own creations | | |
| Request a new vaccine | ✓ | ✓ | | |
| Appointments | own pets | | | |
| Grant/revoke vet access, create share links | own pets | | | |
| Owner dashboard and data export | ✓ | | | |
| LGU dashboard | | | ✓ | |
| Delete own account | ✓ | | | |
| Verifications, users, vaccine catalog and requests, audit logs | | | | ✓ |

Authorization is enforced by the backend: role middleware on each route, plus ownership or access checks in the services. See [Known Limitations](#known-limitations) for the one route that does not check ownership.

## API Documentation

All routes are prefixed with `/api`, except `GET /health`. Authenticated routes need the `accessToken` cookie set by `POST /api/auth/login`.

| Method and path | Purpose | Access |
| --- | --- | --- |
| `POST /auth/register` | Register (multipart; `files` required for VETERINARIAN/LGU) | Public |
| `POST /auth/login`, `POST /auth/logout` | Log in (sets cookie) / log out | Public / logged in |
| `POST /auth/verify-email`, `POST /auth/resend-verification` | Owner email verification | Public |
| `POST /auth/setup-account` | Set password for an admin-created account | Public |
| `GET /auth/me` | Current user | Logged in |
| `GET /users`, `POST /users` | List (page, limit, search, role) / create user | Admin |
| `GET /users/unverified`, `GET /users/:id/attachments` | Pending verifications and proof document | Admin |
| `POST /users/:id/verify\|reject\|enable\|disable` | Account actions (`reject` needs `rejectionReason`) | Admin |
| `GET /users/vets?q=` | Search verified vets to share with | Owner |
| `DELETE /users/me` | Delete own account | Owner |
| `GET /pets`, `POST /pets`, `GET /pets/search` | List, create (multipart `photo`), search pets | Owner |
| `GET /pets/shared` | Pets shared with the vet | Vet |
| `GET /pets/:petId` | Pet details | Owner (own), Vet (shared) |
| `PATCH /pets/:petId`, `DELETE /pets/:petId` | Update / delete pet | Owner (own) |
| `GET /records` | Records created by the current user | Owner, Vet |
| `POST /records`, `GET /records/pets/:petId` | Create a record / list a pet's records (filters: type, createdBy, fromDate, toDate, search, page, limit, sortOrder) | Owner, Vet (with access) |
| `GET\|PATCH\|DELETE /records/:recordId` | View / edit / delete (edit and delete: creator only) | Owner, Vet |
| `POST /records/:recordId/attachments` | Upload up to 5 `files` | Record creator |
| `GET\|DELETE /records/:recordId/attachments/:attachmentId` | Signed download URL / remove | Owner, Vet |
| `POST\|GET /documents/pet/:petId` | Upload (`file`) / list documents | Owner, Vet (with access) |
| `GET /documents/:documentId/download`, `DELETE /documents/:documentId` | Signed URL / delete (uploader only) | Owner, Vet |
| `GET /appointments/pets/:petId` | List a pet's appointments | Pet owner |
| `POST /appointments` | Create an appointment (`petId`, `title`, `date`, `time`, `clinic`, `notes`) | Logged in (ownership not yet checked; see [Known Limitations](#known-limitations)) |
| `POST\|DELETE\|GET /access/pets/:petId` | Grant (`toGrantUserId`) / revoke (`toRevokeUserId`) / list vet access | Pet owner |
| `POST /shares/pets/:petId` | Create a 15-minute share link | Owner |
| `GET /shares/:token[/records[/:recordId[/attachments/:attachmentId]]\|/documents[/:documentId]]` | Read-only shared data | Public (valid token) |
| `GET /analytics/pet-owner`, `GET /analytics/lgu` | Dashboards | Owner / LGU |
| `GET /exports/pets` | ZIP of CSVs | Owner |
| `GET /audit-logs` | Paginated audit trail | Admin |
| `GET /vaccines?species=` | Active vaccines for a species | Logged in |
| `GET /vaccines/manufacturers` | Active manufacturers | Admin, Owner, Vet |
| `GET /vaccines/manage`, `POST /vaccines`, `PATCH /vaccines/:vaccineId` | Manage catalog | Admin |
| `GET /vaccines/requests`, `POST /vaccines/requests/:vaccineId/process` | Review vaccine requests (`decision`: APPROVE/REJECT) | Admin |
| `/vets/*` | Legacy vet endpoints, not used by the frontend | Vet |

Rate limits: 400 requests per 15 minutes per client on `/api`, and 10 per 15 minutes on `/api/auth`. Both can be changed with environment variables.

## Testing and Validation

There are **no automated tests** in the repository (neither package defines a `test` script). Validate changes manually with:

```bash
cd backend && npm run build      # TypeScript compile, passes
cd frontend && npm run build     # tsc -b + vite build, passes (with a large-chunk warning)
cd frontend && npm run lint      # currently reports existing errors (see Known Limitations)
```

Functional testing is done manually through the UI with one account for each role. Use the Resend test sender or a verified Resend domain so the emails arrive.

## Deployment

Deployment is defined in `.github/workflows/main_pawketdoc.yml`. It runs on every push to `main`, and can also be started manually (`workflow_dispatch`).

> **Every push to `main` deploys to production.**

1. **Detect Changes** (`dorny/paths-filter`): marks frontend and/or backend as changed. Changes to `docker-compose.yml` or the workflow mark both.
2. **deploy-frontend** (push only): calls the `CLOUDFLARE_DEPLOY_HOOK` secret. The Cloudflare project builds the frontend; its build settings and `VITE_*` variables are configured in Cloudflare, not in this repository.
3. **build-backend**: Node 22, `npm ci`, `npm run build`, `npm run test --if-present`. Uploads the `backend/` folder as an artifact.
4. **deploy-backend** (push only): logs in to Azure with OIDC secrets and deploys to the Azure Web App `pawketdoc` (Production slot).

The frontend lint job is present but commented out. Backend environment variables (`MONGODB_URI`, `JWT_SECRET`, `INIT_ADMIN_*`, `CLOUDINARY_*`, `RESEND_*`, `FRONTEND_URL`, `NODE_ENV=production`) must be set in the Azure App Service configuration.
