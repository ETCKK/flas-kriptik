Flaş Kriptik is a cryptic wordplay puzzle game designed for the Turkish language.

## Setup

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Local Supabase

The local stack needs Docker. Start it:

```bash
npm run db:start
```

Copy `.env.example` to `.env.local`. It already holds the local stack's URL and publishable key; `npx supabase status` prints them if they change. Stop the stack with `npm run db:stop`.
