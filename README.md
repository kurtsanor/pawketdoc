# PawketDoc

**A Portable and Centralized Digital Pet Health Record System for Continuity of Veterinary Care in the Philippines**

PawketDoc keeps a pet's health records in one place so they can follow the pet from clinic to clinic. Pet owners record and share their pets' history, veterinarians add clinical records for pets shared with them, LGUs see local vaccination coverage, and administrators verify professional accounts and manage the vaccine catalog.

## Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Troubleshooting](#troubleshooting)
- [Scripts](#scripts)
- [API Overview](#api-overview)
- [Project Structure](#project-structure)
- [Contributing and Deployment](#contributing-and-deployment)

## Features

| Role | Summary |
| --- | --- |
| **Pet Owner** | Manage pets, health records, documents and appointments; share records with a vet or by link/QR code; dashboard; data export; reminder emails |
| **Veterinarian** | View pets shared with them; add and manage clinical records |
| **LGU** | Vaccination dashboard for their city or municipality; data export |
| **Admin** | Verify vet and LGU accounts; manage users and the vaccine catalog; audit logs |

### Accounts

- **Pet owners** register and confirm their email address through the link sent to them before they can log in.
- **Veterinarians and LGU officers** upload proof documents when registering and can log in only after an admin approves them. They are emailed when approved or rejected.
- **Admins** can create accounts on the **Users** page; the new user gets an email link to set a password. Admins can disable or re-enable accounts, but not their own or another admin's.
- Pet owners can delete their own account on the **Account** page. Their pets and records are kept.

### Pet Owner

- **Pets**: dogs and cats with name, breed, birthdate, sex, neutered status, biography and photo.
- **Health records**: Vaccination, Medical Examination, Treatment, Medication, Laboratory Test, Procedure and Observation, each with optional attachments.
- **Documents**: upload and download files per pet.
- **Appointments**: a calendar per pet, with a reminder email at 8:00 AM the day before.
- **Dashboard**: total pets, vaccinations due soon, recent records and upcoming appointments.
- **Sharing**: grant a verified vet access to a pet (and revoke it), or generate a link or QR code that lets anyone view the pet's records and documents for 15 minutes without logging in.
- **Export**: download all pets and records as a ZIP of CSV files from the **Account** or **Pets** page.

Attachments and documents accept JPG, PNG, WebP and PDF files up to 5 MB each.

### Veterinarian

- **Shared with me**: pets shared by their owners, with records and documents.
- **Clinical Records**: the records you have added for shared pets.

### LGU

- **Dashboard**: for pets whose owners live in the LGU's city or municipality: registered pets, vaccinated and unvaccinated pets, overall coverage, coverage by vaccine type and vaccination by species.
- **Export**: a ZIP with `pet_information.csv` and `pet_records.csv` for the same pets.

### Admin

- **Verifications**: review a vet's or LGU officer's details and documents, then approve or reject with a reason.
- **Users**: search, filter by role, create, disable and enable accounts.
- **Audit Logs**: search who did what and when (logins, account, record, access and vaccine changes).
- **Vaccines**: manage the vaccines offered in vaccination records.
  - Add a vaccine with a name, species (Dog or Cat), one or more manufacturers and an optional Verified badge. Names must be unique per species, ignoring letter case.
  - Edit manufacturers, the Verified badge and status at any time. Name and species are locked once a vaccination record uses the vaccine.
  - Deactivate instead of delete. Inactive vaccines disappear from the vaccination form; existing records are unchanged.

The vaccination form only lists active vaccines for the pet's species. The backend seeds 16 default vaccines (10 dog, 6 cat) and 7 manufacturers on startup; manufacturers cannot yet be managed in the app.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, TanStack Query, React Router, React Hook Form, Zod, Recharts
- **Backend**: Node.js, Express, TypeScript, Mongoose, tsyringe, Zod
- **Database**: MongoDB
- **Services**: Cloudinary (file uploads), Resend (emails)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 22 or later
- Docker Desktop (or Docker Engine), running
- A [Resend](https://resend.com) API key (required: the backend will not start without it)
- A [Cloudinary](https://cloudinary.com) account (optional: needed for photos, documents and attachments)

MongoDB Atlas is not needed for development; docker compose runs a local MongoDB.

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

On older Docker installs, use `docker-compose up -d`.

### 3. Configure the backend

```bash
cd backend
cp .env.template .env
```

Fill in `.env`:

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | **Yes** | Resend API key for all emails |
| `RESEND_FROM_EMAIL` | **Yes** | Sender address, e.g. `PawketDoc <onboarding@resend.dev>` |
| `MONGODB_URI` | No | Defaults to `mongodb://localhost:27017/pawketdoc` |
| `JWT_SECRET` | No | Signs login tokens. Has a development default; always set it when deployed |
| `INIT_ADMIN_EMAIL` | No | Admin account created on first start |
| `INIT_ADMIN_PASSWORD` | No | Password for that admin account |
| `CLOUDINARY_CLOUD_NAME` | For uploads | |
| `CLOUDINARY_API_KEY` | For uploads | |
| `CLOUDINARY_API_SECRET` | For uploads | |

Optional variables (not in the template):

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | Backend port |
| `FRONTEND_URL` | `http://localhost:5173` | Allowed CORS origin |
| `APPOINTMENT_REMINDER_TIMEZONE` | `Asia/Manila` | Time zone for the 8:00 AM reminders |
| `NODE_ENV` | | Set to `production` when deployed so login cookies are sent securely |
| `RATE_LIMIT_WINDOW_MS` | `900000` | Rate-limit window in milliseconds for API and authentication requests |
| `RATE_LIMIT_MAX_REQUESTS` | `100` | Maximum requests per window for `/api` |
| `AUTH_RATE_LIMIT_MAX_REQUESTS` | `10` | Maximum requests per window for `/api/auth` |

If `INIT_ADMIN_EMAIL` and `INIT_ADMIN_PASSWORD` are not set, the admin login uses the defaults in `backend/src/seed/seed-admin.ts`. Change them for any shared or deployed environment.

### 4. Start the backend

Still in `backend/`:

```bash
npm install
npm run dev
```

The API runs on http://localhost:3000. On startup it connects to MongoDB, creates the admin account if missing, adds any missing default vaccines (without overwriting changes made on the Vaccines page) and schedules the reminder emails.

### 5. Start the frontend

In a second terminal, from the project root:

```bash
cd frontend
npm install
npm run dev
```

The app runs on http://localhost:5173. To point it elsewhere, create `frontend/.env`:

```bash
VITE_BACKEND_URL=http://localhost:3000   # defaults to http://localhost:3000
VITE_FRONTEND_URL=http://localhost:5173  # base for share links; defaults to the current site address
```

### 6. Log in

Open http://localhost:5173 and log in with the admin account from step 3, or register a new account. Health check: http://localhost:3000/health.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Backend exits with `RESEND_API_KEY is not configured` | Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in `backend/.env` |
| Verification or reminder emails don't arrive | Resend's test sender (`onboarding@resend.dev`) only delivers to your own Resend account email. Register test accounts with that address or verify a domain in Resend |
| Photo, document or attachment uploads fail | Set the three `CLOUDINARY_*` variables |
| Backend can't connect to MongoDB | Check the container is running with `docker ps` |
| Frontend requests fail with CORS errors | Make sure `FRONTEND_URL` in `backend/.env` matches the address the frontend runs on |

## Scripts

| Folder | Command | Description |
| --- | --- | --- |
| `backend` | `npm run dev` | Start with auto-reload |
| `backend` | `npm run build` | Compile TypeScript to `dist/` |
| `backend` | `npm start` | Run the compiled build |
| `frontend` | `npm run dev` | Start the Vite dev server |
| `frontend` | `npm run build` | Type-check and build for production |
| `frontend` | `npm run lint` | Run ESLint |
| `frontend` | `npm run preview` | Preview the production build |

There are no automated tests yet. Before opening a pull request, run `npm run build` in both folders and `npm run lint` in `frontend`.

## API Overview

All routes start with `/api`. Everything except registration, login, email verification, account setup and share links requires a logged-in user, and the backend enforces each role.

| Route | Purpose | Roles |
| --- | --- | --- |
| `/auth` | Register, log in and out, verify email, set up an admin-created account, current user | Public |
| `/users` | List, create, verify, reject, enable and disable users | Admin |
| `/users/vets`, `/users/me` | Search verified vets to share with; delete own account | Pet Owner |
| `/pets` | Pets | Pet Owner (Veterinarian: shared pets only) |
| `/records`, `/documents` | Health records and documents | Pet Owner, Veterinarian |
| `/appointments` | Appointments | Pet Owner |
| `/shares`, `/access`, `/vets` | Share links and vet access | Pet Owner, Veterinarian, public (share links) |
| `/analytics` | Owner and LGU dashboards | Pet Owner, LGU |
| `/exports/pets` | Owner data export | Pet Owner |
| `/exports/lgu` | LGU data export | LGU |
| `/audit-logs` | Audit trail | Admin |
| `GET /vaccines?species=` | Active vaccines for a species | Any logged-in user |
| `GET /vaccines/manage`, `GET /vaccines/manufacturers` | Full vaccine catalog and active manufacturers | Admin |
| `POST /vaccines`, `PATCH /vaccines/:vaccineId` | Add, edit, activate or deactivate a vaccine | Admin |

## Project Structure

```
pawketdoc/
├── backend/src/
│   ├── config/       # MongoDB, Cloudinary, Multer and Resend setup
│   ├── features/     # One folder per feature: routes, controller, service, model, schema, types
│   ├── lib/          # Tokens, passwords, uploads, emails, reminders, ZIP
│   ├── middleware/   # Authentication, role checks, request validation
│   └── seed/         # Default admin account and vaccine catalog
├── frontend/src/
│   ├── features/     # One folder per feature: api, hooks, components, pages, schemas, types
│   ├── lib/          # Axios instance and React Query client
│   ├── routes/       # Route guards
│   ├── shared/       # Shared components, layouts, pages and constants
│   └── router.tsx    # Application routes
└── docker-compose.yml
```

Backend features: `access`, `analytics`, `appointment`, `audit-log`, `auth`, `document`, `export`, `pet`, `record`, `sharing`, `user`, `vaccines`, `veterinarian`.

## Deployment

**Every push to `main` deploys to production.** Pushing to `main` runs `.github/workflows/main_pawketdoc.yml`, which deploys frontend changes through a deploy hook and builds and deploys backend changes to Azure Web App.
