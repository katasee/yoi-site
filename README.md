# YOi landing — https://getyoi.app

Static site (HTML + CSS + JS, no build step).

- `/` picks `/en/` or `/uk/` by browser language
- `/privacy/`, `/support/` — required by the App Store
- `uk/index.html`, `en/index.html` — self-contained landings (styles, script and drawn app screens inside).
  Same markup and script, only the text differs: change both together
- `style.css` — used by the root page
- `story/`, `reveal.js` — from the previous landing, no longer used

## Deploy

Cloudflare Worker `getyoi` (static assets, see `wrangler.jsonc`) is connected to this repo:
every push to `main` deploys to getyoi.app (Workers Builds, deploy command `npx wrangler deploy`).
Files listed in `.assetsignore` are not published.
