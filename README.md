# ShortsAI Hub

A modern, mobile-friendly site that helps creators automate YouTube Shorts using AI workflows.

Built with React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + shadcn/ui components.

## Local development

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Production build

```bash
npm run build
npm run preview
```

The production build is emitted to `dist/`.

## Deploy to Vercel

### Option A — One-click via the Vercel dashboard

1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Vercel auto-detects Vite. Defaults work as-is:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**.

### Option B — From the CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. The `vercel.json` in this repo already configures SPA routing so deep links like `/workflows` and `/tools` work after refresh.

## Project structure

```
src/
  components/
    Footer.tsx
    Navbar.tsx
    ui/             # shadcn/ui components
  hooks/
  lib/
    data.ts         # workflow + tool definitions
    utils.ts
  pages/
    Home.tsx
    Workflows.tsx
    Tools.tsx
    not-found.tsx
  App.tsx
  index.css
  main.tsx
index.html
vite.config.ts
vercel.json
```

## Notes

- No backend, no auth, no database — pure static React app.
- Uses `wouter` for client-side routing.
- All workflow/tool data lives in `src/lib/data.ts` — edit that file to add or change content.
