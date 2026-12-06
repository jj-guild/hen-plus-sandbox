# Skill: add a strategy

Goal: add one valid strategy to HeN+, with counters relations and media, from
commit to published site. You need no other context than this file.

## Where

Create `src/content/strategies/<kebab-id>.md`. The file name (without `.md`) is
the strategy id: use it in `counters` lists and URLs.

## Schema (exact)

Front matter must match this schema or the build fails:

```yaml
---
title: string (required)
desc: string (required)
civ: string (required)          # existing civ id from src/content/civs/
map: string (required)          # existing map id from src/content/maps/
tags: list of strings (optional, default [])
media: list (optional, default []) of:
  - type: youtube | twitch | image
    url: string
    caption: string (optional)
counters: list of strategy ids (optional, default [])
---
```

Body: free markdown, rendered under the data block on the page.

## Complete example file

`src/content/strategies/scout-rush.md`:

```markdown
---
title: "Scout Rush"
desc: "Early scout aggression pour punir les greedy builds."
civ: "huns"
map: "arabia"
tags: ["early-aggression", "scouts", "feudal"]
media:
  - type: "youtube"
    url: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    caption: "Demo scout rush Arabia"
counters:
  - "fast-castle-knights"
---

## Game plan

19-20 pop Feudal, 4-5 scouts, harcèle et prend le map control.
```

## Counters relations

- Author **only** `counters`: the list of strategy ids this strategy beats.
- `counteredBy` is computed at build (`src/utils/counters.ts`); never write it.
- Both directions display automatically on both strategy pages.
- Keep relations realistic: `counteredBy` of the target updates on next build.

## Media rules

- YouTube/Twitch: paste the watch/clip URL; the template converts it to a
  native embed.
- Images: commit the file under `public/images/` and reference it as
  `/images/<file>` (the base path is added automatically).
- Never link Discord CDN files, never add self-hosted video.

## Steps

1. Create the file with valid front matter. Reuse existing ids for `civ` and
   `map` (list them: `ls src/content/civs src/content/maps`).
2. Check the ids in `counters` exist (`ls src/content/strategies`).
3. Build: `BASE_PATH=/hen-plus-sandbox ./scripts/build.sh` (or just
   `npm run build`). Fix any schema error reported.
4. Commit: `git add src/content/strategies/<id>.md && git commit -m "content: add <id> strategy"`.
5. Push to main. CI builds and publishes.

## Verify after publication

See `skills/verify-site.md`.
