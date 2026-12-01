# CLAUDE.md

Moule technique pour un site vitrine statique. Ces règles ne disent rien du contenu, de l'identité visuelle ni du domaine : chaque site les définit lui-même. Elles fixent la technique, le référencement, l'accessibilité et la façon de travailler.

## Avant de commencer

Demander au propriétaire ce qui est propre au site : nom, activité, public visé, langues, moyens de contact, adresse et horaires s'il y en a, style de référence, photos disponibles, nom de domaine, hébergement, mentions légales.

Quand une information manque ou que le propriétaire n'est pas disponible :

- ne jamais inventer un fait (nom, adresse, horaires, téléphone, histoire, chiffres, clients) ;
- afficher un texte d'attente explicite (« Adresse à compléter ») et le marquer `À CONFIRMER` en commentaire dans `src/content.js` ;
- ne mettre aucun texte d'attente dans les données structurées ni dans `llms.txt` : omettre le champ ;
- garder le site en `noindex` (option `ALLOW_INDEXING` de `seo.config.mjs`) tant qu'il reste un texte d'attente ;
- lister dans le compte rendu toutes les hypothèses prises.

## Outils

- **Bun** pour tout : gestionnaire de paquets, lanceur de commandes, runtime. Jamais `npm`, `npx`, `yarn` ni `node`. Vite s'appuie sur Node par défaut : les scripts l'appellent donc avec `bun --bun vite`.
- **Biome** pour le formatage et le lint. Aucun autre linter ni formateur.
- Vite et React en dernière version stable, JavaScript et JSX simples, sans TypeScript.
- Polices auto-hébergées (`@fontsource-variable`). Aucune ressource chargée depuis un domaine tiers : ni police, ni script, ni carte intégrée, ni image.
- Aucune dépendance ajoutée sans nécessité : pas de bibliothèque de composants, de routeur ni d'outil CSS quand quelques lignes suffisent.

Scripts attendus dans `package.json` :

```sh
bun run dev       # bun --bun vite
bun run lint      # biome check .
bun run format    # biome check --write .
bun run build     # build client, build SSR, puis prérendu statique dans dist/
bun run preview   # sert dist/ en local
bun run icons     # génère les PNG du favicon depuis le SVG
bun run og        # génère l'image de partage depuis sa source SVG
```

Avant chaque commit : `bun run format`, `bun run lint`, `bun run build`. Les trois doivent passer.

## Architecture

Le site est 100 % statique : aucun serveur, aucune base de données, aucun appel d'API à l'exécution.

- `src/content.js` : **tout** le texte, dans toutes les langues, et les données d'identité. Aucun texte visible en dur dans un composant. Seule exception : les symboles imposés par ces règles (flèches `↗` et `→`), qui vivent dans les composants de lien.
- `src/routes.js` : déclaration des pages et des sections, fonctions de chemin.
- `src/App.jsx` et `src/components/` : structure.
- `src/index.css` : tous les styles. Couleurs, espacements et dimensions en variables CSS sur `:root`. Les points de rupture des media queries ne peuvent pas être des variables : les limiter à deux ou trois et les lister en commentaire en tête du fichier.
- `src/entry-server.jsx` et `scripts/prerender.mjs` : rendu de chaque page en HTML au build.
- `seo.config.mjs` : adresse publique (`SITE_URL`), indexation (`ALLOW_INDEXING`) et robots d'IA (`AI_TRAINING`), lus uniquement au build.
- `public/` : fichiers copiés tels quels. Les sources graphiques non publiées vont dans un dossier à part.

Le build produit une page HTML complète par route et par langue, puis `hydrateRoot` prend le relais dans le navigateur. Tout le contenu doit être lisible sans JavaScript.

Les chemins générés sont relatifs (`base: './'` dans Vite, préfixe calculé selon la profondeur de la page), pour que le site fonctionne à la racine d'un domaine comme dans un sous-dossier.

