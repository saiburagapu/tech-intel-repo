# Tech Intelligence Platform (Scaffold)

This is a minimal GitHub-ready scaffold for the Tech Intelligence Platform you described.

- `backend/` – Node.js API server (Express) with placeholder routes for auth, search, tech cards, watchlist, and matching.
- `frontend/` – Next.js app with basic pages for login, browse, tech detail, watchlist, admin upload/review, and problem → tech matching.

> Note: Business logic, database integration, and AI calls are intentionally stubbed so you or your team can plug in real implementations.

## Getting Started

### Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on: http://localhost:4001

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: http://localhost:3000

Make sure `NEXT_PUBLIC_API_URL` in `frontend/.env.local` (or default in `lib/api.ts`) points to `http://localhost:4001/api`.
# tech-intel-repo
