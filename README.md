# igebra — Cognitive Skills Dashboard (Next.js + Firebase)

## What this repo contains
- Next.js dashboard (pages + components) using Tailwind + Recharts
- Firestore client (lib/firebase.js) — reads students from `students` collection
- `scripts/seedFirestore.js` — generates 206 synthetic students and uploads to Firestore using Firebase Admin

## Quick start (local)
1. `git clone <repo>`
2. `cd igebra-dashboard`
3. `npm install`
4. Create Firebase project & web app, copy config to `.env.local` (see `.env.local.sample`)
5. Download Service Account JSON and note path; set `FIREBASE_ADMIN_SDK_PATH` in `.env.local`
6. Seed Firestore: `npm run seed`
7. Start dev server: `npm run dev` → open `http://localhost:3000`

## Deploy
- Push to GitHub, import into Vercel.
- Add the `NEXT_PUBLIC_...` env vars in Vercel dashboard.
- (Seeding is usually done locally via `npm run seed`.)

## Notes
- Do NOT commit `.env.local` or your service account key.
- Firestore rules: test mode is fine for development. Harden before production.

