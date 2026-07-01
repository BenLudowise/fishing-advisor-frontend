# Fishing Advisor — Frontend (Next.js)

The "What should I throw?" form. Talks to the Spring Boot backend.

## Running it

1. Make sure the **backend is running first** (the Spring Boot app on port 8080).

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) If your backend runs somewhere other than localhost:8080,
   copy `.env.local.example` to `.env.local` and set `BACKEND_URL`.

4. Start the dev server:
   ```bash
   npm run dev
   ```

5. Open http://localhost:3000

Fill out the form, hit "What should I throw?", and you'll get advice back
from your backend — which is calling Claude under the hood.

## How it connects to the backend

The browser never talks to Spring Boot directly. Instead:

```
Browser  →  /api/advice (Next.js route)  →  http://localhost:8080/api/advice (Spring Boot)
```

The Next.js route in `app/api/advice/route.ts` forwards the request and
passes the session cookie through in both directions — that's what makes
the free-query counter work correctly per visitor (the same thing that
tripped you up testing with PowerShell).

## Project structure

```
app/
├── layout.tsx              # fonts, metadata, page shell
├── page.tsx                # hero + form
├── globals.css             # the tackle/sonar theme tokens
├── api/advice/route.ts     # proxy to Spring Boot (forwards cookies)
└── components/
    ├── AdviceForm.tsx      # the input form + submit logic
    └── ResultCard.tsx      # renders Claude's advice
lib/
└── types.ts                # shared request/response types
```

## Before deploying

- The free-query gate and AI call all live in the backend, so nothing
  sensitive is exposed here — good.
- When you deploy, set `BACKEND_URL` to your deployed backend's URL.
- Vercel is the easiest host for this (it's a Next.js app): push to GitHub,
  import the repo in Vercel, set the `BACKEND_URL` env var, done.
