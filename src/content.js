// Tout le texte du site, en français et en anglais.
// Modifier ce fichier suffit pour changer le contenu.
// Dans les textes français, « \u00a0 » est une espace insécable : elle empêche
// qu'un « : », « ; », « ? » ou « ! » se retrouve seul en début de ligne.

// Lieu d'implantation actuel. Source unique : tous les textes ci-dessous,
// les balises <meta>, les données structurées et llms.txt le lisent ici.
// En cas de déménagement, il suffit de modifier ce bloc.
const place = {
  locality: 'Lannion',
  department: "Côtes-d'Armor",
  region: { fr: 'Bretagne', en: 'Brittany' },
  country: 'FR',
  countryName: { fr: 'France', en: 'France' },
}

export const site = {
  firstName: 'Camille',
  lastName: 'HACQUET',
  name: 'Camille HACQUET',
  email: 'camille@hacquet.com',
  linkedin: 'https://www.linkedin.com/in/camille-hacquet/',
  hallOfFame: 'https://www.swile.co/security/hall-of-fame.txt',
  // Fiche officielle de l'entreprise (Annuaire des Entreprises, data.gouv.fr).
  companyRegistry: 'https://annuaire-entreprises.data.gouv.fr/entreprise/camille-hacquet-989814926',
  languages: { fr: 'Français', en: 'English' },
  location: place,
  // Zone d'intervention (ex. 'France'). Tant que la valeur est null,
  // rien n'est annoncé dans les données structurées.
  areaServed: null,
}

// Valeur affichée tant qu'une information légale n'a pas été renseignée.
export const TODO = null

