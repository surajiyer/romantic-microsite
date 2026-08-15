# Love You Blueberry 🌹

A tiny romantic single-page web app. Type a name — and if it's the right one, the form blooms away into an animated rose bouquet with **"love you blueberry"** written above it in cursive.

Built with **Vite + React + TypeScript + framer-motion**, linted with **ESLint** and guarded by a **husky** pre-commit hook. The codebase is TypeScript-only (`.ts`/`.tsx`). No backend, no data collection — everything runs in the browser.

---

## Prerequisites
- **Node.js 18+** and npm.

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Run locally with hot reload  →  http://localhost:5173
npm run dev
```

Then open the printed URL, type **Sneha** / **Prasad** into the two fields, and hit **Reveal**. 🌹

## Available scripts

| Command             | What it does                                             |
|---------------------|----------------------------------------------------------|
| `npm install`       | Install all dependencies                                 |
| `npm run dev`       | Start the local dev server with hot reload               |
| `npm run build`     | Type-check (`tsc -b`) then build into `dist/`            |
| `npm run preview`   | Serve the built `dist/` locally to sanity-check it       |
| `npm start`         | Alias for `preview`, exposed on your network (`--host`)  |
| `npm run typecheck` | Run the TypeScript type checker only                     |
| `npm run lint`      | Lint all `.ts`/`.tsx` files with ESLint                  |
| `npm run lint:fix`  | Lint and auto-fix                                        |

## Code quality & pre-commit hook
- **TypeScript-only:** source lives in `.ts`/`.tsx` files, type-checked in strict mode.
- **ESLint** (flat config in [eslint.config.ts](./eslint.config.ts)) with the
  TypeScript, React Hooks, and React Refresh rule sets.
- **husky + lint-staged:** on every `git commit`, staged `.ts`/`.tsx` files are
  auto-linted (`eslint --fix`) via [.husky/pre-commit](./.husky/pre-commit). A commit
  is blocked if lint errors remain. The hook installs automatically through the
  `prepare` script when you run `npm install`.

## Customize
The secret name is set at the top of [src/App.tsx](./src/App.tsx):

```ts
const SECRET_FIRST = 'sneha'
const SECRET_LAST = 'prasad'
```

The cursive message and colors live in [src/App.tsx](./src/App.tsx) and
[src/App.css](./src/App.css). The bouquet is inline SVG in
[src/RoseBouquet.tsx](./src/RoseBouquet.tsx).

---

## Publish it (free)

The app is a static site, so any modern static host works. Two easy, free options:

### Option A — Vercel (recommended)

**Easiest (web UI):**
1. Push this folder to a GitHub repo.
2. Go to <https://vercel.com>, sign in with GitHub, click **Add New → Project**.
3. Import the repo. Vercel auto-detects Vite (build: `npm run build`, output: `dist`).
4. Click **Deploy**. You get a live `https://<your-app>.vercel.app` URL.

**Or from the terminal:**
```bash
npm i -g vercel
vercel          # first run: log in + link the project (follow prompts)
vercel --prod   # deploy to production
```
A [vercel.json](./vercel.json) is already included.

### Option B — Netlify

**Web UI:** push to GitHub, then at <https://app.netlify.com> choose
**Add new site → Import an existing project**, pick the repo, and deploy
(config is in [netlify.toml](./netlify.toml)).

**Or from the terminal:**
```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

---

Made with love. 💕
