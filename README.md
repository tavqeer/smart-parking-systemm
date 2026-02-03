# Smart Parking Lot System (MERN)

Objective: Manage and auto-allocate parking slots with filtering logic and a clean UI.

## Features
- Add parking slots
- View all slots
- Park vehicle with filters (EV charging, covered)
- Remove vehicle / free a slot
- Output display pane for system messages

## Slot Allocation Logic
- The system finds the nearest available matching slot.
- Nearest means the lowest `slotNo` that meets the criteria.
- If no slot qualifies, the API returns `No slot available`.

## Tech Stack
- Backend: Node.js, Express, MongoDB, Mongoose
- Frontend: React + Vite

## Local Setup

### Backend
1. Go to `backend`
2. Install dependencies: `npm install`
3. Update environment variables in `backend/.env`

```
PORT=5000
NODE_ENV=development
MONGODB_URI=<your-mongodb-uri>
CLIENT_ORIGIN=http://localhost:5173
```

4. Run the server: `npm run dev`

### Frontend
1. Go to `frontend`
2. Install dependencies: `npm install`
3. Copy `frontend/.env.example` to `frontend/.env` and update API URL

```
VITE_API_URL=http://localhost:5000
```

4. Run the app: `npm run dev`

## API Endpoints
- `GET /api/slots` ? list all slots
- `POST /api/slots` ? add a slot
- `POST /api/parking/park` ? park vehicle
- `POST /api/parking/unpark` ? remove vehicle

## Deployment (Render)

Render can host the backend and frontend as separate services.

### Backend Service
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Env Vars:
  - `MONGODB_URI` = your MongoDB connection string
  - `NODE_ENV` = `production`
  - `CLIENT_ORIGIN` = your frontend URL

### Frontend Service (Static Site)
- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Env Vars:
  - `VITE_API_URL` = your backend URL