Le build échoue, avec un message clair, si un caractère interdit apparaît dans le contenu ou si deux pages du sitemap ont le même `title`.

## Adresses et navigation

- La langue par défaut est à la racine, les autres en sous-dossier (`/en/`). Pas de sous-domaine par langue, pas de langue mémorisée dans le navigateur.
- Les chemins sont traduits dans chaque langue.
- Les liens du menu et du logo utilisent de vrais chemins, jamais de fragment `#`. Seule exception : le lien d'évitement `#main`.
- Chaque section de la page d'accueil a sa propre adresse. Ces pages sont des copies de l'accueil : même contenu, lien canonique et `hreflang` pointés vers l'accueil, absentes du sitemap. Leur `title` peut nommer la section.
- Entre les sections de l'accueil, la navigation se fait sans rechargement : `history.pushState`, défilement jusqu'à la section, puis déplacement du focus dessus. Le bouton retour du navigateur fonctionne.
- Le changement de langue et les pages autonomes (mentions légales) sont des liens ordinaires, avec rechargement.
- Au chargement direct d'une adresse de section, défiler jusqu'à la section sans déplacer le focus : le lien d'évitement reste le premier arrêt de tabulation.
- Le logo ramène à l'adresse de base, sans rien ajouter à l'URL.
- Une seule `404.html` est générée, dans la langue par défaut, avec un lien vers l'accueil de chaque langue.

## Référencement

- Un seul `h1` par page, hiérarchie de titres sans saut de niveau.
- `title` et `meta description` uniques pour chaque page du sitemap, dans chaque langue.
- Lien canonique, `hreflang` pour chaque langue avec `x-default`, attribut `lang` correct sur `html`.
- Open Graph et carte de partage sur chaque page. Une image de partage de 1200 x 630 pour le site, déclinée par langue seulement si elle contient du texte, avec son texte de remplacement.
- Données structurées JSON-LD générées depuis `content.js` : le site, la page, l'entité qui le publie et chacune de ses offres. Uniquement des faits confirmés.
- `sitemap.xml` et `robots.txt` générés au build à partir de `SITE_URL`.
- Favicon SVG, PNG de 96 px et icône Apple de 180 px, générés par `bun run icons`.

### Validation HTML

