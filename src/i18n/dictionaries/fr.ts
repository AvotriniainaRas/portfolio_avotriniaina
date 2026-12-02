/**
 * Dictionnaire français : c'est la LANGUE DE RÉFÉRENCE.
 * Le type `Dictionary` est déduit de ce fichier, et `en.ts` doit le respecter
 * clé pour clé : une traduction oubliée est une erreur de compilation, pas un bug en production.
 */
export const fr = {
  nav: {
    home: 'Accueil',
    projects: 'Projets',
    about: 'À propos',
    contact: 'Contact',
    downloadCv: 'Télécharger CV',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    mobileMenu: 'Menu de navigation',
    mainNavigation: 'Navigation principale',
    skipToContent: 'Aller au contenu',
    cta: 'Discutons de votre projet',
  },
  cv: {
    groupLabel: 'Choisir la langue du CV',
    // Chaque libellé est écrit dans SA langue : on choisit le CV sans avoir à comprendre le site.
    options: { fr: 'CV en français', en: 'CV in English' },
    format: 'PDF',
  },
  language: {
    groupLabel: 'Langue du site',
    switchTo: (name: string) => `Passer le site en ${name}`,
  },
  theme: {
    toLight: 'Activer le thème clair',
    toDark: 'Activer le thème sombre',
  },
  why: {
    titleBefore: 'Pourquoi ',
    titleHighlight: 'me faire confiance',
    titleAfter: ' pour votre prochain projet ?',
    intro:
      'Développeur Junior & DevOps, j’aborde chaque projet avec rigueur : comprendre le besoin avant de coder, livrer un travail propre, et rester joignable jusqu’au bout.',
    badgeLabel: 'Projets réalisés',
    points: [
      {
        title: 'Rigueur et sens du détail',
        text: 'Chaque fonctionnalité est vérifiée avant la livraison, jusque dans les moindres détails.',
      },
      {
        title: 'Communication claire',
        text: 'Des points réguliers à chaque étape : vous savez toujours où en est votre projet.',
      },
      {
        title: 'Fiabilité et autonomie',
        text: 'Je tiens les engagements pris par écrit et reste joignable jusqu’à la mise en ligne.',
      },
    ],
    stats: [
      { value: '10', suffix: '+', label: 'Projets réalisés' },
      { value: '8', suffix: '', label: 'Technologies maîtrisées' },
      { value: '4', suffix: '', label: 'Types de missions' },
      { value: '2', suffix: '', label: 'Langues de travail (FR, EN)' },
    ],
  },
  hero: {
    greeting: 'Bonjour !',
    titleBefore: 'Je suis ',
    firstName: 'Avotriniaina',
    lastName: 'Ras',
    subtitle: 'Développeur Fullstack & DevOps Junior',
    quote:
      'Je conçois et réalise des applications web et mobiles sur mesure, de l’architecture jusqu’au déploiement.',
    statValue: '10',
    statLabel: 'Projets réalisés — web, mobile, DevOps & Cloud',
    photoAlt: 'Avotriniaina Rasamimanana',
    ctaAbout: 'À propos de moi',
    follow: 'Me suivre',
  },
  finalCta: {
    titleBefore: 'Un projet en tête ? ',
    titleHighlight: 'Parlons-en.',
    description:
      'Disponible pour de nouvelles missions : freelance, alternance ou projet personnel.',
    contact: 'Discutons de votre projet',
    book: 'Réserver un échange',
    newTab: '(s’ouvre dans un nouvel onglet)',
    orWrite: 'Ou écrivez-moi directement :',
  },
  footer: {
    tagline: 'Développeur Fullstack & DevOps Junior',
    availability: 'Disponible pour de nouvelles missions',
    navTitle: 'Navigation',
    cvTitle: 'Télécharger mon CV',
    contactTitle: 'Me joindre',
    rights: (year: number) =>
      `© ${year} Avotriniaina Rasamimanana. Tous droits réservés.`,
  },
  showcase: {
    titleBefore: 'Des projets conçus pour de ',
    titleHighlight: 'vrais besoins',
    description:
      'Voici un aperçu de mes réalisations récentes : applications web et mobiles conçues pour des usages concrets.',
    carouselLabel: 'Carrousel des projets',
    carouselRole: 'carrousel',
    slideRole: 'diapositive',
    slideLabel: (n: number, total: number) => `${n} sur ${total}`,
    status: (n: number, total: number, title: string) =>
      `Projet ${n} sur ${total} : ${title}`,
    previous: 'Projet précédent',
    next: 'Projet suivant',
    goTo: (title: string) => `Afficher le projet ${title}`,
    caseStudy: "Voir l'étude de cas",
    viewAll: 'Voir tous les projets',
    fallbackAlt: (title: string) =>
      `Illustration générée de l'interface du projet ${title}`,
    screenshotAlt: (title: string, subject: string) => `${title} : ${subject}`,
  },
  projects: {
    title: 'Mes projets',
    description:
      'Des applications web et mobiles réalisées de bout en bout : le besoin, les choix techniques et ce que chaque projet apporte.',
    listLabel: 'Liste des projets',
    featured: 'Projet phare',
    view: 'Voir le projet',
    back: 'Retour aux projets',
    gallery: "Captures d'écran",
    galleryHint: 'Cliquer sur une capture pour l’agrandir',
    sections: {
      context: 'Contexte et besoin',
      architecture: 'Architecture',
      features: 'Fonctionnalités principales',
      highlights: 'Apports techniques',
    },
    links: { code: 'Voir le code', demo: 'Voir la démo' },
    stackLabel: 'Technologies',
    previous: 'Projet précédent',
    next: 'Projet suivant',
    lightbox: {
      open: (subject: string) => `Agrandir la capture : ${subject}`,
      dialog: "Capture d'écran agrandie",
      close: 'Fermer',
      previous: 'Capture précédente',
      next: 'Capture suivante',
    },
  },
  contact: {
    title: 'Discutons de votre projet',
    intro:
      'Une mission à confier, un projet à cadrer, une question ou simplement un mot ? Écrivez-moi : je vous réponds rapidement.',
    book: 'Réserver un échange',
    location: {
      label: 'Basé à',
      place: 'Fianarantsoa, Madagascar',
      availability:
        'Disponible pour des missions, à distance ou sur place (priorité Antananarivo)',
    },
    direct: { label: 'Me contacter directement' },
    elsewhere: 'Aussi disponible sur',
    form: {
      heading: 'Écrivez-moi',
      subheading: 'Mission, question ou simple message : tout est bienvenu',
      name: 'Nom',
      namePlaceholder: 'Votre nom',
      email: 'E-mail',
      emailPlaceholder: 'vous@exemple.com',
      message: 'Message',
      messagePlaceholder:
        'Décrivez votre besoin, posez votre question ou laissez-moi un mot...',
      send: 'Envoyer le message',
      sending: 'Envoi en cours...',
      errors: {
        name: 'Veuillez indiquer votre nom.',
        email: 'Adresse e-mail invalide.',
        message: 'Message trop court (10 caractères minimum).',
        send: 'Une erreur est survenue. Réessayez ou écrivez-moi directement par e-mail.',
      },
      success: {
        title: 'Message envoyé',
        text: 'Merci, je vous répondrai dès que possible.',
        again: 'Envoyer un autre message',
      },
    },
  },
  about: {
    title: 'À propos de moi',
    intro:
      "Développeur fullstack & DevOps junior, je m'appuie sur une solide pratique de projets concrets, du backend à l'interface, sur une passion marquée pour le DevOps et sur des notions en réseaux informatiques pour mener vos missions de bout en bout.",
    skills: {
      title: 'Mes compétences techniques',
      description: 'Les technologies que j’utilise, classées par domaine.',
      groups: {
        frontend: 'Frontend',
        backend: 'Backend',
        mobile: 'Mobile',
        database: 'Base de données',
        devops: 'DevOps & Cloud',
        architecture: 'Architecture & Méthodes',
        networks: 'Réseaux informatiques',
      },
    },
    parcours: { cta: 'Voir mon parcours', title: 'Mon parcours' },
    cv: {
      title: 'Garder mon profil sous la main',
      text: 'Téléchargez mon CV pour retrouver mon parcours, mes expériences et mes compétences en un coup d’œil.',
    },
    photoCaption: 'Avotriniaina Rasamimanana',
  },
  services: {
    titleBefore: 'Ce que je peux ',
    titleHighlight: 'construire',
    items: {
      web: {
        title: 'Application web sur mesure',
        summary: 'De la maquette à la mise en ligne, sur ordinateur comme sur téléphone.',
      },
      mobile: {
        title: 'Application mobile',
        summary: 'Développée avec Flutter et reliée à vos données.',
      },
      deployment: {
        title: 'Mise en ligne et déploiement',
        summary:
          'Votre application en ligne, fiable, sécurisée et facile à mettre à jour.',
      },
      rescue: {
        title: "Reprise d'une application existante",
        summary: 'Audit, corrections de bugs et nouvelles fonctionnalités.',
      },
    },
  },
  process: {
    titleBefore: 'Un projet mené ',
    titleHighlight: 'étape par étape',
    steps: {
      exchange: { title: 'Échange', text: 'On parle de votre besoin.' },
      scoping: {
        title: 'Cadrage',
        text: 'Objectifs, périmètre et planning fixés par écrit.',
      },
      mockup: { title: 'Maquette', text: "Vous validez l'interface avant le code." },
      development: {
        title: 'Développement',
        text: 'Réalisé par étapes : vous suivez l’avancement et testez au fur et à mesure.',
      },
      delivery: { title: 'Livraison', text: 'Mise en ligne et prise en main.' },
    },
  },
  notFound: {
    code: 'Erreur 404',
    title: 'Page introuvable',
    text: "La page que vous cherchez n'existe pas, ou a peut-être changé d'adresse.",
    back: "Retour à l'accueil",
  },
  seo: {
    home: {
      title: 'Avotriniaina Ras — Développeur Fullstack freelance (Madagascar)',
      description:
        'Développeur fullstack freelance : applications web et mobiles sur mesure (React, Spring Boot, NestJS, Flutter), déploiement Docker et CI/CD. Disponible pour vos missions, à Madagascar ou à distance.',
    },
    projects: {
      title: 'Projets et études de cas — Avotriniaina Ras',
      description:
        'Applications fullstack et mobiles réalisées : gestion de transport, gestion scolaire, événementiel, Flutter. Architecture, stack et fonctionnalités détaillées pour chaque projet.',
    },
    about: {
      title: 'À propos — Avotriniaina Ras',
      description:
        "Parcours, compétences et méthode de travail d'Avotriniaina Rasamimanana, développeur fullstack basé à Madagascar.",
    },
    contact: {
      title: 'Discutons de votre projet — Avotriniaina Ras',
      description:
        'Une mission à confier, un projet à cadrer ou une question ? Écrivez-moi : je vous réponds rapidement. Contact par e-mail ou WhatsApp.',
    },
    notFound: {
      title: 'Page introuvable — Avotriniaina Ras',
      description: "Cette page n'existe pas.",
    },
  },
}

export type Dictionary = typeof fr
