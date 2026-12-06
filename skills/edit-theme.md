# Skill: edit the theme

Goal: change the look of HeN+ by touching `src/styles/theme.css` only.

## Rule

All design tokens live in `src/styles/theme.css` under `:root`. Templates
never hardcode colors, radii, or fonts; they consume `var(--token)`. So a
theme change = edit tokens, rebuild, done. Do **not** add styles to `.astro`
files and do not create a second CSS file.

## Available tokens

| Token | Role |
|---|---|
| `--color-bg` | page background |
| `--color-surface` | card background |
| `--color-surface-raised` | raised elements (tables, buttons) |
| `--color-border` | borders |
| `--color-text` / `--color-text-muted` | text and secondary text |
| `--color-accent` / `--color-accent-soft` | accent (links, tags, buttons) |
| `--color-danger` / `--color-success` | semantic accents |
| `--radius-sm` / `--radius-md` / `--radius-lg` / `--radius-pill` | corner radii |
| `--font-body` / `--font-heading` / `--font-mono` | font stacks |
| `--space-xs` / `--space-sm` / `--space-md` / `--space-lg` / `--space-xl` | spacing scale |
| `--content-max` | page content width |

The rest of the file is a thin base layer (body, cards, tags, tables, filter
buttons, pagefind UI vars). It may be adjusted, but keep it token-driven.

## What you must not touch

- Template files (`.astro`): they consume tokens, they don't define them.
- `--pagefind-ui-*` variables must keep pointing at theme tokens so the search
  UI follows the theme.
- No web fonts download, no icon fonts: keep the stacks system-based.

## Steps

1. Edit `src/styles/theme.css`.
2. Build: `BASE_PATH=/hen-plus-sandbox ./scripts/build.sh` (or `npm run dev`
   for a live preview).
3. Visual check across a listing page, a detail page, and `/search/`.
4. Commit: `git commit -m "style: <what changed>"`. Push to main.

## Verify after publication

See `skills/verify-site.md`.
