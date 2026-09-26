# Pawketdoc

Centralized Digital Pet Health Record System for Continuity of Veterinary Care in the Philippines

PawketDoc lets pet owners keep their pets' health records in one place and share them with veterinarians, while giving LGUs an overview of local pet vaccination data.

## Features

| Role | What they can do |
| --- | --- |
| **Pet Owner** | Register pets, manage health records, documents and appointments, share a pet's records with a veterinarian or through a shareable link, view their dashboard |
| **Veterinarian** | View pets shared with them, add and manage clinical records |
| **LGU** | View the LGU dashboard with pet registration and vaccination statistics |
| **Admin** | Verify veterinarian and LGU accounts, manage users, view audit logs |

Pet owner accounts can log in right after registering. Veterinarian and LGU accounts must first be verified by an admin on the **Verifications** page.

Health record types: Vaccination, Medical Examination, Treatment, Medication, Laboratory Test, Procedure and Observation.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, TanStack Query, React Router, Recharts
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

On start, the backend connects to MongoDB, creates the admin account if it does not exist yet, and schedules the daily appointment reminder emails (8:00 AM).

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

# Project Structure

```
pawketdoc/
├── backend/
│   └── src/
│       ├── config/       # Database, Cloudinary, Multer and Resend setup
│       ├── features/     # One folder per feature (routes, controller, service, model, types, schema)
│       ├── lib/          # Shared services (tokens, passwords, uploads, emails, reminders)
│       ├── middleware/   # Authentication, role checks and request validation
│       └── seed/         # Initial admin account
├── frontend/
│   └── src/
│       ├── features/     # One folder per feature (api, hooks, components, pages, types, schemas)
│       ├── lib/          # Axios instance and React Query client
│       ├── routes/       # Route guards
│       ├── shared/       # Shared components, layouts, pages and constants
│       └── router.tsx    # Application routes
└── docker-compose.yml    # Local MongoDB
```

Backend features: `access`, `analytics`, `appointment`, `audit-log`, `auth`, `document`, `pet`, `record`, `sharing`, `user`, `veterinarian`.

# Deployment

Pushing to `main` runs the GitHub Actions workflow in `.github/workflows/main_pawketdoc.yml`:

- **Frontend** changes trigger a deploy through a deploy hook.
- **Backend** changes are installed with `npm ci`, built, and deployed to Azure Web App.

_Note: Every push to `main` goes to production. Work on a separate branch and merge through a pull request._
