# ACE Content Studio

AI content writing app for ACE.com — sweeps-compliant email & marketing copy, powered by the Anthropic Claude API.

**Tabs:** Write (content generation + quality-check pass) · Competitor Library (paste-in analysis + autonomous web research) · Settings (API key + model override).

## Run locally

```bash
npm install
npm run dev
```

Open the printed localhost URL, go to **Settings**, paste your Anthropic API key.

## Deploy to Vercel

1. Push this folder to a GitHub repo:
   ```bash
   git init && git add . && git commit -m "ACE Content Studio"
   git remote add origin https://github.com/<you>/ace-content-studio.git
   git push -u origin main
   ```
2. In Vercel: **Add New Project → Import** the repo. Vercel auto-detects Vite — accept the defaults (build: `vite build`, output: `dist`). Deploy.
3. Each user pastes their own API key in **Settings** (stored in their browser's localStorage only).

## Updating for new Claude versions

Change one constant: `DEFAULT_MODEL` in `src/config.js`. Users can also override the model per-browser in Settings without a redeploy.

## Where everything lives

| What | File |
|---|---|
| Model string, API endpoint | `src/config.js` → `DEFAULT_MODEL` |
| Brand persona system prompt | `src/config.js` → `BRAND_PERSONA` |
| Content types + per-type prompt rules | `src/config.js` → `CONTENT_TYPES` (add an object to extend the dropdown) |
| Insight extraction / web research / quality check prompts | `src/config.js` |
| Default competitor list | `src/config.js` → `DEFAULT_COMPETITORS` |
| API call + error handling | `src/lib/api.js` |

## How generation works

1. **Draft pass** — brand persona + selected content type rules + your brief (+ competitor insights if the library toggle is on) → Claude.
2. **Quality-check pass** — a second Claude call evaluates the draft against the brief, structure rules, and sweeps compliance, then confirms it or returns an improved version. The UI shows the final result with a note on what changed.

## Competitor Library

- **Paste-in** (richest signal): paste competitor emails; Claude extracts hooks, subject-line patterns, CTA style, tone, and offer structure into a saved, editable library entry tagged `pasted-email`.
- **Web research**: uses Claude's `web_search` tool to pull current public marketing intel for your competitor list (default: McLuck, Chumba Casino, Stake.us, High 5 Casino), tagged `web-research`.
- Both feed the **"Learn from competitor library"** toggle on the Write tab.

## Security notes

- The API key is stored in `localStorage` and sent only in direct browser → `api.anthropic.com` calls (using Anthropic's `anthropic-dangerous-direct-browser-access` header). Anyone with access to the browser profile can read it — treat it like a personal key with a spend limit set in the Anthropic Console.
- For a hardened multi-user setup later, move the calls into a Vercel serverless function and keep the key in a Vercel environment variable.
