# Lakshmanan G - Liquid Glass Portfolio

Premium React/Vite portfolio for Lakshmanan G, built with Framer Motion, Tailwind CSS v4, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build` and preview it with `npm run preview`.

## Production visitor statistics

The Vercel function at `/api/visits` uses the connected Vercel Redis/Upstash REST
storage. Configure these Vercel Production environment variables:

- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (or the equivalent `KV_REST_API_*` names)
- `VISITOR_OWNER_TOKEN` — a long random secret used only by the portfolio owner
- `VISITOR_OWNER_COOKIE_SECRET` — a separate random secret for signing the owner cookie
- `VISITOR_RATE_LIMIT_SECRET` — a random secret for hashing rate-limit keys

To exclude your own browser, open the production URL once with
`?owner_token=YOUR_SECRET`. The server replaces that token with an HttpOnly,
signed cookie; subsequent visits from that browser are excluded. Repeat on each
personal browser or device. Never put the token in frontend source code.

Local development and Vercel preview deployments return no visitor data.
Anonymous visitors receive a persistent HttpOnly browser identifier. Page-view
events include an idempotency key, so React StrictMode and request retries do
not double-count them.

## Content

Resume-backed profile, projects, experience, skills, education, and certifications live in `src/data/portfolio.ts`. The resume PDF is available at `public/Lakshmanan_G_Resume_OnePage.pdf`.

GitHub, LinkedIn, live demo, and certification verification URLs are intentionally left unavailable because they were not supplied. The UI marks those states rather than fabricating links.