Chaque page générée doit passer le validateur du W3C (<https://validator.w3.org>, moteur Nu) avec **zéro message** : aucune erreur, aucun avertissement, aucune information. Un message de niveau « info » est traité comme une erreur et corrigé à la source.

- Valider toutes les pages de `dist/`, dans toutes les langues, y compris la 404, et pas seulement l'accueil.
- Valider en local avec l'image officielle, sans dépendre du service en ligne. Si le port 8888 est occupé, en prendre un autre :

  ```sh
  docker run --rm -p 8888:8888 ghcr.io/validator/validator:latest
  curl -s -H "Content-Type: text/html; charset=utf-8" \
    --data-binary @dist/index.html "http://localhost:8888/?out=gnu"
  ```

  Une sortie vide signifie que la page est propre. Contrôler une fois le validateur sur un HTML volontairement fautif.

- Pas de barre oblique finale sur les éléments vides (`<br>`, `<meta>`, `<link>`, `<img>`), y compris dans le HTML produit par React : le prérendu les retire.
- Pas d'attribut ni de rôle ARIA redondant avec la sémantique native de l'élément.
- Refaire la validation après tout changement du gabarit HTML, des balises d'en-tête ou du script de prérendu.

### Référencement pour les IA

- `llms.txt` généré depuis le même contenu que le site, en texte brut, un par langue.
- Robots de recherche et de réponse, toujours autorisés : Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot.
- Robots d'entraînement, réglés par `AI_TRAINING` (autorisés par défaut, à confirmer avec le propriétaire) : GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended.
- Une fois en ligne, vérifier que le CDN ou le pare-feu ne bloque pas ces robots de son côté, et que le `robots.txt` servi est bien celui du build.
- Les faits clés figurent en clair dans le HTML, pas seulement dans des éléments animés ou décoratifs.

## Accessibilité

Viser le RGAA 4.1. Ne jamais afficher ni revendiquer de conformité sans audit.

- Lien d'évitement vers `#main` en premier élément focalisable, visible au focus.
- Repères sémantiques : `header`, `nav`, `main`, `footer`. Chaque `nav` a un nom accessible.
- Après une navigation interne, déplacer le focus sur la section (`tabIndex={-1}`) et compenser l'en-tête fixe (`scroll-margin-top`).
- Focus toujours visible, ordre de tabulation logique, tout utilisable au clavier.
- Contrastes conformes pour le texte, les composants d'interface et les contours de focus.
- Les liens qui ouvrent une nouvelle fenêtre l'annoncent dans leur nom accessible.
- Les éléments purement décoratifs sont masqués aux technologies d'assistance. Un élément décoratif porteur de sens est exposé comme une image avec un texte de remplacement (`role="img"`).
- Les numéros et puces décoratifs passent par des compteurs CSS, pas par du texte.
- Les groupes de liens ou de boutons sont des listes (`ul` et `li`).
- Respecter `prefers-reduced-motion` : aucune animation indispensable à la compréhension.
- Le contenu reste visible si le JavaScript échoue : les états masqués avant animation dépendent d'une classe retirée après un délai de sécurité.
- La page reste utilisable à 200 % de zoom et à 320 px de large, sans défilement horizontal.

## Mode lecture des navigateurs

Le mode lecture de Firefox et Safari doit être **proposé** sur chaque page, et rendre un texte propre.

Firefox ne le propose que si la page contient assez de texte suivi. Son test (`isProbablyReaderable` de `@mozilla/readability`) ne compte que les `p`, `pre` et `article` d'au moins 140 caractères, et additionne la racine carrée de leur longueur au-delà de 140. Il faut atteindre 20.

- En pratique : au moins quatre paragraphes `p` de 250 caractères ou plus par page. Des cartes de quelques mots, des listes et des titres ne comptent pas.
- Un site fait uniquement de phrases courtes échoue. Si le contenu fourni est trop court, le signaler au propriétaire au lieu de livrer une page sans mode lecture.
- Le texte long est dans de vrais `p`, pas dans des `div` ou des `span`.
- Vérifier chaque page de `dist/` avec `isProbablyReaderable` (paquet `@mozilla/readability` avec `jsdom`, en dépendance de développement), puis lire le résultat de `new Readability(document).parse()`.
- Firefox ne propose jamais le mode lecture sur l'adresse racine `/` : tester dans le navigateur sur une adresse de section.
- Pas de mots collés : entre deux éléments en ligne adjacents, mettre une vraie espace, et un `<br className="reader-break">` masqué en CSS quand il faut un retour à la ligne. Le `br` seul colle les mots dans le nom accessible.
- Le contenu principal est dans `main`.

## Typographie du texte

- Dans tout texte visible et toute métadonnée, ne jamais utiliser : le tiret cadratin, le tiret demi-cadratin, les points de suspension en un seul caractère, le point médian, la flèche vers la gauche. Les remplacer par une virgule, deux-points, des parenthèses, trois points simples ou une nouvelle phrase.
- En français, une espace insécable (` `) précède `:`, `;`, `?` et `!`.
- Toute modification de texte se fait dans toutes les langues en même temps, y compris dans les métadonnées qui reprennent la même information.

## Liens

- Tous les liens externes passent par un composant unique : même style, flèche `↗` après le texte, ouverture dans une nouvelle fenêtre annoncée. Aucun lien externe ne doit avoir un aspect différent d'une page à l'autre.
- Tous les liens et boutons d'email portent une flèche `→`, sur toutes les pages.
- Les liens d'email ouvrent un message pré-rempli, objet et corps définis dans `content.js`.
- Pour une adresse postale, un lien externe vers un service de cartographie. Pas de carte intégrée.

## Images

- N'utiliser que les photos fournies par le propriétaire. Pas de photo de banque d'images ni d'image générée présentée comme réelle. Sans photo, s'en tenir au dessin et à la typographie.
- Formats modernes (AVIF ou WebP) avec `width` et `height` renseignés, pour éviter tout décalage de mise en page.
- `loading="lazy"` sous le premier écran, jamais sur l'image principale du premier écran.
- Texte de remplacement dans `content.js`, traduit. `alt=""` pour une image décorative.

## Mise en page

- Conception adaptative, du mobile à l'écran large, sans point de rupture qui casse la lecture.
- Sur ordinateur, le premier écran occupe la hauteur de la fenêtre : `min-height: calc(100svh - var(--header-h))`, sous une media query de largeur et de hauteur minimales. L'appel à l'action est visible sans défilement, et rien de la section suivante ne dépasse en bas. En dessous de cette hauteur minimale, le contenu reprend son flux normal.
- Une délimitation nette sépare le premier écran de la suite.
- Sur mobile, l'en-tête ne garde que l'essentiel (logo, choix de langue, action principale) et les éléments purement décoratifs sont masqués.
- Espacer les blocs et retirer des éléments plutôt que tout faire tenir.
- Un bloc annoncé comme centré l'est réellement, sur les deux axes. Le vérifier après chaque changement de structure.

## Mentions légales

- Une page de mentions légales par langue, obligatoire pour un site professionnel français : éditeur, directeur de la publication, hébergeur, propriété intellectuelle, données personnelles.
- Son contenu vient du propriétaire. Ne publier que les informations qu'il a validées, et rien de plus que ce que la loi exige pour son statut.
- Le paragraphe sur les données personnelles décrit ce que le site fait réellement (pas de cookie, pas de mesure d'audience, pas de formulaire, si c'est le cas). Tout engagement pris au nom du propriétaire doit être validé par lui.
- Indiquer l'hébergeur et le CDN réellement utilisés.

## Performance

- Objectif : 100 en performance, accessibilité, bonnes pratiques et référencement dans Lighthouse mobile. Le score de référencement se mesure avec l'indexation activée.
- Mesurer avant et après tout changement de performance (trois passes au moins) et donner les chiffres tels quels, y compris sans gain.
- Ne pas garder une optimisation dont le gain n'est pas mesuré.
- Les fichiers de `assets/` ont un nom qui change à chaque build : ils peuvent être mis en cache longtemps côté CDN.

## Déploiement

- Le dépôt source peut être répliqué par miroir vers GitHub, qui publie le site.
- Une action GitHub installe Bun, lance le lint et le build, puis publie `dist/` sur GitHub Pages. La source de GitHub Pages doit être réglée sur « GitHub Actions ».
- Le domaine personnalisé se déclare dans les paramètres GitHub Pages et dans `public/CNAME`. Pas de `CNAME` à la racine du dépôt.
- Les redirections (`www` vers le domaine nu, `http` vers `https`) et l'en-tête HSTS se règlent chez le CDN.
- Désactiver chez le CDN ce qui modifie le HTML ou injecte des scripts : masquage des emails, pages pièges pour robots, scripts de détection.

## Git

- Ne committer et ne pousser que sur demande.
- Messages de commit courts, en anglais, à l'impératif, qui décrivent uniquement ce que le commit contient.
- Aucune ligne d'attribution dans les messages de commit ni dans les descriptions de demande de fusion.
- Un commit par changement indépendant, pour pouvoir en annuler un seul.
- Pour défaire un commit déjà poussé, utiliser `git revert`. Pas de poussée forcée sans demande explicite.

## Vérification

- Vérifier dans un vrai navigateur ce qui se voit : mise en page, centrage, menu, bascule de langue, version mobile, mode lecture.
- Ne jamais arrêter ni relancer un serveur de développement lancé par le propriétaire.
- Rapporter les résultats tels qu'ils sont : ce qui a été vérifié, ce qui ne l'a pas été, ce qui échoue.
