# GraphAlgo Official Website

Official website, interactive graph workbench, and technical documentation portal for **GraphAlgo** (`graphalgo`), an independently implemented Python graph theory library.

- **Target GitHub Pages URL:** `https://dharti-raval.github.io/GraphAlgo-website/`
- **Separate Project:** Lives outside the private GraphAlgo Python package repository (`c:\Users\hp\Downloads\GraphAlgo`).

## Tech Stack

- **Framework:** Next.js 15 (App Router, static export `output: "export"`) + React 19 + TypeScript
- **Styling:** Tailwind CSS 3 + CSS custom properties (dark navy/black canvas with blue, purple & cyan accents; optional light theme)
- **Icons:** `lucide-react`
- **Math Rendering:** KaTeX (`katex.renderToString`, deterministic static/SSR rendering)
- **Interactive Graphs & Algorithm Demos:** Pure SVG + React state + live TypeScript engines (`lib/graph-math.ts`, `lib/algorithm-demos.ts`) — explicitly labeled as browser-side simulations mirroring GraphAlgo's documented conventions
- **Syntax Highlighting:** Zero-dependency deterministic lexer (`components/ui/CodeBlock.tsx`)
- **Search:** Client-side `Ctrl/Cmd + K` search palette across docs, API reference, algorithms, matrices, examples, features, and roadmap
- **Tests:** Node built-in test runner (`node --import tsx --test`)

## Local Development & Verification

```bash
cd GraphAlgo-website
npm install
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # next lint
npm test            # node --import tsx --test tests/*.test.ts
npm run build       # generates static site in out/
```

## GitHub Pages Build & Deployment

This project is fully configured for **GitHub Pages** static hosting:

- `next.config.ts` enables `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`, and configurable `NEXT_PUBLIC_BASE_PATH`.
- `public/.nojekyll` prevents Jekyll from ignoring `_next/` assets.
- `app/sitemap.ts` and `app/robots.ts` declare `export const dynamic = "force-static"`.
- `/examples` and `/contact` read query strings client-side via `useSearchParams()` inside `<Suspense>`.
- `.github/workflows/deploy-pages.yml` builds with `NEXT_PUBLIC_BASE_PATH=/GraphAlgo-website` and `NEXT_PUBLIC_SITE_URL=https://dharti-raval.github.io/GraphAlgo-website` and publishes `out/` via GitHub Actions Pages deployment.

To test the exact GitHub Pages subpath build locally:

**PowerShell (Windows):**
```powershell
$env:NEXT_PUBLIC_BASE_PATH="/GraphAlgo-website"
$env:NEXT_PUBLIC_SITE_URL="https://dharti-raval.github.io/GraphAlgo-website"
npm run build
```

**macOS / Linux:**
```bash
NEXT_PUBLIC_BASE_PATH=/GraphAlgo-website NEXT_PUBLIC_SITE_URL=https://dharti-raval.github.io/GraphAlgo-website npm run build
```

To enable deployment in GitHub (only when you are ready to publish):
1. Open the website repository's **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Push to `main` or manually run **Actions → Deploy GitHub Pages**.

## Environment Variables

See `.env.example`:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (e.g. `https://dharti-raval.github.io/GraphAlgo-website`, no trailing slash). |
| `NEXT_PUBLIC_BASE_PATH` | Subpath prefix when hosted under a repository subpath (e.g. `/GraphAlgo-website`). Leave empty for local dev. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional maintainer email enabling `mailto:` drafts on `/contact`. |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional LinkedIn URL shown on `/contact`. |

## Privacy & Content Updates

- The GraphAlgo Python repository is currently **private** (`config/project.ts` keeps `repositoryVisibility: "private"` and `githubUrl: null`). Clicking **GitHub (Private)** opens an informational dialog rather than linking to a nonexistent/private URL.
- Edit centralized data in `config/{site,project,contacts}.ts` and `content/{docs,algorithms,matrices,examples,features,roadmap}.ts`.