export const content = {
  fr: {
    meta: {
      // Balise <title> : 65 caractères au plus. Description : 160 au plus.
      title: `Pentest à ${place.locality} | Camille HACQUET, pentester freelance`,
      description: `Pentest à ${place.locality} (${place.region.fr}) par Camille HACQUET, pentester freelance\u00a0: tests d'intrusion API, mobile et web, rétro-ingénierie, développement d'API NestJS.`,
      legalTitle: 'Camille HACQUET | Mentions légales',
      legalDescription:
        'Mentions légales du site de Camille HACQUET, pentester et développeur backend freelance\u00a0: éditeur, hébergement, propriété intellectuelle, données personnelles.',
      // Aperçu affiché lors d'un partage (LinkedIn, messageries…).
      ogTitle: 'Camille HACQUET | Pentester & développeur backend freelance',
      ogDescription:
        "Tests d'intrusion API, mobile et web, rétro-ingénierie, développement d'API Node.js / NestJS.",
      // Texte de remplacement : transcription exacte du texte de l'image.
      ogImageAlt: 'Camille HACQUET | Pentest API, mobile, web | Reverse engineering | Backend',
      notFoundTitle: 'Camille HACQUET | Page introuvable',
      // Données structurées (schema.org), invisibles sur la page.
      jobTitle: 'Pentester et développeur backend freelance',
      bio: `Camille HACQUET est pentester et développeur backend freelance, basé à ${place.locality} (${place.department}, ${place.region.fr}). Il réalise principalement des pentests (tests d'intrusion) d'API et d'applications mobiles, ainsi que d'applications web.`,
      // Lignes « Faits clés » de llms.txt (version française) : des phrases
      // explicites, lisibles hors contexte.
      keyFacts: [
        [
          'Activité principale',
          "tests d'intrusion, principalement d'API et d'applications mobiles, ainsi que d'applications web",
        ],
        [
          'Expérience en développement',
          "3 ans de développement d'API Node.js / NestJS en entreprise, scalables et à fort trafic en production",
        ],
        ['Bug bounty', 'chasseur de bugs actif, inscrit au Hall of Fame sécurité de Swile'],
        ['Secteurs', "tests d'intrusion menés dans de nombreux secteurs, dont les transports en commun"],
      ],
      award: 'Hall of Fame sécurité de Swile',
      knowsAbout: [
        "Tests d'intrusion",
        'Sécurité des API',
        'Sécurité des applications mobiles',
        'Sécurité des applications web',
        'Rétro-ingénierie',
        'Android',
        'Node.js',
        'NestJS',
        'Bug bounty',
      ],
      services: {
        pentest: "Tests d'intrusion d'API, d'applications mobiles et d'applications web.",
        reverse: "Rétro-ingénierie d'applications Android, web et natives.",
        dev: "Développement d'API backend en Node.js / NestJS.",
      },
    },
    nav: {
      pentest: 'Pentest',
      reverse: 'Rétro-ingénierie',
      dev: 'Développement',
      about: 'À propos',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Me contacter',
      langLabel: 'Langue',
      home: "Retour à l'accueil",
      label: 'Navigation principale',
      skip: 'Aller au contenu',
      // Textes lus par les lecteurs d'écran, invisibles à l'écran.
      homeLabel: 'Camille HACQUET, accueil',
      newWindow: '(nouvelle fenêtre)',
      sep: '\u00a0: ',
    },
    hero: {
      title: [
        'Faites tester vos API et vos applications mobiles',
        "avant que les attaquants ne s'en chargent.",
      ],
      lead: 'Pentester, développeur backend et bug hunter\u00a0: je trouve vos failles et vous donne de quoi les corriger.',
      primary: 'Décrire votre projet par email',
    },
    pentest: {
      eyebrow: "Tests d'intrusion API, mobile et web",
      title: "Trouver ce qu'un attaquant trouverait, et vous l'expliquer.",
      lead: 'Mon terrain de prédilection\u00a0: les API et les applications mobiles qui les consomment. Chaque mission se termine par un rapport dont vos développeurs peuvent rejouer chaque faille, puis la corriger.',
      cards: [
        {
          title: "Pentest d'API",
          text: "Authentification, contrôle d'accès, logique métier, exposition de données. Là où se cachent les failles qu'aucun scanner ne voit.",
        },
        {
          title: "Pentest d'applications mobiles",
          text: "Analyse statique et dynamique de l'application, de son stockage local, de ses échanges réseau et de la solidité de ses protections.",
        },
        {
          title: "Pentest d'applications web",
          text: 'Front, back et sessions\u00a0: injections, XSS, défauts de cloisonnement entre comptes, erreurs de configuration.',
        },
      ],
      // Les trois premières étapes reprennent les textes déjà validés de
      // l'ancienne section « Pourquoi travailler avec moi ».
      method: {
        title: "Déroulé d'une mission",
        steps: [
          {
            name: 'Cadrage',
            text: "Nous définissons ensemble le périmètre, la durée et le niveau d'information (boîte noire, grise ou blanche), selon votre contexte et vos contraintes. Je cadre la mission, je mène les tests et je rédige le rapport\u00a0: vos questions arrivent à celui qui a trouvé la faille.",
          },
          {
            name: 'Tests',
            text: "Je cherche ce qu'un attaquant chercherait\u00a0: authentification, contrôle d'accès, logique métier, échanges entre l'application et son serveur. Le bug bounty m'a appris à chercher sur des cibles réelles, déjà auditées, où les failles évidentes ont disparu.",
          },
          {
            name: 'Rapport',
            text: "Chaque vulnérabilité est décrite pour que vos développeurs puissent la rejouer, puis la corriger. Les recommandations tiennent compte de la réalité de votre code\u00a0: c'est le regard d'un développeur, pas une liste générique.",
          },
          // À CONFIRMER : contre-test inclus ? à quelles conditions ?
          {
            name: 'Contre-test',
            text: 'Une fois les corrections déployées, je vérifie que chaque faille signalée est bien fermée, et le rapport est mis à jour avec le résultat de ce contre-test.',
          },
        ],
      },
      // À CONFIRMER : plan du rapport proposé, à valider ou corriger.
      report: {
        title: 'Ce que vous recevez',
        items: [
          'Une synthèse lisible par la direction, avec le niveau de risque global',
          'Le périmètre, la méthode et les limites du test',
          'La liste des vulnérabilités, classées par gravité',
          'Pour chaque faille\u00a0: impact, étapes pour la rejouer, correction recommandée',
          'Le résultat du contre-test',
        ],
      },
    },
    reverse: {
      eyebrow: 'Rétro-ingénierie Android, web et applications natives',
      title: 'Comprendre ce que fait vraiment une application.',
      lead: "C'est ma passion, et souvent le point de départ de mes meilleures trouvailles\u00a0: démonter une application pour voir ce qu'elle embarque, ce qu'elle protège, et comment elle parle à son serveur. Vous savez ainsi ce qu'un attaquant peut en extraire et ce que valent réellement vos protections.",
      items: [
        {
          title: 'Rétro-ingénierie Android',
          text: "Décompilation, analyse du code et instrumentation à chaud pour observer et modifier le comportement réel de l'application.",
        },
        {
          title: 'Web',
          text: 'JavaScript minifié ou obfusqué, API privées et protocoles maison\u00a0: reconstituer ce que le navigateur exécute.',
        },
        {
          title: 'Applications natives',
          text: 'Analyse de binaires et de bibliothèques natives, là où se logent la cryptographie et les contrôles sensibles.',
        },
      ],
    },
    dev: {
      eyebrow: "Développement d'API Node.js / NestJS",
      title: "Des API conçues par quelqu'un qui passe son temps à en casser.",
      lead: 'Développeur backend spécialisé Node.js et NestJS, je conçois et développe des API avec la sécurité intégrée dès le départ, et non ajoutée après coup.',
      // Fiche technique : une clé, une valeur.
      spec: [
        { k: 'Stack', v: 'Node.js, NestJS' },
        { k: 'Expérience', v: "Trois ans d'API scalables, très sollicitées en production" },
        {
          k: 'Approche',
          v: "Sécurité dès la conception\u00a0: authentification, contrôle d'accès et validation des entrées pensés avec les réflexes d'un attaquant",
        },
      ],
    },
    about: {
      title: 'Camille HACQUET',
      // Premier paragraphe de la section, à la première personne comme le
      // reste du site. La version à la troisième personne (meta.bio) ne sert
      // qu'aux données structurées et à llms.txt, invisibles sur la page.
      intro: `Je suis Camille HACQUET, pentester et développeur backend freelance, basé à ${place.locality} (${place.department}, ${place.region.fr}). Je réalise principalement des pentests (tests d'intrusion) d'API et d'applications mobiles, ainsi que d'applications web.`,
      paragraphs: [
        "Trois ans de développement d'API Node.js / NestJS en entreprise, scalables et à fort trafic en production, m'ont appris comment elles sont construites\u00a0; le pentest et le bug bounty, comment elles cèdent.",
        "J'ai mené des tests d'intrusion dans de nombreux secteurs, notamment celui des transports en commun, et je participe régulièrement à des programmes de bug bounty.",
        "Ce qui m'anime le plus\u00a0: la rétro-ingénierie, sur Android, sur le web comme sur des applications natives.",
      ],
      // Registre des faits confirmés. `link` désigne un lien de `site`.
      register: [
        { k: 'Hall of Fame', v: 'Swile', link: 'hallOfFame', hint: ', Hall of Fame sécurité' },
        { k: 'Bug bounty', v: 'Participation régulière à des programmes' },
        { k: 'Secteurs', v: 'Nombreux, dont les transports en commun' },
      ],
      linkedin: 'Profil LinkedIn',
    },
    faq: {
      title: 'Questions fréquentes',
      // Seules les entrées sans `draft: true` sont affichées.
      items: [
        {
          q: "Quels types de tests d'intrusion réalisez-vous\u00a0?",
          a: "Principalement des tests d'intrusion d'API et d'applications mobiles, ainsi que d'applications web. La rétro-ingénierie (Android, web, applications natives) fait partie de ma démarche.",
        },
        {
          q: 'Faites-vous aussi du développement\u00a0?',
          a: 'Oui. Développeur backend spécialisé Node.js et NestJS, je conçois et développe des API avec la sécurité intégrée dès le départ, et non ajoutée après coup.',
        },
        // À CONFIRMER : les deux questions suivantes viennent de faqDrafts.
        {
          q: 'Quelle différence entre un pentest et un programme de bug bounty\u00a0?',
          a: "Un test d'intrusion est une mission cadrée\u00a0: un périmètre et un rapport définis à l'avance. Un programme de bug bounty reste ouvert dans le temps\u00a0: des chercheurs indépendants signalent les failles qu'ils trouvent. Les deux approches se complètent.",
        },
        {
          q: 'Que faut-il préparer avant un test\u00a0?',
          a: "Le périmètre à tester, un environnement et des comptes de test, ainsi qu'un interlocuteur technique joignable pendant la mission.",
        },
      ],
    },
    contact: {
      title: 'Un périmètre à tester, une API à construire\u00a0?',
      lead: 'Décrivez-moi votre contexte en quelques lignes\u00a0: je reviens vers vous pour en discuter.',
      // Liste affichée sous l'adresse : les lignes à remplir de `body`.
      // L'adresse figure ici en clair : lisible par les assistants et les
      // modes lecture, sans doubler le bouton.
      checklist: `Pour un premier message à ${site.email}, indiquez\u00a0:`,
      button: 'Me contacter par email',
      linkedin: 'Me contacter sur LinkedIn',
      subject: "Projet de pentest ou de développement d'API",
      // Corps pré-rempli de l'email : quelques questions pour cadrer la demande.
      body: [
        'Bonjour,',
        '',
        'Voici mon besoin en quelques lignes.',
        '',
        'Type de prestation (pentest API, mobile, web, rétro-ingénierie, développement)\u00a0:',
        'Périmètre (application, environnement, taille approximative)\u00a0:',
        'Échéance souhaitée\u00a0:',
        'Société et fonction\u00a0:',
      ],
    },
    footer: {
      tagline: `Pentest, rétro-ingénierie et développement backend. Basé à ${place.locality}, ${place.region.fr}.`,
      rights: 'Tous droits réservés.',
      privacy: "Site statique\u00a0: aucun cookie, aucune mesure d'audience.",
      legal: 'Mentions légales',
      linkedin: 'LinkedIn',
      sections: 'Sections du site',
    },
    notFound: {
      title: 'Page introuvable',
      text: "Cette page n'existe pas ou a été déplacée.",
      home: "Retour à l'accueil",
    },
    legal: {
      title: 'Mentions légales',
      todo: 'à compléter',
      sections: [
        {
          title: 'Éditeur du site',
          rows: [
            ['Nom', 'Camille HACQUET'],
            ['Statut', 'Entrepreneur individuel'],
            ['SIRET', '989 814 926 00014', site.companyRegistry, ", fiche sur l'Annuaire des Entreprises"],
            ['Assurance', 'Responsabilité civile professionnelle\u00a0: AXA France IARD, couverture France'],
            ['Email', site.email],
            ['Directeur de la publication', 'Camille HACQUET'],
          ],
        },
        {
          title: 'Hébergement',
          rows: [
            ['Hébergeur', 'GitHub Pages (GitHub, Inc.)'],
            ['Adresse', '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis'],
            ['Diffusion', 'Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis'],
          ],
        },
        {
          title: 'Propriété intellectuelle',
          text: "L'ensemble des contenus de ce site (textes, éléments graphiques, code) est la propriété de Camille HACQUET, sauf mention contraire. Toute reproduction sans autorisation préalable est interdite.",
        },
        {
          title: 'Données personnelles',
          text: "Ce site ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience\u00a0; l'hébergeur et le réseau de diffusion peuvent conserver des journaux techniques de connexion. Si vous me contactez par email, vos informations ne servent qu'à vous répondre.",
        },
      ],
    },
  },

  en: {
    meta: {
      title: `Pentest in ${place.locality}, ${place.countryName.en} | Camille HACQUET, freelance pentester`,
      description: `Pentest in ${place.locality}, ${place.region.en} by Camille HACQUET, freelance pentester: API, mobile and web penetration testing, reverse engineering, NestJS API development.`,
      legalTitle: 'Camille HACQUET | Legal notice',
      legalDescription:
        'Legal notice for the website of Camille HACQUET, freelance pentester and backend developer: publisher, hosting, intellectual property and personal data.',
      ogTitle: 'Camille HACQUET | Freelance pentester & backend developer',
      ogDescription:
        'API, mobile and web penetration testing, reverse engineering, Node.js / NestJS API development.',
      ogImageAlt: 'Camille HACQUET | Pentest API, mobile, web | Reverse engineering | Backend',
      notFoundTitle: 'Camille HACQUET | Page not found',
      jobTitle: 'Freelance pentester and backend developer',
      bio: `Camille HACQUET is a freelance pentester and backend developer based in ${place.locality}, ${place.region.en}, ${place.countryName.en}. He mainly performs API and mobile application pentests (penetration tests), and also web application tests.`,
      // Lignes « Key facts » de en/llms.txt : des phrases explicites,
      // lisibles hors contexte.
      keyFacts: [
        [
          'Main activity',
          'penetration testing, mostly of APIs and mobile applications, and also of web applications',
        ],
        [
          'Development experience',
          '3 years of Node.js / NestJS API development in a company, on scalable, high-traffic production APIs',
        ],
        ['Bug bounty', "active bug bounty hunter, listed in Swile's security Hall of Fame"],
        ['Sector experience', 'penetration tests carried out in many sectors, including public transport'],
      ],
      award: 'Swile security Hall of Fame',
      knowsAbout: [
        'Penetration testing',
        'API security',
        'Mobile application security',
        'Web application security',
        'Reverse engineering',
        'Android',
        'Node.js',
        'NestJS',
        'Bug bounty',
      ],
      services: {
        pentest: 'Penetration testing of APIs, mobile applications and web applications.',
        reverse: 'Reverse engineering of Android, web and native applications.',
        dev: 'Backend API development with Node.js / NestJS.',
      },
    },
    nav: {
      pentest: 'Pentest',
      reverse: 'Reverse engineering',
      dev: 'Development',
      about: 'About',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Get in touch',
      langLabel: 'Language',
      home: 'Back to home',
      label: 'Main navigation',
      skip: 'Skip to content',
      homeLabel: 'Camille HACQUET, home',
      newWindow: '(new window)',
      sep: ': ',
    },
    hero: {
      title: ['Get your APIs and mobile apps tested', 'before attackers get to them.'],
      lead: 'Pentester, backend developer and bug hunter: I find your flaws and give you what you need to fix them.',
      primary: 'Describe your project by email',
    },
    pentest: {
      eyebrow: 'API, mobile and web penetration testing',
      title: 'Find what an attacker would find, and explain it to you.',
      lead: 'My home turf: APIs and the mobile apps that consume them. Every engagement ends with a report whose findings your developers can reproduce and fix.',
      cards: [
        {
          title: 'API pentesting',
          text: 'Authentication, access control, business logic, data exposure. Where the flaws no scanner sees are hiding.',
        },
        {
          title: 'Mobile app pentesting',
          text: 'Static and dynamic analysis of the app, its local storage, its network traffic and the strength of its protections.',
        },
        {
          title: 'Web app pentesting',
          text: 'Front end, back end and sessions: injections, XSS, broken isolation between accounts, misconfigurations.',
        },
      ],
      method: {
        title: 'How an engagement runs',
        steps: [
          {
            name: 'Scoping',
            text: 'We define the scope, the duration and the level of information (black, grey or white box) together, to fit your context and constraints. I scope the engagement, run the tests and write the report: your questions go to the person who found the flaw.',
          },
          {
            name: 'Testing',
            text: 'I look for what an attacker would look for: authentication, access control, business logic, traffic between the app and its server. Bug bounty taught me to hunt on real, already-audited targets where the obvious flaws are long gone.',
          },
          {
            name: 'Report',
            text: "Every vulnerability is written up so your developers can replay it, then fix it. The recommendations account for the reality of your codebase: a developer's eye, not a generic checklist.",
          },
          // À CONFIRMER
          {
            name: 'Retest',
            text: 'Once the fixes are deployed, I check that every reported flaw is actually closed, and the report is updated with the outcome of this retest.',
          },
        ],
      },
      // À CONFIRMER
      report: {
        title: 'What you receive',
        items: [
          'An executive summary with the overall risk level',
          'The scope, method and limits of the test',
          'The list of vulnerabilities, ranked by severity',
          'For each flaw: impact, steps to replay it, recommended fix',
          'The outcome of the retest',
        ],
      },
    },
    reverse: {
      eyebrow: 'Android, web and native app reverse engineering',
      title: 'Understand what an application really does.',
      lead: "It's my passion, and often where my best findings start: taking an app apart to see what it ships, what it protects, and how it talks to its server. You then know what an attacker can extract from it and what your protections are really worth.",
      items: [
        {
          title: 'Android reverse engineering',
          text: "Decompilation, code analysis and live instrumentation to observe and alter the app's real behaviour.",
        },
        {
          title: 'Web',
          text: 'Minified or obfuscated JavaScript, private APIs and home-grown protocols: rebuilding what the browser runs.',
        },
        {
          title: 'Native apps',
          text: 'Analysis of binaries and native libraries, where cryptography and sensitive checks tend to live.',
        },
      ],
    },
    dev: {
      eyebrow: 'Node.js / NestJS API development',
      title: 'APIs built by someone who spends his time breaking them.',
      lead: 'A backend developer specialised in Node.js and NestJS, I design and build APIs with security built in from the start, not bolted on afterwards.',
      spec: [
        { k: 'Stack', v: 'Node.js, NestJS' },
        { k: 'Experience', v: 'Three years of scalable APIs under heavy production traffic' },
        {
          k: 'Approach',
          v: "Security by design: authentication, access control and input validation designed with an attacker's reflexes",
        },
      ],
    },
    about: {
      title: 'Camille HACQUET',
      intro: `I am Camille HACQUET, a freelance pentester and backend developer based in ${place.locality}, ${place.region.en}, ${place.countryName.en}. I mainly carry out API and mobile application pentests (penetration tests), and also web application tests.`,
      paragraphs: [
        'Three years of building scalable, high-traffic Node.js / NestJS APIs in production at a company taught me how they are put together; pentesting and bug bounty taught me how they give way.',
        'I have carried out penetration tests in many sectors, public transport among them, and regularly take part in bug bounty programmes.',
        'What drives me most: reverse engineering, on Android, on the web and on native applications.',
      ],
      register: [
        { k: 'Hall of Fame', v: 'Swile', link: 'hallOfFame', hint: ', security Hall of Fame' },
        { k: 'Bug bounty', v: 'Regular participation in programmes' },
        { k: 'Sectors', v: 'Many, including public transport' },
      ],
      linkedin: 'LinkedIn profile',
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'What kinds of penetration tests do you carry out?',
          a: 'Mainly API and mobile application penetration tests, and also web application tests. Reverse engineering (Android, web, native applications) is part of my approach.',
        },
        {
          q: 'Do you also do development work?',
          a: 'Yes. A backend developer specialised in Node.js and NestJS, I design and build APIs with security built in from the start, not bolted on afterwards.',
        },
        // À CONFIRMER
        {
          q: 'What is the difference between a pentest and a bug bounty programme?',
          a: 'A penetration test is a scoped engagement: the scope and the report are defined in advance. A bug bounty programme stays open over time: independent researchers report the flaws they find. The two approaches complement each other.',
        },
        {
          q: 'What should be prepared before a test?',
          a: 'The scope to test, a test environment and test accounts, and a technical contact who can be reached during the engagement.',
        },
      ],
    },
    contact: {
      title: 'A scope to test, an API to build?',
      lead: "Tell me about your context in a few lines and I'll get back to you to discuss it.",
      checklist: `In a first message to ${site.email}, please include:`,
      button: 'Email me',
      linkedin: 'Reach me on LinkedIn',
      subject: 'Pentest or API development project',
      body: [
        'Hello,',
        '',
        'Here is what I need, in a few lines.',
        '',
        'Type of work (API, mobile or web pentest, reverse engineering, development):',
        'Scope (application, environment, rough size):',
        'Preferred timeframe:',
        'Company and role:',
      ],
    },
    footer: {
      tagline: `Pentest, reverse engineering and backend development. Based in ${place.locality}, ${place.region.en} (${place.countryName.en}).`,
      rights: 'All rights reserved.',
      privacy: 'Static site: no cookies, no audience measurement.',
      legal: 'Legal notice',
      linkedin: 'LinkedIn',
      sections: 'Site sections',
    },
    notFound: {
      title: 'Page not found',
      text: 'This page does not exist or has been moved.',
      home: 'Back to home',
    },
    legal: {
      title: 'Legal notice',
      todo: 'to be completed',
      sections: [
        {
          title: 'Publisher',
          rows: [
            ['Name', 'Camille HACQUET'],
            ['Legal status', 'Sole proprietor'],
            ['SIRET', '989 814 926 00014', site.companyRegistry, ', record in the French company register'],
            ['Insurance', 'Professional liability: AXA France IARD, coverage in France'],
            ['Email', site.email],
            ['Publication director', 'Camille HACQUET'],
          ],
        },
        {
          title: 'Hosting',
          rows: [
            ['Host', 'GitHub Pages (GitHub, Inc.)'],
            ['Address', '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA'],
            ['Delivery', 'Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA'],
          ],
        },
        {
          title: 'Intellectual property',
          text: 'All content on this site (text, graphics, code) belongs to Camille HACQUET unless stated otherwise. Any reproduction without prior permission is prohibited.',
        },
        {
          title: 'Personal data',
          text: 'This site sets no cookies and uses no audience measurement tool; the host and the delivery network may keep technical connection logs. If you contact me by email, your details are used solely to reply to you.',
        },
      ],
    },
  },
}

// Réponses de FAQ en attente de validation. Cet export n'est importé nulle
// part : il n'est donc ni affiché, ni présent dans les fichiers publiés.
// Pour publier une réponse : la relire, la déplacer dans `faq.items` de la
// langue correspondante et retirer `draft: true`.
export const faqDrafts = {
  fr: [
    {
      draft: true,
      q: 'Que contient le rapport ?',
      a: 'Chaque vulnérabilité y est décrite avec les étapes pour la reproduire, son impact et des recommandations de correction.',
    },
  ],
  en: [
    {
      draft: true,
      q: 'What does the report contain?',
      a: 'Each vulnerability is described with the steps to reproduce it, its impact and recommendations for fixing it.',
    },
  ],
}
