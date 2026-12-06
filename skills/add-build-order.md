# Skill: add a build order

Goal: add one valid build order (BO) to HeN+, with its step timeline.

## Where

Create `src/content/build-orders/<kebab-id>.md`. File name = entry id.

## Schema (exact)

```yaml
---
title: string (required)
desc: string (required)
civ: string (required)          # existing civ id
map: string (required)          # existing map id
difficulty: easy | medium | hard (required)
media: list (optional, default []) — same media schema as strategies
steps: list (required, ordered) of:
  - pop: string (required)      # e.g. "6"
    time: string (required)     # e.g. "0:00"
    task: string (required)     # e.g. "6 vills sur sheep"
    resource: string (required) # e.g. "food"
    builder: boolean (required) # true when a building goes down this step
---

Free markdown body: notes, variations, follow-ups.
```

Every field of every step is required — the build fails otherwise. The `builder`
flag marks steps where a villager drops a building; the template renders it as
"yes/no" in the timeline table.

## Example (excerpt of `src/content/build-orders/fc-knights-franks.md` — the real file has 11 steps)

```markdown
---
title: "FC Knights — Franks"
desc: "Fast Castle vers 16:30 puis double stable knights."
civ: "franks"
map: "arabia"
difficulty: "easy"
media: []
steps:
  - pop: "6"
    time: "0:00"
    task: "6 vills sur sheep (2 par sheep)"
    resource: "food"
    builder: true
  - pop: "7"
    time: "0:35"
    task: "1 vill sur wood, nouveau lumber camp"
    resource: "wood"
    builder: true
  - pop: "25"
    time: "7:30"
    task: "Loom puis click Feudal"
    resource: "food"
    builder: false
---

## Notes

Timeline indicative pour Arabia, à adapter selon le sheep spawn.
```

## Steps

1. Check `civ` and `map` ids exist (`ls src/content/civs src/content/maps`).
2. Create the file. Times are free-form strings; keep them plausible and
   ordered.
3. Build: `BASE_PATH=/hen-plus-sandbox ./scripts/build.sh`. Fix schema errors.
4. Commit: `git commit -m "content: add <id> build order"`.
5. Push to main; CI publishes.

## Verify after publication

See `skills/verify-site.md`.
