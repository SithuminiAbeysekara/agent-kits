# Agent KITS

AI discovery optimization platform for ecommerce brands.

## Prerequisites

- Node.js 18+
- Docker (for local Supabase)
- npm

## Local Development

1. **Clone** `git clone git@github.com:your-org/agent-kits.git && cd agent-kits`
2. **Install** `npm install`
3. **Environment** Copy `.env.example` to `.env.local` and fill in values
4. **Database** `npx supabase start`
5. **Run** `npm run dev` → http://localhost:3000

## Environment Variables

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SENTRY_DSN=
```

## Stack

- **Frontend** — Next.js 14 (App Router) + Tailwind CSS
- **Database** — Supabase (PostgreSQL)
- **Error tracking** — Sentry
- **Hosting** — Vercel (frontend) + Railway (Playwright worker)