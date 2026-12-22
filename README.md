# oehring.io

Static portfolio site. Astro, Markdown content, plain CSS, zero client JavaScript.

## Run locally

```
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
npm run scan       # checks the build: no sourcemaps, scripts, secrets, em dashes; headers configured
```

## Edit copy

| Page | File |
|---|---|
| Home | `src/pages/index.astro` |
| Now | `src/pages/now.astro` (update the dates when focus changes) |
| README | `src/content/readme.md` (Markdown) |
| About | `src/pages/about.astro` |
| Name, email, links, tagline | `src/data/site.ts` |

Text sits between the tags; change the words, leave the tags. Voice: plain, specific, no em dashes,
every claim has a receipt. Do not add numbers or dates that are not already approved.

## Add an essay

1. Create `src/content/writing/my-title.md` (the filename becomes the URL: `/writing/my-title`).
2. Start it with:

```
---
title: "Title"
description: "One sentence for search and link previews."
date: 2026-12-30
draft: true
---

Body in Markdown.
```

3. `draft: true` keeps it off the site. Remove the line, or set `false`, only after James approves.

## Add a public repo to the Builds section

Add it to the `proof` array in `src/data/site.ts`. Only repos that are public today. The section is hidden while the array is empty.

## Analytics (override of the brief's "no analytics in v1")

James ruled PostHog on Dec 21, 2026, overriding the handoff brief's "Analytics: none in v1". Scope is pageviews and routes only.

- Code: `src/scripts/analytics.ts`, loaded from `src/layouts/Base.astro`. `posthog-js` is bundled into a same-origin script, so there is no inline script and no third-party script tag.
- Config: US cloud (`us.i.posthog.com`), `persistence: 'memory'` (no cookies, no localStorage), `autocapture: false`, session recording off, surveys off, feature flags off, `respect_dnt: true`. No reverse proxy.
- Consequence of memory persistence: every page load is a new visitor, so unique visitor counts are inflated and returning visitors cannot be identified. Routes and pageview counts are reliable.
- Off on the preview deploy (`PUBLIC_PREVIEW=1`). PostHog also drops headless and bot user agents by itself.
- The project API key in the file is a public write-only key, not a secret.
- Any future CSP must allow `script-src 'self'` and `connect-src https://us.i.posthog.com`. The CSP in `vercel.json` (Vercel preview only) currently blocks both, so analytics will not run there.

## Deploy

Vercel reads `vercel.json` for security headers. Preview deploys only until James approves DNS.
Never touch MX, SPF, or DMARC records on oehring.io.
