# Danial Portfolio (Next.js) — Vercel-ready

You asked for a **full deployable project** (not a random `.jsx` file). This is it.

## Run locally
```bash
npm install
npm run dev
```
Open: http://localhost:3000

## Deploy to Vercel
1) Push this folder to GitHub
2) Import repo in Vercel
3) Deploy (Vercel auto-detects Next.js)

## IMPORTANT: Set your real site URL (SEO-critical)
Create a `.env.local` file:
```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```
Without this, your canonical, sitemap, and robots will point to `example.com` (that’s bad).

## Ranking in US/UK/Canada (reality)
Code alone won’t rank. If you want SEO that actually works, you must:
- Buy a clean domain + set it in `NEXT_PUBLIC_SITE_URL`
- Add real content pages targeting services + locations (US/UK/Canada)
- Add a blog or case studies (Google ranks content, not vibes)
- Optimize Core Web Vitals (avoid huge images, heavy scripts)
- Add backlinks (legit ones)

This project already includes:
- Proper metadata
- Canonical
- Sitemap endpoint
- Robots endpoint
