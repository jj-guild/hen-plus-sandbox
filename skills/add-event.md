# Skill: add an agenda event

The homepage agenda reads the `events` collection
(`src/content/events/<id>.md`). One markdown file = one event.

\`\`\`yaml
---
title: "Tournoi interne HeN"          # required
start: "2027-01-15"                   # required, ISO date (YYYY-MM-DD)
end: "2027-01-17"                     # optional, multi-day events
time: "20:30"                         # optional, start time
desc: "Petit tournoi sur Arabia"      # optional
link: "https://..."                   # optional, more info
---
\`\`\`

Rules:

- Past events are hidden automatically on each visit (client-side), no
  cleanup needed, but prune them once in a while.
- The body of the file is not rendered: everything lives in the front matter.
- Build fails on invalid dates: the schema validates `YYYY-MM-DD`.
