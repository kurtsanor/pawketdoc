# PawketDoc

**A Portable and Centralized Digital Pet Health Record System for Continuity of Veterinary Care in the Philippines**

PawketDoc lets pet owners keep their pets' health records in one place and share them with veterinarians, while giving LGUs an overview of local pet vaccination data. Administrators verify professional accounts, manage users and the vaccine catalog, and can review an audit trail of system activity.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Scripts](#scripts)
- [API Overview](#api-overview)
- [Project Structure](#project-structure)
- [Deployment](#deployment)

# Features

| Role | What they can do |
| --- | --- |
| **Pet Owner** | Register pets, manage health records, documents and appointments, share a pet's records with a veterinarian or through a temporary link or QR code, view their dashboard, export their data, receive appointment reminder emails |
| **Veterinarian** | View pets shared with them and add and manage clinical records |
| **LGU** | View the LGU dashboard with pet registration and vaccination statistics for their city or municipality, and export the pet data in their location |
| **Admin** | Verify veterinarian and LGU accounts, create and manage users, manage the vaccine catalog, view audit logs |

## Accounts and verification

- New accounts confirm their email address through a link sent by email.
- Pet owner accounts can log in right after registering.
- Veterinarian and LGU accounts must first be verified by an admin on the **Verifications** page. They receive an email once they are approved or rejected.
- Admins can also create accounts directly on the **Users** page. The new user receives an email link to set up their account.
- Admins can enable or disable any user account (except their own and other admins).
- Pet owners can delete their own account on the **Account** page. Their pets, records, documents and access entries are left in place.

## Pet Owner

- **Pets**: register dogs and cats with name, breed, birthdate, sex, neutered status, biography and photo. Edit or remove a pet at any time.
- **Health records**: Vaccination, Medical Examination, Treatment, Medication, Laboratory Test, Procedure and Observation. Each record can have attachments (JPG, PNG, WebP or PDF, up to 5 MB each).
- **Documents**: upload and download documents for each pet (JPG, PNG, WebP or PDF, up to 5 MB each).
- **Appointments**: a calendar of appointments per pet. A reminder email is sent the day before at 8:00 AM (Philippine time by default).
- **Dashboard**: total pets, vaccinations due soon, recent health records and upcoming appointments.
- **Record sharing**:
  - Give a verified veterinarian access to a pet and revoke it at any time.
  - Generate a shareable link or QR code for a pet. The link expires after 15 minutes and lets anyone with it view the pet's overview, records and documents without logging in.
- **Data export**: download all your pets and their records as a ZIP of CSV files (`pets.csv` and one file per record type) from the **Account** page and the Pets page.

## Veterinarian

- **Shared with me**: view the pets that owners have shared, including their records and documents.
- **Clinical Records**: add and manage the clinical records you created for shared pets.

## LGU

- **Dashboard**: pet registration and vaccination statistics for pets whose owners are in the LGU's city or municipality: total registered pets, vaccinated and unvaccinated pets, overall vaccination coverage, coverage by vaccine type and vaccination by species.
- **Data export**: download the pet information and pet records within the LGU's location as a ZIP file containing `pet_information.csv` and `pet_records.csv`.

## Admin

- **Verifications**: review the registration details and attached documents of veterinarians and LGU officers, then verify or reject them.
- **Users**: search and filter users by role, create accounts, and enable or disable them.
- **Vaccines**: manage the vaccines that can be used in vaccination records (see below).
- **Audit Logs**: search and filter a record of who did what and when, including user, record, access and vaccine changes.

## Vaccine Management (Admin)

Admins manage the vaccines available in vaccination records on the **Vaccines** page.

- **View** every vaccine, including inactive ones, with its species, manufacturers, status and how many vaccination records use it. Search by name and filter by species or status.
- **Add** a vaccine with a name, species (Dog or Cat), one or more manufacturers and an optional Verified badge. A vaccine cannot have the same name as another vaccine of the same species (letter case is ignored). The same name can exist for both Dog and Cat.
- **Edit** a vaccine's manufacturers, Verified badge and status. The name and species can be changed only while no vaccination record uses the vaccine.
- **Deactivate or reactivate** a vaccine. Vaccines are never deleted. An inactive vaccine can no longer be chosen for new vaccination records, and existing records are not affected.

When creating a vaccination record, the vaccine list shows only active vaccines for the pet's species, and the manufacturer list shows only that vaccine's active manufacturers. Vaccination records store the vaccine and manufacturer names, so older records stay unchanged when the catalog changes. Every change is written to the audit log under the entity **Vaccine**.

The default catalog is 16 vaccines (10 for dogs, 6 for cats) and 7 manufacturers, added automatically when the backend starts. Manufacturers are not managed in the app yet; a vaccine can use any of the seeded manufacturers.

# Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, TanStack Query, React Router, React Hook Form, Zod, Recharts
- **Backend**: Node.js, Express, TypeScript, Mongoose, tsyringe, Zod
- **Database**: MongoDB
- **Services**: Cloudinary (file uploads), Resend (emails)

# Installation

_Note: MongoDB Atlas is NOT needed for development. A local MongoDB container is included automatically using docker compose._

Before you begin:

- Install [Node.js](https://nodejs.org/) 22 or later.
- Ensure Docker Desktop (or Docker Engine) is running on your machine.
- Clone the repository and change into the project folder:

```bash
git clone https://github.com/kurtsanor/pawketdoc.git
cd pawketdoc
```

### 1. Start the local MongoDB container

Inside the project root directory enter the command:

```bash
docker-compose up -d
```

### 2. Set up the backend environment variables

Copy the template and fill in the values:

```bash
cd backend
cp .env.template .env
```

| Variable | Required | Description |
| --- | --- | --- |
| `MONGODB_URI` | No | Defaults to `mongodb://localhost:27017/pawketdoc` (the docker compose container) |
| `INIT_ADMIN_EMAIL` | No | Email of the admin account created on first start |
| `INIT_ADMIN_PASSWORD` | No | Password of the admin account created on first start |
| `JWT_SECRET` | No | Secret used to sign login tokens. Always set this outside local development |
| `CLOUDINARY_CLOUD_NAME` | For uploads | Needed for pet photos, documents, record attachments and registration files |
| `CLOUDINARY_API_KEY` | For uploads | |
| `CLOUDINARY_API_SECRET` | For uploads | |
| `RESEND_API_KEY` | **Yes** | The backend will not start without it |
| `RESEND_FROM_EMAIL` | **Yes** | The backend will not start without it |

Optional variables not in the template:

| Variable | Default |
| --- | --- |
| `PORT` | `3000` |
| `FRONTEND_URL` | `http://localhost:5173` (allowed CORS origin) |
| `APPOINTMENT_REMINDER_TIMEZONE` | `Asia/Manila` |
| `NODE_ENV` | Set to `production` when deployed so login cookies are sent securely |

_Note: If `INIT_ADMIN_EMAIL` and `INIT_ADMIN_PASSWORD` are not set, the admin account uses the defaults in `backend/src/seed/seed-admin.ts`. Change these for any shared or deployed environment._

### 3. Start the backend

```bash
cd backend
npm install
npm run dev
```

Runs on http://localhost:3000

On start, the backend:

1. Connects to MongoDB.
2. Creates the admin account if it does not exist yet.
3. Adds the default vaccines and manufacturers if they are missing (`backend/src/seed/seed-vaccines.ts`). Existing entries are left as they are, so changes made on the Vaccines page, such as deactivating a vaccine, are kept after a restart.
4. Schedules the daily appointment reminder emails (8:00 AM).

### 4. Set up the frontend environment variables (optional)

Create a `frontend/.env` file if you need to change the defaults:

```bash
VITE_BACKEND_URL=http://localhost:3000
VITE_FRONTEND_URL=http://localhost:5173
```

- `VITE_BACKEND_URL` defaults to `http://localhost:3000`.
- `VITE_FRONTEND_URL` is used to build shareable pet record links. Set it, otherwise the links will not work.

### 5. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on http://localhost:5173

### 6. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Health check**: http://localhost:3000/health
- **MongoDB**: localhost:27017

Log in with the admin account from step 2, or register a new account.

# Scripts

| Location | Command | Description |
| --- | --- | --- |
| `backend` | `npm run dev` | Start the backend with auto-reload |
| `backend` | `npm run build` | Compile TypeScript to `dist/` |
| `backend` | `npm start` | Run the compiled backend |
| `frontend` | `npm run dev` | Start the Vite dev server |
| `frontend` | `npm run build` | Type-check and build for production |
| `frontend` | `npm run lint` | Run ESLint |
| `frontend` | `npm run preview` | Preview the production build |

# API Overview

All routes are under `/api`. Apart from registration, login, email verification, account setup and shared links, they require a logged-in user. Role restrictions are enforced by the backend.

| Route | Purpose | Roles |
| --- | --- | --- |
| `/auth` | Register, log in, log out, verify email, resend verification, set up an admin-created account, current user | Public / any |
| `/users` | List and create users; verify, reject, enable and disable accounts; search verified vets; delete own account | Admin (own-account deletion and vet search: Pet Owner) |
| `/pets`, `/records`, `/documents`, `/appointments` | Pets, health records, documents and appointments | Pet Owner (records also Veterinarian) |
| `/shares`, `/access`, `/vets` | Share records with a veterinarian or through a temporary link | Pet Owner / Veterinarian / public link |
| `/analytics` | Owner and LGU dashboard data | Pet Owner / LGU |
| `/exports/pets` | Download an owner's pets and records as CSV files in a ZIP | Pet Owner |
| `/exports/lgu` | Download the pet information and records in the LGU's location as a ZIP | LGU |
| `/audit-logs` | View the audit trail | Admin |
| `/vaccines?species=` | List active vaccines and manufacturers for a species | Any logged-in user |
| `/vaccines/manage`, `/vaccines/manufacturers` | List all vaccines and the active manufacturers | Admin |
| `/vaccines`, `/vaccines/:vaccineId` | `POST` add a vaccine, `PATCH` edit, activate or deactivate it | Admin |

# Project Structure

```
pawketdoc/
├── backend/
│   └── src/
│       ├── config/       # Database, Cloudinary, Multer and Resend setup
│       ├── features/     # One folder per feature (routes, controller, service, model, types, schema)
│       ├── lib/          # Shared services (tokens, passwords, uploads, emails, reminders, ZIP)
│       ├── middleware/   # Authentication, role checks and request validation
│       └── seed/         # Initial admin account and default vaccine catalog
├── frontend/
│   └── src/
│       ├── features/     # One folder per feature (api, hooks, components, pages, types, schemas)
│       ├── lib/          # Axios instance and React Query client
│       ├── routes/       # Route guards
│       ├── shared/       # Shared components, layouts, pages and constants
│       └── router.tsx    # Application routes
└── docker-compose.yml    # Local MongoDB
```

Backend features: `access`, `analytics`, `appointment`, `audit-log`, `auth`, `document`, `export`, `pet`, `record`, `sharing`, `user`, `vaccines`, `veterinarian`.

Frontend features: `analytics`, `appointment`, `audit-log`, `auth`, `document`, `export`, `pet`, `record`, `sharing`, `user`, `vaccines`.

# Deployment

Pushing to `main` runs the GitHub Actions workflow in `.github/workflows/main_pawketdoc.yml`:

- **Frontend** changes trigger a deploy through a deploy hook.
- **Backend** changes are installed with `npm ci`, built, and deployed to Azure Web App.

_Note: Every push to `main` goes to production. Work on a separate branch and merge through a pull request._
