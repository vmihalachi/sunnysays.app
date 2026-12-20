# AGENTS.md — sunnysays.app

The landing page of sunnysays (public). The app's private repository mounts this one as a submodule at
`landing/`, and most changes are made from there (its `AGENTS.md`, localization skill and `scripts/verify.sh`
cover this page). Commit and push here first, then commit the new submodule pointer in the app repository.

- `index.html` is a `{{key}}` template filled from `src/i18n/<code>.json`; add new strings to `en.json` and
  translate them through the app repository's localization skill.
- `app-data/` is a snapshot of Sunny's lines and their recordings, written by a build inside the app repository
  (`app-data.ts`); a standalone build (CI here) reads it. Never edit it by hand.
- No third-party scripts, fonts or requests: the CSP in the generated `_headers` has `connect-src 'none'`.
- Before pushing: `vp run check`, which is `vp check && vp test run && vp build && npx laching-landing check &&
  node scripts/site-check.mjs`. The Laching check fails on a dead link, one-way hreflang, a page missing in a language,
  or a legal page that never names a store or platform in `vite.config.ts` (`stores`, `platforms`). `deploy.yml`
  runs all five, then deploys `main` to Cloudflare.
- `scripts/site-check.mjs` (copy verbatim from `agent-setup`, never edit here) reads `dist/` and fails on a
  range-syntax media query, text that can render under 16px (14px inside a drawing) and the template look (eyebrow
  labels, a bar on one side of a card, decorative capitals or tracking, Inter first, blinking dots, an italic word
  in a heading). An exception goes in `site-check.json`, next to `package.json`, with a `why`.

## Vite+

`vp <name>` runs a built-in. `vp run <name>` runs the project script or task.
Use the full check above after changes. See `node_modules/vite-plus/docs` or `vp env doctor` for setup issues.
