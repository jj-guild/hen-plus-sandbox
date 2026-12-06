# DESIGN.md — HeN+

## Le site

HeN+ est un hub de contenu AoE2 : stratégies, build orders, civs et maps.
Site **statique** : pas de base de données, pas de CMS, pas de service.
Le contenu est de la donnée en fichiers Markdown ; le site est généré à
chaque push sur main et publié sous un sous-chemin (`BASE_PATH`, `/hen+`
en cible).

Le projet est autonome et isolé : tout ce qui concerne HeN+ vit dans ce
dépôt. Aucune dépendance à un autre projet ou service.

## Modèle de contenu

Quatre collections, un schéma + un template par collection. Ajouter un type
de contenu = un schéma + un template, aucune migration.

### strategies

Fichier : `src/content/strategies/<id>.md`.

Champs front matter : `title`, `desc`, `civ` (id d'une civ), `map` (id d'une
map), `tags` (liste libre), `media` (liste d'embeds YouTube/Twitch natifs ou
d'images présentes dans le repo), `counters` (liste d'ids de stratégies).

Le corps Markdown est le contenu de la fiche.

**Relations counters** : une seule direction est saisie (`counters` = ce que
cette strat bat). La direction inverse (`counteredBy`) est calculée au build
depuis les arêtes `counters` de toutes les autres entrées. Les deux fiches
affichent la navigation croisée automatiquement.

### build-orders

Fichier : `src/content/build-orders/<id>.md`.

Champs : `title`, `desc`, `civ`, `map`, `difficulty` (`easy`/`medium`/`hard`),
`media`, `steps` — liste ordonnée avec `pop`, `time`, `task`, `resource`,
`builder` (booléen : un bâtiment est posé à cette étape). La timeline est
rendue en tableau.

### civs

Fichier : `src/content/civs/<id>.md` (l'id doit être le nom de fichier).

Champs : `id`, `name`, `tags` (archer, cav, monk, eco...).

### maps

Fichier : `src/content/maps/<id>.md` (l'id doit être le nom de fichier).

Champs : `id`, `name`, `mapType` (`open`, `closed`, `hybrid`, `water`,
`nomad`).

## Règles du site

- **Validation** : le build échoue si un front matter ne respecte pas son
  schéma. C'est le garde-fou qualité ; le contenu invalide ne part jamais
  en ligne.
- **Navigation** : une page de listing par collection, avec filtres par tags
  (civ pour les stratégies, difficulté pour les BOs, tags pour les civs,
  mapType pour les maps).
- **Recherche** : page `/search/` à deux étages.
  1. La requête clé « j'ai telle civ, il fait telle strat, je fais quoi ? » :
     sélection civ + strat ennemie → réponse = les strats qui counter
     l'ennemie, celles jouables sur ta civ en premier.
  2. Recherche plein texte Pagefind, avec facettes `civ` et `mapType`.
- **Médias** : embeds YouTube/Twitch natifs uniquement, images stockées dans
  le repo (`public/images/`). Jamais de vidéo hébergée, jamais de lien CDN
  d'une plateforme de chat.
- **Thème** : `src/styles/theme.css` est l'unique source des tokens (couleurs,
  rayons, fonts). Les templates consomment des `var(--token)` ; aucun style
  dans les composants.
- **Contenu** : franglais AoE2 assumé. Chaque entrée est un fichier Markdown
  valide, portable tel quel vers la stack cible.

## Bascule vers la cible

Le contenu et les templates ne changent pas. Trois réglages seulement :

1. `BASE_PATH=/hen+` (valeur par défaut) pour servir sous `/hen+`.
2. La CI cible appelle `scripts/build.sh` — toute la logique de build est
   dans ce script.
3. L'artefact `dist/` (index Pagefind inclus) est servi tel quel par
   n'importe quel serveur de fichiers statiques.

## Gouvernance du repo

- Code, commentaires, commits : 100 % anglais. Contenu : franglais AoE2.
  Ce fichier est en français.
- Aucun secret commité.
- Les agents (humain ou IA) travaillent via `AGENTS.md` puis la skill
  pertinente dans `skills/`.
