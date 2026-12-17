# Command Center

A personal command center: one dashboard, with a module for each pillar of life.
React + Vite on the web, the same build wrapped as an Android app with Capacitor,
Supabase for login and data.

Modules: **Studies** (in progress) · Workouts and Books (coming from Treino and bookdash).

## Setup

1. **Supabase**: create a project at supabase.com.
   - SQL Editor → run [supabase/schema.sql](supabase/schema.sql).
   - Authentication → Users → **Add user** with your email and password. Then under
     Sign In / Providers, turn **off** "Allow new users to sign up", since this app is only for you.
   - Project Settings → API → copy the Project URL and the `anon` public key.
2. **Local** (Node 24+, required by Capacitor 9): `cp .env.example .env`, paste the two values, then `npm install` and `npm run dev`.
3. **Web (PC)**: import the repo on Netlify (settings come from `netlify.toml`) and add
   `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables.
4. **Android**: needs Android Studio. Run `npm run android`: it builds, copies the web
   build into `android/` and opens Android Studio, where ▶ Run installs it on your phone.

## Adding a module

See [src/modules/index.js](src/modules/index.js). A module is a folder under `src/modules/`
that exports `{ id, name, icon, Page, DashboardCard }`. Register it in the list and it gets a
route (`/<id>`), a nav entry and a dashboard card. Modules can be `.jsx` or `.tsx`.
