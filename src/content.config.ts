import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Media entries: native embeds (YouTube/Twitch) or images stored in the repo.
// Never link to CDN-hosted assets from chat platforms.
const mediaSchema = z.object({
  type: z.enum(["youtube", "twitch", "image"]),
  url: z.string().min(1),
  caption: z.string().optional(),
});

const strategies = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/strategies" }),
  schema: z.object({
    title: z.string().min(1),
    desc: z.string().min(1),
    civ: z.string().min(1),
    map: z.string().min(1),
    tags: z.array(z.string()).default([]),
    media: z.array(mediaSchema).default([]),
    // Only one direction is authored. `counteredBy` is computed at build time.
    counters: z.array(z.string()).default([]),
  }),
});

const buildOrders = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/build-orders" }),
  schema: z.object({
    title: z.string().min(1),
    desc: z.string().min(1),
    civ: z.string().min(1),
    map: z.string().min(1),
    difficulty: z.enum(["easy", "medium", "hard"]),
    media: z.array(mediaSchema).default([]),
    steps: z.array(
      z.object({
        pop: z.string().min(1),
        time: z.string().min(1),
        task: z.string().min(1),
        resource: z.string().min(1),
        builder: z.boolean(),
      }),
    ),
  }),
});

const civs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/civs" }),
  schema: z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    tags: z.array(z.string()).default([]),
  }),
});

const maps = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/maps" }),
  schema: z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    mapType: z.enum(["open", "closed", "hybrid", "water", "nomad"]),
  }),
});

// Team agenda: events shown on the homepage. Dates are ISO (YYYY-MM-DD).
const events = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/events" }),
  schema: z.object({
    title: z.string().min(1),
    // Start date, ISO format (YYYY-MM-DD).
    start: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    // End date for multi-day events. Defaults to the start date.
    end: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    // Optional start time, e.g. "20:30".
    time: z.string().optional(),
    desc: z.string().optional(),
    link: z.string().optional(),
  }),
});

// HeN team members. One markdown file per member, shown on the team page.
const members = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/members" }),
  schema: z.object({
    name: z.string().min(1),
    emoji: z.string().optional(),
    // Join date, human readable (e.g. "23 août 2022").
    joinDate: z.string().optional(),
    // AoE2 player profile (AoE2 Insights or aoe2.gg).
    insight: z.string().url(),
    // Alternate accounts (smurfs): also watched by the matches widget.
    alts: z.array(z.string().url()).default([]),
    twitch: z.string().url().optional(),
    // Display order on the team page.
    order: z.number().int().default(999),
  }),
});

export const collections = { strategies, "build-orders": buildOrders, civs, maps, events, members };
