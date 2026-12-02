import type { Dictionary } from './fr'

/** Dictionnaire anglais : le type `Dictionary` force à traduire TOUTES les clés du français. */
export const en: Dictionary = {
  nav: {
    home: 'Home',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
    downloadCv: 'Download CV',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mobileMenu: 'Navigation menu',
    mainNavigation: 'Main navigation',
    skipToContent: 'Skip to content',
    cta: "Let's talk about your project",
  },
  cv: {
    groupLabel: 'Choose the CV language',
    options: { fr: 'CV en français', en: 'CV in English' },
    format: 'PDF',
  },
  language: {
    groupLabel: 'Site language',
    switchTo: (name: string) => `Switch the site to ${name}`,
  },
  theme: {
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
  },
  why: {
    titleBefore: 'Why ',
    titleHighlight: 'trust me',
    titleAfter: ' with your next project?',
    intro:
      'As a junior developer and DevOps engineer, I approach every project with rigour: understand the need before coding, deliver clean work, and stay reachable until the end.',
    badgeLabel: 'Projects delivered',
    points: [
      {
        title: 'Rigour and attention to detail',
        text: 'Every feature is checked before delivery, right down to the smallest details.',
      },
      {
        title: 'Clear communication',
        text: 'Regular check-ins at every stage: you always know where your project stands.',
      },
      {
        title: 'Reliability and autonomy',
        text: 'I stick to the commitments agreed in writing and stay reachable until launch.',
      },
    ],
    stats: [
      { value: '10', suffix: '+', label: 'Projects delivered' },
      { value: '8', suffix: '', label: 'Technologies mastered' },
      { value: '4', suffix: '', label: 'Types of missions' },
      { value: '2', suffix: '', label: 'Working languages (FR, EN)' },
    ],
  },
  hero: {
    greeting: 'Hello!',
    titleBefore: 'I’m ',
    firstName: 'Avotriniaina',
    lastName: 'Ras',
    subtitle: 'Fullstack & DevOps Junior Developer',
    quote:
      'I design and build custom web and mobile applications, from architecture all the way to deployment.',
    statValue: '10',
    statLabel: 'Projects delivered — web, mobile, DevOps & Cloud',
    photoAlt: 'Avotriniaina Rasamimanana',
    ctaAbout: 'About me',
    follow: 'Follow me',
  },
  finalCta: {
    titleBefore: 'Got a project in mind? ',
    titleHighlight: 'Let’s talk.',
    description:
      'Available for new projects: freelance work, a work-study placement or a personal project.',
    contact: 'Let’s discuss your project',
    book: 'Book a call',
    newTab: '(opens in a new tab)',
    orWrite: 'Or write to me directly:',
  },
  footer: {
    tagline: 'Fullstack & DevOps Junior Developer',
    availability: 'Available for new projects',
    navTitle: 'Navigation',
    cvTitle: 'Download my CV',
    contactTitle: 'Get in touch',
    rights: (year: number) => `© ${year} Avotriniaina Rasamimanana. All rights reserved.`,
  },
  showcase: {
    titleBefore: 'Projects built for ',
    titleHighlight: 'real needs',
    description:
      'Here is a look at my recent work: web and mobile applications built for real-world uses.',
    carouselLabel: 'Projects carousel',
    carouselRole: 'carousel',
    slideRole: 'slide',
    slideLabel: (n: number, total: number) => `${n} of ${total}`,
    status: (n: number, total: number, title: string) =>
      `Project ${n} of ${total}: ${title}`,
    previous: 'Previous project',
    next: 'Next project',
    goTo: (title: string) => `Show the ${title} project`,
    caseStudy: 'View the case study',
    viewAll: 'See all projects',
    fallbackAlt: (title: string) => `Generated illustration of the ${title} interface`,
    screenshotAlt: (title: string, subject: string) => `${title}: ${subject}`,
  },
  projects: {
    title: 'My projects',
    description:
      'Web and mobile applications built end to end: the need, the technical choices and what each project delivers.',
    listLabel: 'Project list',
    featured: 'Featured project',
    view: 'View the project',
    back: 'Back to projects',
    gallery: 'Screenshots',
    galleryHint: 'Click a screenshot to enlarge it',
    sections: {
      context: 'Context and need',
      architecture: 'Architecture',
      features: 'Main features',
      highlights: 'Technical highlights',
    },
    links: { code: 'View the code', demo: 'View the demo' },
    stackLabel: 'Technologies',
    previous: 'Previous project',
    next: 'Next project',
    lightbox: {
      open: (subject: string) => `Enlarge screenshot: ${subject}`,
      dialog: 'Enlarged screenshot',
      close: 'Close',
      previous: 'Previous screenshot',
      next: 'Next screenshot',
    },
  },
  contact: {
    title: "Let's talk about your project",
    intro:
      'A mission to hand over, a project to scope, a question, or just a word? Write to me: I reply quickly.',
    book: 'Book a call',
    location: {
      label: 'Based in',
      place: 'Fianarantsoa, Madagascar',
      availability: 'Available for missions, remote or on site (Antananarivo first)',
    },
    direct: { label: 'Contact me directly' },
    elsewhere: 'Also available on',
    form: {
      heading: 'Write to me',
      subheading: 'A mission, a question or a simple message: all are welcome',
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'you@example.com',
      message: 'Message',
      messagePlaceholder: 'Describe your need, ask your question or leave me a note...',
      send: 'Send message',
      sending: 'Sending...',
      errors: {
        name: 'Please enter your name.',
        email: 'Invalid email address.',
        message: 'Message too short (10 characters minimum).',
        send: 'Something went wrong. Try again or write to me directly by email.',
      },
      success: {
        title: 'Message sent',
        text: 'Thank you, I will reply as soon as possible.',
        again: 'Send another message',
      },
    },
  },
  about: {
    title: 'About me',
    intro:
      'As a junior fullstack & DevOps developer, I rely on solid hands-on experience with real projects, from backend to interface, a strong passion for DevOps and a grounding in computer networking to carry out your missions end to end.',
    skills: {
      title: 'My technical skills',
      description: 'The technologies I use, grouped by domain.',
      groups: {
        frontend: 'Frontend',
        backend: 'Backend',
        mobile: 'Mobile',
        database: 'Databases',
        devops: 'DevOps & Cloud',
        architecture: 'Architecture & Methods',
        networks: 'Networking',
      },
    },
    parcours: { cta: 'See my background', title: 'My background' },
    cv: {
      title: 'Keep my profile at hand',
      text: 'Download my CV to find my background, experience and skills at a glance.',
    },
    photoCaption: 'Avotriniaina Rasamimanana',
  },
  services: {
    titleBefore: 'What I can ',
    titleHighlight: 'build',
    items: {
      web: {
        title: 'Custom web application',
        summary: 'From mockup to launch, on desktop and on mobile.',
      },
      mobile: {
        title: 'Mobile application',
        summary: 'Built with Flutter and connected to your data.',
      },
      deployment: {
        title: 'Hosting and deployment',
        summary: 'Your application online: reliable, secure and easy to update.',
      },
      rescue: {
        title: 'Taking over an existing application',
        summary: 'Audit, bug fixes and new features.',
      },
    },
  },
  process: {
    titleBefore: 'A project carried out ',
    titleHighlight: 'step by step',
    steps: {
      exchange: { title: 'Discussion', text: 'We talk through your needs.' },
      scoping: { title: 'Scoping', text: 'Goals, scope and schedule agreed in writing.' },
      mockup: { title: 'Mockup', text: 'You approve the interface before any code.' },
      development: {
        title: 'Development',
        text: 'Built in stages: you follow progress and test along the way.',
      },
      delivery: { title: 'Delivery', text: 'Going live and getting you up to speed.' },
    },
  },
  notFound: {
    code: 'Error 404',
    title: 'Page not found',
    text: 'The page you are looking for does not exist, or may have moved.',
    back: 'Back to home',
  },
  seo: {
    home: {
      title: 'Avotriniaina Ras — Freelance Fullstack Developer (Madagascar)',
      description:
        'Freelance fullstack developer building custom web and mobile apps (React, Spring Boot, NestJS, Flutter), with Docker and CI/CD deployment. Available for missions in Madagascar or remotely.',
    },
    projects: {
      title: 'Projects and case studies — Avotriniaina Ras',
      description:
        'Fullstack and mobile applications I built: transport management, school management, event operations, Flutter. Architecture, stack and features detailed for each project.',
    },
    about: {
      title: 'About — Avotriniaina Ras',
      description:
        'Background, skills and way of working of Avotriniaina Rasamimanana, a fullstack developer based in Madagascar.',
    },
    contact: {
      title: "Let's talk about your project — Avotriniaina Ras",
      description:
        'A mission to hand over, a project to scope or a question? Write to me: I reply quickly. Reach me by email or WhatsApp.',
    },
    notFound: {
      title: 'Page not found — Avotriniaina Ras',
      description: 'This page does not exist.',
    },
  },
}
