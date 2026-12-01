import type { Project } from '../types'

/**
 * Les études de cas, dans l'ordre d'affichage.
 * Les captures ne se déclarent pas ici : elles se déposent dans src/assets/screenshots/<slug>/.
 */
export const PROJECTS: Project[] = [
  {
    slug: 'aina-trans',
    kind: 'web',
    featured: true,
    stack: ['React TS', 'Spring Boot', 'PostgreSQL', 'JWT', 'WebSocket'],
    text: {
      fr: {
        title: 'Aina Trans',
        tagline:
          'Réservation en ligne et gestion opérationnelle pour une coopérative de transport, avec suivi des sièges en temps réel.',
        category: 'Application web fullstack',
        context:
          "Centraliser la gestion d'une coopérative de transport (trajets, véhicules, chauffeurs, lignes), ouvrir la réservation aux voyageurs en ligne et donner aux agents une réservation au guichet intégrée à la même plateforme.",
        architecture:
          'API REST Spring Boot sécurisée par JWT, consommée par un frontend React TypeScript. Un canal WebSocket (STOMP) diffuse en temps réel les mises à jour de sièges, et une contrainte UNIQUE PostgreSQL empêche toute double réservation au niveau de la base.',
        features: [
          'Plan de sièges interactif, mis à jour en temps réel',
          'Réservation en ligne (voyageur) et au guichet (agent), avec confirmation par e-mail',
          "Tableau de bord et notifications temps réel pour l'administrateur",
          'Gestion complète des véhicules, lignes, trajets et chauffeurs, avec génération automatique des sièges',
          'Feuille de route imprimable en A4 et accès par rôles (voyageur, administrateur)',
        ],
        highlights: [
          'Double protection contre les doublons : vérification applicative et contrainte UNIQUE en base',
          'Un topic WebSocket par trajet, pour synchroniser les sièges entre plusieurs utilisateurs',
          'Séparation stricte entre DTO et entités, et contexte React global pour des notifications persistantes',
          'Export PDF optimisé pour un rendu A4 fidèle',
        ],
      },
      en: {
        title: 'Aina Trans',
        tagline:
          'Online booking and day-to-day operations for a transport cooperative, with real-time seat tracking.',
        category: 'Fullstack web application',
        context:
          "Bring a transport cooperative's operations together (trips, vehicles, drivers, routes), open booking to travelers online, and give counter agents a booking tool built into the same platform.",
        architecture:
          'Spring Boot REST API secured with JWT, consumed by a React TypeScript frontend. A WebSocket channel (STOMP) broadcasts seat updates in real time, and a PostgreSQL UNIQUE constraint rules out double bookings at the database level.',
        features: [
          'Interactive seat map, updated in real time',
          'Online booking (traveler) and counter booking (agent), with email confirmation',
          'Real-time dashboard and notifications for the administrator',
          'Full management of vehicles, routes, trips and drivers, with automatic seat generation',
          'Printable A4 route sheet and role-based access (traveler, administrator)',
        ],
        highlights: [
          'Double protection against duplicates: application check plus a UNIQUE constraint in the database',
          'One WebSocket topic per trip, to keep seats in sync across several users',
          'Strict DTO and entity separation, and a global React context for persistent notifications',
          'PDF export tuned for a faithful A4 rendering',
        ],
      },
    },
  },
  {
    slug: 'aina-madagascar',
    kind: 'web',
    featured: true,
    stack: ['Next.js', 'Spring Boot', 'PostgreSQL', 'Docker', 'CI/CD'],
    text: {
      fr: {
        title: 'Aina Madagascar',
        tagline:
          "Application web pour une agence de voyage d'Antananarivo, pensée pour être déployée et maintenue dans la durée.",
        category: 'Application web fullstack',
        context:
          "Concevoir et construire l'application web d'une vraie agence de voyage : présenter son activité à ses clients, en français comme en anglais, et lui donner un outil pour la gérer.",
        architecture:
          'Frontend Next.js, API Spring Boot et base PostgreSQL, le tout conteneurisé avec Docker. Les contenus français et anglais sont stockés en base, et la session repose sur un cookie.',
        features: [
          'Contenu bilingue français et anglais géré depuis la base de données',
          'Authentification par session avec cookie',
          "Backend d'administration pour faire vivre le contenu de l'agence",
        ],
        highlights: [
          'Architecture pensée dès le départ pour le déploiement : conteneurs Docker et intégration continue (CI/CD)',
          'Un vrai projet client, avec les contraintes réelles de planification et de livraison par phases',
          'Séparation nette entre frontend, API et base de données',
        ],
      },
      en: {
        title: 'Aina Madagascar',
        tagline:
          'A web application for a travel agency in Antananarivo, designed to be deployed and maintained over time.',
        category: 'Fullstack web application',
        context:
          'Design and build the web application of a real travel agency: present its business to customers in French and English, and give it a tool to manage it.',
        architecture:
          'Next.js frontend, Spring Boot API and PostgreSQL database, all containerized with Docker. French and English content is stored in the database, and sessions rely on a cookie.',
        features: [
          'Bilingual French and English content managed from the database',
          'Cookie-based session authentication',
          "Administration backend to keep the agency's content up to date",
        ],
        highlights: [
          'Architecture designed for deployment from day one: Docker containers and continuous integration (CI/CD)',
          'A real client project, with real planning and phased delivery constraints',
          'Clear separation between frontend, API and database',
        ],
      },
    },
  },
  {
    slug: 'systeme-gestion-scolaire',
    kind: 'web',
    featured: true,
    stack: ['Angular 17+', 'NestJS', 'Prisma', 'PostgreSQL 17', 'JWT', 'PDFKit'],
    text: {
      fr: {
        title: 'Système de gestion scolaire',
        tagline: 'Plateforme complète de gestion scolaire pensée pour un lycée malgache.',
        category: 'Application web fullstack',
        context:
          'Concevoir un système de gestion moderne et fiable pour un lycée : élèves, enseignants, présences, notes, bulletins et scolarité, pour remplacer des outils vieillissants.',
        architecture:
          'Stack 100 % TypeScript : Angular 17+ côté frontend, NestJS côté backend, Prisma ORM sur PostgreSQL 17. Authentification JWT avec Passport.js, et génération des bulletins avec PDFKit.',
        features: [
          'Espace administrateur : élèves, enseignants, classes, frais de scolarité, emplois du temps et configuration',
          'Espace enseignant : saisie des notes, suivi quotidien des présences et évaluation des élèves',
          'Portail des parents : notes, bulletins téléchargeables, retards et absences de leurs enfants',
        ],
        highlights: [
          'TypeScript de bout en bout, avec un typage partagé entre les couches',
          'Prisma pour des requêtes typées et des migrations versionnées',
          'Génération des bulletins en PDF côté serveur',
          'Projet mené en autonomie, de la conception à la réalisation',
        ],
      },
      en: {
        title: 'School management system',
        tagline:
          'A complete school management platform designed for a Malagasy high school.',
        category: 'Fullstack web application',
        context:
          'Design a modern, reliable management system for a high school: students, teachers, attendance, grades, report cards and tuition, replacing aging tools.',
        architecture:
          '100% TypeScript stack: Angular 17+ on the frontend, NestJS on the backend, Prisma ORM on PostgreSQL 17. JWT authentication with Passport.js, and report cards generated with PDFKit.',
        features: [
          'Administrator area: students, teachers, classes, tuition fees, timetables and settings',
          'Teacher area: grade entry, daily attendance tracking and student assessment',
          'Parent portal: grades, downloadable report cards, lateness and absences for their children',
        ],
        highlights: [
          'End-to-end TypeScript, with types shared across layers',
          'Prisma for typed queries and versioned migrations',
          'Report cards generated as PDF on the server',
          'Project led on my own, from design to delivery',
        ],
      },
    },
  },
  {
    slug: 'fbbm-evenements',
    kind: 'web',
    featured: false,
    stack: ['React TS', 'FastAPI', 'PostgreSQL', 'API REST'],
    text: {
      fr: {
        title: "Événements et contrôle d'accès FBBM",
        tagline:
          'Plateforme web réelle pour numériser les événements : inscriptions, paiements, tickets, badges et contrôle des accès.',
        category: 'Application web, stage et projet collaboratif',
        context:
          "Numériser et centraliser l'organisation des événements de la communauté FBBM, de la gestion des membres et des inscriptions jusqu'aux paiements, à l'émission des tickets et badges et au contrôle des accès, en remplaçant des processus manuels par un outil fiable et traçable.",
        architecture:
          "API REST FastAPI et interface React TypeScript. Le contrôle d'accès fonctionne à deux niveaux (rôles globaux d'administration et rôles propres à chaque événement), avec un journal d'audit pour tracer les opérations sensibles.",
        features: [
          "Gestion des membres, des comptes et des profils d'accès",
          'Création, paramétrage et suivi des événements',
          'Inscriptions, paiements et génération automatique des tickets et badges',
          "Rôles à deux niveaux : administration globale et gestionnaire d'événement",
          "Suivi des validations d'entrée et journal d'audit des actions sensibles",
        ],
        highlights: [
          'Un projet réel, avec de vrais utilisateurs et des enjeux concrets : paiements, accès, traçabilité',
          'Permissions granulaires à deux niveaux (global et par événement)',
          'Journal d’audit pour la transparence sur les actions critiques',
          'Travail en équipe et déploiement en conditions réelles, dans le cadre de mon stage',
        ],
      },
      en: {
        title: 'FBBM events and access control',
        tagline:
          'A real web platform to digitize events: registrations, payments, tickets, badges and access control.',
        category: 'Web application, internship and team project',
        context:
          'Digitize and centralize event organization for the FBBM community, from member and registration management to payments, ticket and badge issuing and access control, replacing manual processes with a reliable, traceable tool.',
        architecture:
          'FastAPI REST API and a React TypeScript interface. Access control works on two levels (global administration roles and event-specific roles), with an audit log to trace sensitive operations.',
        features: [
          'Management of members, accounts and access profiles',
          'Event creation, configuration and follow-up',
          'Registrations, payments and automatic ticket and badge generation',
          'Two-level roles: global administration and event manager',
          'Entry validation tracking and an audit log of sensitive actions',
        ],
        highlights: [
          'A real project with real users and real stakes: payments, access, traceability',
          'Granular permissions on two levels (global and per event)',
          'An audit log for transparency over critical actions',
          'Teamwork and deployment in real conditions, as part of my internship',
        ],
      },
    },
  },
  {
    slug: 'fbbm-checking-mobile',
    kind: 'mobile',
    featured: false,
    stack: ['Flutter', 'Dart', 'API REST'],
    text: {
      fr: {
        title: 'Application mobile de checking FBBM',
        tagline:
          'Application Flutter pour scanner les tickets et badges, contrôler les accès et suivre les présences sur le terrain.',
        category: 'Application mobile Flutter',
        context:
          'Donner aux équipes sur le terrain un outil mobile rapide et fiable pour vérifier les tickets et badges, contrôler les entrées et suivre les présences en temps réel pendant les événements.',
        architecture:
          "Application Flutter multiplateforme, connectée aux services backend de la plateforme événementielle FBBM. Elle est conçue pour limiter l'attente à l'entrée et afficher clairement le statut de validation.",
        features: [
          "Vérification rapide des tickets et badges à l'entrée",
          'Détection immédiate des billets déjà utilisés ou invalides',
          "Suivi en temps réel des présences et de l'affluence par événement",
          'Interface épurée et réactive, adaptée aux contraintes du terrain',
        ],
        highlights: [
          "Intégration directe avec la plateforme web pour des données d'accès cohérentes",
          'Parcours de scan et de validation optimisé pour fluidifier l’accueil du public',
          'Conception orientée fiabilité et rapidité en conditions réelles',
        ],
      },
      en: {
        title: 'FBBM check-in mobile app',
        tagline:
          'A Flutter app to scan tickets and badges, control access and track attendance on site.',
        category: 'Flutter mobile app',
        context:
          'Give on-site teams a fast, reliable mobile tool to check tickets and badges, control entries and follow attendance in real time during events.',
        architecture:
          'Cross-platform Flutter app connected to the backend services of the FBBM events platform. It is designed to shorten the wait at the entrance and show the validation status clearly.',
        features: [
          'Fast ticket and badge checks at the entrance',
          'Immediate detection of tickets that were already used or are invalid',
          'Real-time attendance and turnout tracking per event',
          'Clean, responsive interface suited to field conditions',
        ],
        highlights: [
          'Direct integration with the web platform for consistent access data',
          'Scan and validation flow optimized to keep the entrance moving',
          'Designed for reliability and speed in real conditions',
        ],
      },
    },
  },
  {
    slug: 'budgetwise',
    kind: 'mobile',
    featured: false,
    stack: ['Flutter', 'Hive', 'Riverpod'],
    text: {
      fr: {
        title: 'BudgetWise',
        tagline:
          'Application mobile de gestion financière personnelle, qui fonctionne hors ligne.',
        category: 'Application mobile Flutter',
        context:
          "Permettre un suivi simple et fiable des revenus, des dépenses et des objectifs d'épargne, sans dépendre d'une connexion internet.",
        architecture:
          "Base de données locale (Hive) pour un fonctionnement 100 % hors ligne, et gestion d'état avec Riverpod pour une architecture prévisible et testable.",
        features: [
          'Suivi des revenus et dépenses par catégorie',
          "Statistiques graphiques de l'évolution financière",
          "Objectifs d'épargne avec suivi de progression",
          'Export des données en CSV et PDF',
        ],
        highlights: [
          'Fonctionnement offline-first avec persistance locale',
          'Génération des rapports PDF côté client',
          'State management structuré avec Riverpod pour limiter les rebuilds inutiles',
        ],
      },
      en: {
        title: 'BudgetWise',
        tagline: 'A personal finance mobile app that works offline.',
        category: 'Flutter mobile app',
        context:
          'Make it simple and reliable to track income, expenses and savings goals, without depending on an internet connection.',
        architecture:
          'Local database (Hive) for fully offline operation, and state management with Riverpod for a predictable, testable architecture.',
        features: [
          'Income and expense tracking by category',
          'Charts showing how finances evolve',
          'Savings goals with progress tracking',
          'Data export to CSV and PDF',
        ],
        highlights: [
          'Offline-first operation with local persistence',
          'PDF reports generated on the client',
          'Structured state management with Riverpod to limit needless rebuilds',
        ],
      },
    },
  },
  {
    slug: 'mini-moodle',
    kind: 'web',
    featured: false,
    stack: ['Spring Boot', 'React TS', 'PostgreSQL'],
    text: {
      fr: {
        title: 'Mini_Moodle',
        tagline:
          'Plateforme académique inspirée de Moodle, avec gestion des cours et des rendus.',
        category: 'Application web fullstack',
        context:
          "Reproduire les fonctionnalités essentielles d'une plateforme d'apprentissage en ligne : cours, ressources, devoirs et corrections, avec une gestion fine des rôles.",
        architecture:
          'Backend Spring Boot exposant une API REST, frontend React TypeScript et PostgreSQL pour la persistance. Trois rôles distincts (administrateur, enseignant, étudiant) avec des permissions différenciées.',
        features: [
          'Gestion des cours et des ressources pédagogiques',
          'Dépôt des devoirs par les étudiants',
          'Corrections et notes par les enseignants',
          'Rôles administrateur, enseignant et étudiant',
        ],
        highlights: [
          'Modélisation d’un système de permissions par rôle',
          'Flux complet : devoir, rendu, correction, note',
          'API REST structurée, consommée par un frontend typé',
        ],
      },
      en: {
        title: 'Mini_Moodle',
        tagline:
          'An academic platform inspired by Moodle, with course and submission management.',
        category: 'Fullstack web application',
        context:
          'Reproduce the essential features of an online learning platform: courses, resources, assignments and grading, with fine-grained role management.',
        architecture:
          'Spring Boot backend exposing a REST API, React TypeScript frontend and PostgreSQL for persistence. Three distinct roles (administrator, teacher, student) with different permissions.',
        features: [
          'Course and learning resource management',
          'Assignment submission by students',
          'Grading and feedback by teachers',
          'Administrator, teacher and student roles',
        ],
        highlights: [
          'A role-based permission model',
          'Complete flow: assignment, submission, grading, grade',
          'A structured REST API consumed by a typed frontend',
        ],
      },
    },
  },
  {
    slug: 'emit-emplois-du-temps',
    kind: 'web',
    featured: false,
    stack: ['ASP.NET', 'React TS', 'Microservices'],
    text: {
      fr: {
        title: "Gestion d'emplois du temps EMIT",
        tagline:
          "Plateforme collaborative de gestion des emplois du temps et des salles de l'université EMIT, bâtie en microservices.",
        category: 'Application web, projet collaboratif',
        context:
          "Organiser la planification des classes, matières, séances et salles de l'établissement, avec une gestion sécurisée des rôles. Un projet mené en équipe, avec un backend réparti entre plusieurs membres.",
        architecture:
          'Backend découpé en 4 microservices ASP.NET indépendants, chacun exposant sa propre API sécurisée par JWT. Un frontend React TypeScript unique consomme ces services, avec une séparation claire entre pages, services et composants.',
        features: [
          'Gestion des classes, matières, séances et salles',
          "Gestion des utilisateurs et des modifications d'emploi du temps",
          'Authentification JWT',
          "Pages de tableau de bord et d'administration dédiées",
        ],
        highlights: [
          'Première mise en pratique des microservices : un backend découpé en 4 services indépendants',
          'Travail en équipe sur un backend distribué, avec répartition des responsabilités',
          'Accès sécurisé par JWT sur chaque service',
          'Frontend typé de bout en bout, qui consomme plusieurs API indépendantes',
        ],
      },
      en: {
        title: 'EMIT timetable management',
        tagline:
          'A collaborative platform to manage timetables and rooms for EMIT university, built with microservices.',
        category: 'Web application, team project',
        context:
          'Organize the scheduling of classes, subjects, sessions and rooms across the institution, with secure role management. A team project, with the backend split between several members.',
        architecture:
          'Backend split into 4 independent ASP.NET microservices, each exposing its own JWT-secured API. A single React TypeScript frontend consumes them, with a clear separation between pages, services and components.',
        features: [
          'Management of classes, subjects, sessions and rooms',
          'Management of users and timetable changes',
          'JWT authentication',
          'Dedicated dashboard and administration pages',
        ],
        highlights: [
          'First hands-on use of microservices: a backend split into 4 independent services',
          'Teamwork on a distributed backend, with responsibilities shared between members',
          'Access secured with JWT on every service',
          'End-to-end typed frontend consuming several independent APIs',
        ],
      },
    },
  },
  {
    slug: 'iot-detection-presence',
    kind: 'mobile',
    featured: false,
    stack: ['React Native', 'Google ML Kit', 'C++', 'Arduino'],
    text: {
      fr: {
        title: 'Système IoT de détection de présence',
        tagline:
          'Un système distribué qui relie un smartphone, un serveur C++ et un Arduino pour détecter une présence.',
        category: 'IoT et systèmes distribués',
        context:
          "Détecter une présence humaine en combinant reconnaissance visuelle sur mobile et traitement en temps réel, jusqu'à l'activation physique d'un actionneur.",
        architecture:
          'Trois composants reliés : une application React Native avec Google ML Kit, un serveur C++ qui reçoit les résultats en HTTP sur WiFi et filtre les faux positifs, et un Arduino piloté en série qui allume une LED selon le résultat.',
        features: [
          "Détection de présence avec Google ML Kit, dans l'application mobile",
          'Transmission des résultats en HTTP sur le réseau WiFi',
          'Filtrage des faux positifs côté serveur C++',
          'Commande d’un Arduino (simulé) en communication série',
          'Activation d’une LED selon le résultat final',
        ],
        highlights: [
          'Trois technologies très différentes à faire dialoguer : mobile, serveur natif, microcontrôleur',
          'Filtrage en temps réel pour fiabiliser une détection bruitée',
          'Communication série bas niveau entre le serveur et le microcontrôleur',
        ],
      },
      en: {
        title: 'IoT presence detection system',
        tagline:
          'A distributed system linking a smartphone, a C++ server and an Arduino to detect presence.',
        category: 'IoT and distributed systems',
        context:
          'Detect human presence by combining visual recognition on mobile with real-time processing, all the way to physically triggering an actuator.',
        architecture:
          'Three connected components: a React Native app using Google ML Kit, a C++ server that receives results over HTTP on WiFi and filters out false positives, and an Arduino driven over serial that lights an LED depending on the result.',
        features: [
          'Presence detection with Google ML Kit inside the mobile app',
          'Results sent over HTTP on the WiFi network',
          'False-positive filtering on the C++ server',
          'Control of an Arduino (simulated) over serial communication',
          'LED activation depending on the final result',
        ],
        highlights: [
          'Three very different technologies made to work together: mobile, native server, microcontroller',
          'Real-time filtering to make a noisy detection reliable',
          'Low-level serial communication between the server and the microcontroller',
        ],
      },
    },
  },
]

export const getProject = (slug: string | undefined) =>
  PROJECTS.find((p) => p.slug === slug)
