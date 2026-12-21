# Luxe Beauty Lounge

Brand website and booking flow for a spa in Tangier, Morocco.
Live site: [lbeauty-lounge.vercel.app](https://lbeauty-lounge.vercel.app)

## What it does

- Home, about, services and packages pages
- Online booking form
- Gallery, testimonials, FAQ and contact
- Smooth page and scroll animations with Framer Motion

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Framer Motion
- CSS Modules
- Deployed on Vercel

## Local setup

```bash
git clone https://github.com/le3shiri/lbeauty_lounge.git
cd lbeauty_lounge
npm install
npm run dev
```

Open http://localhost:3000.

## Private pages

`/price-book` (internal price book) and `/admin` are protected on the server with HTTP Basic Auth (`src/proxy.ts`).
Set `PRIVATE_PAGES_PASSWORD` in the environment (Vercel project settings, or `.env.local` for local work). Any user name works.
If the variable is not set, these pages stay locked.
