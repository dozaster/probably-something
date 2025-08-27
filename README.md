# Probably Something — v3 (Next.js + Tailwind)

This version uses **CommonJS configs** and **relative imports** to avoid path/ESM issues.

## Run locally
```bash
npm install
npm run dev
# visit http://localhost:3000
```

## Deploy (Vercel)
- Import the repo, keep defaults.
- Optional env vars:
  - `WEBHOOK_URL` — where to forward form submissions (Make/Zapier/Airtable webhook)
  - `CORS_ORIGINS` — comma-separated list (e.g., https://yourdomain.com)

## Edit content
- Hero words: `components/Hero.tsx`
- Capabilities: `components/Capabilities.tsx`
- Signals: `components/Signals.tsx`
- Ideal Client: `components/IdealClient.tsx`
- Work teasers: `components/SelectedWork.tsx`
