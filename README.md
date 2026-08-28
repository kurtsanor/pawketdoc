# pawketdoc

Centralized Digital Pet Health Record System for Continuity of Veterinary Care in the Philippines

# Installation

_Note: MongoDB Atlas is NOT needed for development. A local MongoDB container is included automatically using docker compose._

Before you begin:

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

### 2. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on http://localhost:5173

### 3. Start the backend

```bash
cd backend
npm install
npm run dev

```

Runs on http://localhost:3000

### 4. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **MongoDB**: localhost:27017
