// Réglages de référencement. Ce fichier n'est lu que par scripts/prerender.mjs
// pendant `bun run build` ; il n'est jamais envoyé au navigateur.

// Adresse publique du site, en https, sans « / » final.
//   à la racine d'un domaine :  'https://www.exemple.fr'
//   dans un sous-dossier :      'https://exemple.fr/site'
//
// Deux façons de la renseigner :
//   - modifier l'adresse ci-dessous ;
//   - ou la passer au moment du build :  SITE_URL=https://www.exemple.fr bun run build
//
// Tant qu'elle est vide, le build fonctionne mais n'écrit rien qui contienne
// un nom de domaine : pas de lien canonique, pas de hreflang, pas d'image de
// partage, pas de sitemap.xml, pas de 404.html.
export const SITE_URL = process.env.SITE_URL ?? 'https://hacquet.com'

// Indexation par les moteurs de recherche.
//   false : toutes les pages portent <meta name="robots" content="noindex">,
//           et ni sitemap.xml ni la liste des pages de llms.txt ne les citent ;
//   true  : indexation normale.
// À repasser sur false tant qu'un texte de src/content.js est marqué
// « À CONFIRMER ». Peut aussi se passer au build :  ALLOW_INDEXING=false bun run build
export const ALLOW_INDEXING = (process.env.ALLOW_INDEXING ?? 'true') === 'true'

// Robots d'entraînement de modèles d'IA (GPTBot, ClaudeBot, Google-Extended,
// CCBot, Applebot-Extended) :
//   'allow'    : autorisés (réglage actuel)
//   'disallow' : refusés
// Les robots de recherche et de réponse (Googlebot, Bingbot, OAI-SearchBot,
// ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot…) restent
// autorisés dans les deux cas.
export const AI_TRAINING = process.env.AI_TRAINING ?? 'allow'
