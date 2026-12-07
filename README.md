# Helix Website

Static documentation & onboarding website for **Helix** (`https://github.com/algoAkshay/helix`), built with Astro and Tailwind CSS for Cloudflare Pages.

## Stack & Requirements

- **Framework:** Astro (static output) + Tailwind CSS + self-hosted `@fontsource/*` fonts
- **Node:** `v20.11.1` (verified; if `OPENSSL_CONF` points to a missing file on Windows, clear it before running Node/npm)
- **Build command:** `npm run build`
- **Build output directory:** `dist`

## Local Development

```powershell
# PowerShell (if global OPENSSL_CONF points to a missing path)
$env:OPENSSL_CONF = ""
npm install
npm run build
npm run preview
```

## Single-File Site Configuration (`src/site.config.ts`)

All release and verification state flags live in `src/site.config.ts`:

| Flag | Default | Effect |
|---|---|---|
| `SITE_URL` | `"https://helix.example"` | Canonical URL, Open Graph URLs, and sitemap base URL (also update `astro.config.mjs` / `public/robots.txt` when setting production domain) |
| `GITHUB_URL` | `"https://github.com/algoAkshay/helix"` | Header, hero, install ZIP, and footer links |
| `DOCS_URL` | `null` | When `null`, all external `Docs` links stay hidden; set to string URL to surface them |
| `PYPI_PUBLISHED` | `false` | When `false`, Install leads with from-source commands and notes `pip install helix-dna` is not live yet |
| `NPM_PUBLISHED` | `false` | Controls npm publication status references |
| `CI_GREEN` | `false` | When `false`, says `Tested on Windows (Python 3.12)` and notes macOS/Linux commands are untested locally; flip to `true` after hosted CI passes |
| `AGENT_STATUS` | all `"config-generated"` | Per-agent badges (`"config-generated"` or `"tested-live"`) |
| `VERSIONS` | read from sibling repo or fallback `0.1.1`/`0.1.0` | Package versions shown across Install, Home, Header, and Footer |

## Cloudflare Deployment (Workers Static Assets & Pages)

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Cloudflare Workers (`npx wrangler deploy`):** Configured via `wrangler.jsonc` (`assets.directory = "./dist"`, `not_found_handling = "404-page"`, pure static assets—no SSR adapter required).
- **Headers & CSP:** Configured in `public/_headers` (`script-src 'self'`, `style-src 'self'`, immutable caching for `/_astro/*`).
- **Environment variables / secrets:** None required (`HELIX_TELEMETRY` / analytics / trackers are not present).
