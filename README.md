# Portfolio — Avotriniaina Ras

Portfolio de développeur fullstack & DevOps junior, pensé pour présenter des missions freelance : projets détaillés sous forme d'études de cas, parcours, compétences et prise de contact.

Site en ligne : https://avotriniainaras-portfolio.onrender.com

## Points clés

- **Bilingue FR / EN** : une arborescence par langue (`/fr/projets`, `/en/projects`), textes typés (le build échoue si une traduction manque), sélecteur de langue qui retrouve la page équivalente.
- **Études de cas** : 9 projets web et mobiles (contexte, architecture, fonctionnalités, apports techniques) avec galerie de captures et visionneuse plein écran (`<dialog>` natif).
- **Parcours** en frise sinueuse dessinée en SVG (courbe de Catmull-Rom, ruban à largeur variable), avec une version verticale sur mobile.
- **Aperçus de lien par page** : le build génère un `index.html` par route et par langue (titre, description, Open Graph, `canonical`, `hreflang`), pour que WhatsApp, LinkedIn ou Slack, qui n'exécutent pas le JavaScript, affichent le bon aperçu.
- **Formulaire de contact** avec validation et protection anti-spam (champ piège + délai minimal), envoi par EmailJS, réservation d'un échange via Cal.com.
- **Accessibilité et performance** : WCAG AA (axe : 0 violation sur les pages testées), thème clair/sombre, `prefers-reduced-motion` respecté, images WebP, pages chargées à la demande, compression gzip.

## Stack

| Domaine     | Choix                                                                 |
| ----------- | --------------------------------------------------------------------- |
| Interface   | React 19, TypeScript, Tailwind CSS v4 (jetons sémantiques)            |
| Build       | Vite 8, plugins maison (`sitemap.xml`, `robots.txt`, pages statiques) |
| Routage     | React Router 7                                                        |
| Animations  | Framer Motion                                                         |
| Tests       | Vitest, Testing Library, jsdom                                        |
| Qualité     | ESLint, Prettier, Husky + lint-staged                                 |
| Déploiement | Docker (build Node, serveur nginx), GitHub Actions, GHCR, Render      |

## Démarrer

```bash
npm install
npm run dev        # serveur de développement
npm run lint       # ESLint
npm test           # tests (Vitest)
npm run build      # vérification des types + build de production dans dist/
npm run preview    # sert le build de production en local
```

### Variables d'environnement

À placer dans un fichier `.env` (non versionné) :

| Variable                     | Rôle                                                                                                        |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `VITE_EMAILJS_SERVICE_ID`    | Identifiant du service EmailJS                                                                              |
| `VITE_EMAILJS_TEMPLATE_ID`   | Identifiant du modèle d'e-mail EmailJS                                                                      |
| `VITE_EMAILJS_PUBLIC_KEY`    | Clé publique EmailJS                                                                                        |
| `VITE_SITE_URL` (facultatif) | Adresse publique du site, pour les URL canoniques, Open Graph et le sitemap. Par défaut : l'adresse Render. |

Sans les variables EmailJS, le site fonctionne mais l'envoi du formulaire échoue.

## Structure

```
src/
  app/            routeur, mise en page, pages chargées à la demande
  config/         adresse du site, liens externes
  features/       un dossier par fonctionnalité (home, projects, about, contact, ...)
  i18n/           routes et dictionnaires FR / EN
  shared/         composants, icônes et éléments d'interface communs
  assets/         portraits et captures (WebP) : screenshots/<projet>/<desktop|mobile>-NN-sujet.webp
vite-plugins/     génération du sitemap, de robots.txt et des pages statiques par route
```

### Ajouter un projet

1. Ajouter une entrée dans `src/features/projects/data/projects.ts` (textes FR et EN obligatoires, vérifiés par le typage).
2. Déposer les captures dans `src/assets/screenshots/<slug>/`, nommées `desktop-01-sujet.webp` ou `mobile-01-sujet.webp` (le sujet devient le texte alternatif).
3. Lancer `npm test` : les tests vérifient les slugs et la présence des textes dans les deux langues.

## Tests

`npm test` couvre la logique qui ne doit pas régresser : construction des routes, parité des dictionnaires FR / EN, cohérence des données projets, géométrie du parcours, redirection d'un projet inconnu et comportement du formulaire de contact (validation, anti-spam, échec d'envoi). Ils s'exécutent aussi dans la CI.

## Déploiement

Un push sur `main` déclenche le workflow GitHub Actions (`.github/workflows/ci.yml`) :

1. lint, tests et build ;
2. construction de l'image Docker (build Node 22, puis nginx) et publication sur GitHub Container Registry ;
3. appel du hook de déploiement Render.

`nginx.conf` sert une page statique par route, retombe sur `index.html` pour le reste, compresse en gzip et met en cache les fichiers au nom haché pendant un an (sauf `index.html`, toujours revalidé).

## Versions

Les versions sont marquées par des tags Git (`v4.0.0` : refonte orientée missions, bilingue).
