# AGENTS.md — HeN+ repo guide for coding agents

HeN+ is a static AoE2 content site (strategies, build orders, civs, maps).
This repo is fully autonomous: everything HeN+ needs lives here. It has no
relation to any other project. Do not import, reference, or reuse anything
from outside this repository.

If you are a fresh agent serving a user request: read this file, then read the
matching skill in `skills/`. Skills are self-contained; you should not need
anything else. The full onboarding brief for a brand-new agent (including repo
access setup) is `AGENT_KICKOFF.md` (French, on purpose).

## Stack

- **Astro** (static output, no SSR, no database). Node 22.
- **Pagefind** for client-side faceted search (index generated at build).
- **GitHub Actions** for CI/deploy. GitHub appears **only** in
  `.github/workflows/`. Never mention it in site pages, templates, scripts,
  or content.
- Published site runs under a sub path (`BASE_PATH`), today the Pages path,
  later `/hen+` on the guild VPS.

## Repository structure

```
scripts/build.sh              # single build entry point (called by CI)
astro.config.mjs              # base path from BASE_PATH env (default /hen+)
src/content.config.ts         # zod schemas for the 4 collections
src/content/strategies/       # one markdown file per strategy
src/content/build-orders/     # one markdown file per build order
src/content/civs/              # one markdown file per civ
src/content/maps/              # one markdown file per map
src/layouts/Base.astro         # base layout (imports theme.css)
src/components/                # MediaBlock (embeds), FilterBar (tag filters),
                               # SortBar (listing sort), BoBadge (BO illustration)
src/pages/                     # index, listings, detail pages, search
src/styles/theme.css           # ALL design tokens + base styles
src/utils/counters.ts          # computes `counteredBy` at build time
src/utils/boImage.ts           # BO illustration + generic/specific detection
                               # (isCivSpecific: does the title name a civ?)
skills/                        # one file per recurring agent task
public/images/civs/            # official AoE2 civ crests, one <civ-id>.png per civ
public/images/units/           # official AoE2 unit icons (man-at-arms, scout, ...)
```

## Build and verify

```bash
BASE_PATH=/hen-plus-sandbox ./scripts/build.sh   # install + build + pagefind index
npm run dev                                     # local dev server
```

The build **fails** if any front matter does not match its collection schema.
That is the guardrail: if your content is wrong, `astro build` says so.

## Collection schemas

Schemas live in `src/content.config.ts`. File names become entry ids (used in
`counters` and URLs). Civ and map references are ids from the `civs` and `maps`
collections.

### strategies (`src/content/strategies/<id>.md`)

```yaml
---
title: "Scout Rush"                  # required, string
desc: "Early scout aggression."      # required, string
civ: "huns"                          # required, civ id
map: "arabia"                        # required, map id
tags: ["early-aggression", "scouts"] # optional, string list
media:                               # optional, list; types: youtube|twitch|image
  - type: "youtube"
    url: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    caption: "Demo"                  # optional
  - type: "image"
    url: "/images/my-image.svg"      # file must exist in public/images/
counters: ["fast-castle-knights"]    # optional, list of strategy ids
---
```

Markdown body (after the second `---`) is the strategy content. It renders on
the page below the front matter data.

Key rule: **only `counters` is authored.** `counteredBy` is computed at build
by `src/utils/counters.ts` from the `counters` edges of all other entries. Both
directions are displayed on every strategy page automatically.

Media rules: native YouTube/Twitch embeds only (never Discord CDN links, never
self-hosted video). Images must be committed in `public/images/`.

### build-orders (`src/content/build-orders/<id>.md`)

```yaml
---
title: "FC Knights — Franks"
desc: "Fast Castle vers 16:30 puis double stable knights."
civ: "franks"
map: "arabia"
difficulty: "easy"                    # easy | medium | hard
media: []
steps:                               # required, ordered timeline
  - pop: "6"                         # required, string
    time: "0:00"                     # required, string
    task: "6 vills sur sheep"        # required, string
    resource: "food"                 # required, string
    builder: true                    # required, bool (a building goes down)
---
```

### civs (`src/content/civs/<id>.md`)

```yaml
---
id: "franks"                         # must equal the file name
name: "Franks"
tags: ["cav", "eco"]                 # archer, cav, monk, eco, ...
---
```

### maps (`src/content/maps/<id>.md`)

```yaml
---
id: "arabia"                         # must equal the file name
name: "Arabia"
mapType: "open"                      # open | closed | hybrid | water | nomad
---
```

## Adding content

- One entry = one markdown file. Drop it in the right collection folder, run
  the build, fix any schema error, commit.
- Referenced ids (`civ`, `map`, `counters` entries) must exist, otherwise the
  detail page throws at build. The schema itself validates types and enums.
- Detailed how-tos: `skills/add-strategy.md`, `skills/add-build-order.md`.

## Build order listing UX

The build orders listing is generic-first: by default it shows only generic
builds (no civ named in the title, see `isCivSpecific()` in
`src/utils/boImage.ts`). The button « Rechercher un BO spécifique » switches
to civ-specific builds and reveals a civ filter. Difficulty labels display in
French (easy/medium/hard stay the stored enum values).

## Adding a new content type

One schema + one template. No migration, content is file data:

1. Add a collection + zod schema in `src/content.config.ts`.
2. Create `src/content/<collection>/` with a sample entry.
3. Add `src/pages/<collection>/index.astro` (listing) and `[id].astro` (detail).
4. Link the listing in `src/layouts/Base.astro` nav.

## Editing the theme

All design tokens (colors, radii, fonts, spacing) live in
`src/styles/theme.css` under `:root`. Templates only consume
`var(--token)`. See `skills/edit-theme.md` for what may change and what must
not.

## Commit conventions

- Commit messages in **English**, Conventional Commits style:
  `feat:`, `fix:`, `docs:`, `content:`, `chore:`, `style:`.
- Examples: `content: add tower rush strategy`, `feat: add counter finder to
  search page`, `style: warm up accent color token`.
- One logical change per commit. Content commits may bundle several entries of
  the same kind.
- Code, comments, commit messages: 100% English. Site UI and site content:
  100% French (AoE2 gamer vocabulary). `DESIGN.md` is French.

## Migration (to the guild forge / VPS)

Nothing in content or templates changes. Only three knobs:

1. **`BASE_PATH`**: set `BASE_PATH=/hen+` for the target deploy. Default is
   already `/hen+`; the current Pages workflow overrides it to the Pages sub
   path.
2. **CI call**: the target CI just calls `./scripts/build.sh` (with `npm ci`
   inside). No build logic exists outside that script.
3. **Publication URLs**: the artifact is `dist/` — serve it under `/hen+` from
   any static file server. Pagefind assets are inside `dist/pagefind/`, they
   travel with the site; the search page loads them relative to `BASE_PATH`.

## Never

- Never commit secrets, tokens, or `.env` files.
- Never host video files: embeds only.
- Never mention GitHub, the sandbox, or any other guild project in site code,
  templates, content, or scripts (workflow YAML is the only exception).
