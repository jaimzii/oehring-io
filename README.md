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

## Deploy

Vercel reads `vercel.json` for security headers. Preview deploys only until James approves DNS.
Never touch MX, SPF, or DMARC records on oehring.io.
