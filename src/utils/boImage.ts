// Resolve the illustration image for a build order: the crest of the
// civilization named in the title, or a themed unit icon for generic builds.
// Images are official AoE2 assets committed under public/images (see
// AGENTS.md media rules): /images/civs/<civ-id>.png and
// /images/units/<theme>.png.
//
// A build order is "civ specific" when its title names a civilization;
// otherwise it is "generic" (playable by many civs). The listing uses
// isCivSpecific() to show generic builds first.

interface BoLike {
  title: string;
  civ: string;
}

// Civ ids whose name appears in the BO title: show that civ's crest.
const CIV_TITLE_PATTERNS: Array<[string, RegExp]> = [
  ["georgians", /georgian|géorgien/i],
  ["teutons", /teuton/i],
  ["cumans", /cuman|couman/i],
  ["ethiopians", /ethiopian|éthiopien/i],
  ["koreans", /korean|coréen/i],
  ["chinese", /chinese|chinois/i],
  ["jurchens", /jurchen/i],
  ["khmer", /khmer|kmèr/i],
  ["armenians", /armenian|arménien/i],
  ["turks", /turk|turc/i],
  ["portuguese", /portuguese|portugais/i],
  ["britons", /briton/i],
  ["franks", /frank/i],
  ["huns", /\bhuns?\b/i],
  ["celts", /celt/i],
  ["sicilians", /sicilien/i],
  ["malians", /malien|malian/i],
  ["aztecs", /azt[eè]que/i],
  ["lithuanians", /lituanien|lithuanian/i],
  ["japanese", /japon|japanese/i],
  ["vikings", /viking/i],
  ["burmese", /birman|burmese/i],
  ["bulgarians", /bulgare|bulgarian/i],
  ["dravidians", /dravidien|dravidian/i],
  ["goths", /goth/i],
  ["romans", /romain|roman/i],
  ["malay", /malais|malay/i],
];

// Themed unit icons for generic builds, checked in order.
const THEME_PATTERNS: Array<[string, RegExp]> = [
  ["eagle", /eagle|aigle/i],
  ["man-at-arms", /man-at-arms|\bmaa\b|militia|drush|hommes? d[’']armes/i],
  ["tower", /tower|trush/i],
  ["fishing-ship", /fishing|dock|bateaux? de p[eê]che/i],
  ["scout", /scout|éclaireur/i],
  ["monk", /monk|relic|priest|moine|relique/i],
  ["gunpowder", /imperial|janissary|hand cannon|impérial/i],
  ["knight", /knight|chevalier/i],
  ["archer", /archer|skirm|tirailleur/i],
  ["boom", /boom|2 tc/i],
];

// True when the title names a civilization: the build order is specific to
// that civ. Generic otherwise.
export function isCivSpecific(title: string): boolean {
  return CIV_TITLE_PATTERNS.some(([, re]) => re.test(title));
}

export function boImage(bo: BoLike): string {
  for (const [id, re] of CIV_TITLE_PATTERNS) {
    if (re.test(bo.title)) return `/images/civs/${id}.png`;
  }
  for (const [id, re] of THEME_PATTERNS) {
    if (re.test(bo.title)) return `/images/units/${id}.png`;
  }
  // Generic build: fall back to the crest of the build order's civ.
  return `/images/civs/${bo.civ}.png`;
}
