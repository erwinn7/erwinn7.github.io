export type Locale = 'fr' | 'en';

export interface NavItem {
  id: string;
  label: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  accent?: boolean;
}

export interface HeroHighlight {
  number: string;
  tag: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  school: string;
  location: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface FeaturedTab {
  id: 'problem' | 'architecture' | 'role' | 'code';
  label: string;
  kicker: string;
  title: string;
  body: string;
  points?: string[];
  codeSnippet?: {
    filename: string;
    language: string;
    repoUrl: string;
    code: string;
  };
}

export interface FeaturedProject {
  badge: string;
  meta: string;
  title: string;
  summary: string;
  liveUrl: string;
  liveLabel: string;
  repoUrl: string;
  repoLabel: string;
  stats: { value: string; label: string }[];
  stack: string[];
  tabs: FeaturedTab[];
}

export interface SecondaryProject {
  id: string;
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
  stack: string[];
  repoUrl: string;
  repoLabel: string;
}

export interface SkillProof {
  name: string;
  proofLabel: string;
  href: string;
  external?: boolean;
}

export interface SkillDomain {
  id: string;
  code: string;
  filterKey: string;
  title: string;
  summary: string;
  skills: SkillProof[];
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brand: string;
    links: NavItem[];
    availability: string;
    menuLabel: string;
    closeMenuLabel: string;
    skipToContent: string;
  };
  hero: {
    wordmark: string;
    greeting: string;
    name: string;
    role: string;
    hookParts: { text: string; strong?: boolean }[];
    primaryCta: string;
    secondaryCta: string;
    portraitStatus: string;
    portraitAriaLabel: string;
    metrics: HeroMetric[];
    highlights: HeroHighlight[];
    stackPreview: string[];
  };
  about: {
    sectionIndex: string;
    kicker: string;
    title: string;
    paragraphs: string[];
    quote: string;
    journeyBadges: { step: string; place: string; detail: string }[];
    timelineTitle: string;
    experiences: ExperienceItem[];
    educationTitle: string;
    education: EducationItem[];
    languagesTitle: string;
    languages: LanguageItem[];
    interestsTitle: string;
    interests: string[];
  };
  projects: {
    sectionIndex: string;
    kicker: string;
    title: string;
    subtitle: string;
    tabsHint: string;
    featured: FeaturedProject;
    secondary: SecondaryProject[];
  };
  skills: {
    sectionIndex: string;
    kicker: string;
    title: string;
    subtitle: string;
    allFilterLabel: string;
    proofPrefix: string;
    domains: SkillDomain[];
  };
  animation: {
    skip: string;
    scanning: string;
    layersUnit: string;
    tour: string;
    stopTour: string;
    replay: string;
    close: string;
    speedLabel: string;
  };
  contact: {
    sectionIndex: string;
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    email: string;
    copyLabel: string;
    copiedLabel: string;
    githubLabel: string;
    githubUrl: string;
    linkedinLabel: string;
    linkedinUrl: string;
    cvLabel: string;
    cvUrl: string;
    cvFilename: string;
    footerLine: string;
  };
}

const TRACCE_GEO_CODE = `// src/utils/geo.ts — Tracce PWA (11 tests unitaires Vitest)
export function haversine(
  lat1: number, lon1: number,
  lat2: number, lon2: number
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) ** 2;

  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

export function isValid(distanceM: number, accuracyM: number, radiusM: number) {
  if (accuracyM > 50) return { valid: false, reason: 'POOR_ACCURACY' as const };
  if (distanceM > radiusM) return { valid: false, reason: 'TOO_FAR' as const };
  return { valid: true };
}`;

export const CONTENT: Record<Locale, PortfolioContent> = {
  fr: {
    meta: {
      title: 'Meldi AHISSOU — Développeur Fullstack',
      description:
        "Portfolio de Meldi AHISSOU, développeur fullstack en Master à l'Université de Corse. Disponible pour un stage de fin d'études de 5 à 6 mois à partir de février 2027.",
    },
    nav: {
      brand: 'MELDI.',
      links: [
        { id: 'a-propos', label: 'À propos' },
        { id: 'projets', label: 'Projets' },
        { id: 'competences', label: 'Compétences' },
        { id: 'contact', label: 'Contact' },
      ],
      availability: 'Disponible : stage février 2027',
      menuLabel: 'Ouvrir le menu',
      closeMenuLabel: 'Fermer le menu',
      skipToContent: 'Aller au contenu principal',
    },
    hero: {
      wordmark: 'PORTFOLIO',
      greeting: 'Bonjour, je suis',
      name: 'MELDI.',
      role: 'Développeur Fullstack',
      hookParts: [
        { text: 'En ' },
        { text: 'Master Fullstack web & mobile', strong: true },
        { text: ' avec ' },
        { text: "3 ans d'expérience", strong: true },
        { text: ' en développement et support IT. Je recherche un ' },
        { text: "stage de fin d'études (5–6 mois)", strong: true },
        { text: ' dès février 2027.' },
      ],
      primaryCta: 'Me contacter',
      secondaryCta: 'Explorer les projets',
      portraitStatus: 'France · Master Fullstack',
      portraitAriaLabel: 'Avatar géométrique de Meldi AHISSOU',
      metrics: [
        { value: '3 ans', label: 'Expérience dev & IT', accent: true },
        { value: '5', label: 'Expériences en entreprise' },
        { value: '2', label: 'Langues (FR natif · EN pro)' },
      ],
      highlights: [
        {
          number: '01.',
          tag: 'FULLSTACK',
          title: 'Web & APIs robustes',
          description:
            'React, TypeScript, Angular, Python (FastAPI/Flask), Node.js, C#/.NET et Java — du schéma SQL jusqu’à l’interface.',
        },
        {
          number: '02.',
          tag: 'PWA & IA',
          title: 'Offline-First & Systèmes RAG',
          description:
            'Applications résilientes hors-ligne (Workbox, IndexedDB, GPS) et assistants IA évalués automatiquement (Tracce, Cafélune).',
        },
        {
          number: '03.',
          tag: 'AGILE & OPS',
          title: 'Pilotage Scrum & DevOps',
          description:
            'Pilotage Agile de projets ERP, support IT en entreprise, conteneurisation Docker, Kubernetes et observabilité Grafana.',
        },
      ],
      stackPreview: ['React', 'TypeScript', 'Python', 'C# / .NET', 'Docker', 'Kubernetes'],
    },
    about: {
      sectionIndex: '// 01.00 SEC_PROPOS',
      kicker: 'PARCOURS & PROFIL',
      title: 'Du Bénin à la Corse, du terrain au fullstack',
      paragraphs: [
        "J'ai forgé mes bases au Bénin pendant plus de trois ans d'expérience en entreprise : maintenance et support technique au Port Autonome de Cotonou, développement web et desktop chez ART CREATIVITY, administration Active Directory à la Société Générale Bénin, puis pilotage Agile d'un ERP chez BASIA et développement frontend hôtelier chez TATS-INT SARL.",
        "Depuis septembre 2024, je poursuis mon cursus en France à l'Université de Corse Pasquale Paoli (Licence informatique obtenue en 2025, actuellement en Master Développeur Fullstack web et mobile jusqu'en juillet 2027), en combinant ingénierie web, PWA hors-ligne, DevOps et IA appliquée.",
      ],
      quote:
        "« Trois ans entre le support terrain, le pilotage Scrum et le développement applicatif m'ont appris à livrer des logiciels fiables, testés et utiles aux équipes qui les exploitent. »",
      journeyBadges: [
        {
          step: '2018 – 2024',
          place: 'Bénin',
          detail: '5 expériences en entreprise (Cotonou & Abomey-Calavi)',
        },
        {
          step: '2024 – 2027',
          place: 'Corse · France',
          detail: 'Licence & Master Fullstack — Université de Corse',
        },
      ],
      timelineTitle: 'Expériences professionnelles',
      experiences: [
        {
          id: 'exp-tats',
          period: 'nov. 2023 – août 2024',
          role: 'Technicien supérieur développeur informatique',
          company: 'TATS-INT SARL',
          location: 'Cotonou, Bénin',
          bullets: [
            "Conception et développement du frontend d'une application web de gestion d'hôtel",
            "Conception et développement d'un utilitaire pour la comptabilité",
            'Helpdesk',
          ],
        },
        {
          id: 'exp-basia',
          period: 'août 2021 – nov. 2023',
          role: 'Chef de projet informatique junior',
          company: 'BASIA',
          location: 'Cotonou, Bénin',
          bullets: [
            'Pilotage de projets en méthodologie Agile (Scrum), de la conception au helpdesk',
            'ERP de gestion de stocks, facturation, simulation de paie et logistique portuaire (SQL Server)',
            'Modernisation du frontend vers Angular sur backend .NET Core',
          ],
        },
        {
          id: 'exp-sg',
          period: 'déc. 2020 – juil. 2021',
          role: 'Technicien support informatique',
          company: 'Société Générale Bénin',
          location: 'Cotonou, Bénin',
          bullets: [
            "Helpdesk, automatisation de tâches, gestion de l'annuaire Active Directory",
            "Élaboration de rapports d'activité",
            "Mise en place de réseaux informatiques et intégration d'ordinateurs au domaine de l'entreprise",
          ],
        },
        {
          id: 'exp-art',
          period: 'mars 2020 – juin 2020',
          role: "Développeur d'applications web et desktop",
          company: 'ART CREATIVITY',
          location: 'Abomey-Calavi, Bénin',
          bullets: [
            "Plateforme de suivi d'e-réputation et logiciel de gestion de menu de restaurant",
            "Traduction en anglais du site de présentation de l'Institut Universitaire MathFinEco",
          ],
        },
        {
          id: 'exp-pac',
          period: 'sept. 2018',
          role: 'Support technique informatique',
          company: 'Port Autonome de Cotonou',
          location: 'Cotonou, Bénin',
          bullets: ['Helpdesk, maintenance préventive et curative des équipements informatiques'],
        },
      ],
      educationTitle: 'Formation',
      education: [
        {
          period: 'sept. 2025 – juil. 2027',
          degree: 'Master Développeur Fullstack web et mobile',
          school: 'Université de Corse Pasquale Paoli',
          location: 'Corte, France',
        },
        {
          period: 'sept. 2024 – juin 2025',
          degree: 'Licence Sciences et Techniques, parcours informatique',
          school: 'Université de Corse Pasquale Paoli',
          location: 'Corte, France',
        },
      ],
      languagesTitle: 'Langues',
      languages: [
        { name: 'Français', level: 'Langue maternelle' },
        { name: 'Anglais', level: 'Compétence professionnelle complète' },
      ],
      interestsTitle: "Centres d'intérêt",
      interests: ['Natation', 'Football', 'Astronomie', 'Bourse'],
    },
    projects: {
      sectionIndex: '// 02.00 SEC_PROJETS',
      kicker: 'RÉALISATIONS SÉLECTIONNÉES',
      title: 'Projets phares',
      subtitle:
        'Un projet phare détaillé en profondeur suivi de trois réalisations couvrant IA/RAG, DevOps/SRE et backend sécurisé.',
      tabsHint: 'Sélectionnez un onglet pour inspecter le projet',
      featured: {
        badge: 'PWA HORS-LIGNE · PROJET SOLO',
        meta: 'React 19 · TypeScript · Vite · Workbox · Firebase',
        title: 'Tracce — Rallye photo géolocalisé en Corse (PWA)',
        summary:
          "Progressive Web App de rallye photo patrimonial sur Ajaccio, Bastia et Corte. Conçue pour fonctionner en zone blanche (montagne et sentiers littoraux), elle valide la présence réelle par GPS, compresse les clichés en WebP localement et synchronise la progression dès le retour du réseau.",
        liveUrl: 'https://tracce-corse.web.app/',
        liveLabel: 'Ouvrir la PWA',
        repoUrl: 'https://github.com/erwinn7/Tracce',
        repoLabel: 'Code sur GitHub',
        stats: [
          { value: '12', label: 'Quêtes vérifiées (OSM/Wikidata)' },
          { value: '≤ 50 m', label: 'Seuil de précision GPS' },
          { value: '11', label: 'Tests unitaires Vitest' },
          { value: '3', label: 'Territoires (Ajaccio, Bastia, Corte)' },
        ],
        stack: [
          'React 19',
          'TypeScript',
          'Vite',
          'Workbox PWA',
          'IndexedDB (idb)',
          'Leaflet',
          'Firebase Firestore',
          'Vitest',
        ],
        tabs: [
          {
            id: 'problem',
            label: 'Problème',
            kicker: '01 // CONTEXTE TERRAIN',
            title: 'Valider un parcours patrimonial sans dépendre du réseau',
            body: "Sur les sentiers et sites patrimoniaux corses, la couverture mobile est irrégulière. Une application classique échoue au moment critique : consultation de la carte, prise de photo ou validation du lieu. L'enjeu était double : offrir une expérience installable 100 % utilisable hors-ligne tout en empêchant la validation à distance grâce à un contrôle strict de la précision GPS.",
            points: [
              'Fonctionnement garanti sans réseau dès le premier chargement (App Shell + catalogue + médias)',
              'Rejet automatique si la précision du capteur GPS dépasse 50 m ou hors rayon cible',
              'Isolation totale du mode démo afin de ne jamais polluer le score réel ou Firestore',
            ],
          },
          {
            id: 'architecture',
            label: 'Architecture',
            kicker: '02 // CONCEPTION TECHNIQUE',
            title: 'App Shell Workbox, stockage IndexedDB et pré-rendu SEO',
            body: "L'application s'appuie sur Vite + vite-plugin-pwa (Workbox) en mode prompt pour contrôler les mises à jour. Les validations et photos compressées côté client en WebP (~150 Ko, orientation EXIF préservée via createImageBitmap) sont écrites d'abord dans IndexedDB (idb v3), puis synchronisées de manière différée vers Cloud Firestore sous authentification anonyme.",
            points: [
              'Persistance locale IndexedDB avec indicateur de synchronisation (« Synchronisé », « En attente », « Hors ligne »)',
              'Carte interactive Leaflet avec épingles des lieux visités et espace admin avec acquisition GPS',
              'Script build-seo.ts générant au build des pages HTML statiques (/villes/, /lieux/), JSON-LD, sitemap.xml et llms.txt',
            ],
          },
          {
            id: 'role',
            label: 'Mon rôle',
            kicker: '03 // RÉALISATION SOLO',
            title: 'De la spécification jusqu’au déploiement Firebase',
            body: "Réalisé intégralement seul dans le cadre du module M2 DWM (Développement PWA). J'ai conçu la structure des données, développé l'ensemble des composants React/TypeScript, rédigé la documentation technique (ARCHITECTURE.md, TESTS.md), couvert la logique géospatiale avec 11 tests Vitest et déployé l'application sur Firebase Hosting.",
            points: [
              'Modélisation du catalogue des 12 quêtes sourcées OpenStreetMap / Wikidata',
              'Logique pure de distance Haversine, seuils GPS et calcul de score testée unitairement',
              'Pipeline complet de build : vérification TypeScript, bundle PWA, génération SEO et déploiement',
            ],
          },
          {
            id: 'code',
            label: 'Code',
            kicker: '04 // EXTRAIT RÉEL',
            title: 'Calcul de distance Haversine et validation GPS stricte',
            body: 'Extrait authentique de src/utils/geo.ts : fonctions pures découplées de React et couvertes par 11 tests unitaires dans src/utils/geo.test.ts.',
            codeSnippet: {
              filename: 'src/utils/geo.ts',
              language: 'TypeScript',
              repoUrl: 'https://github.com/erwinn7/Tracce/blob/main/src/utils/geo.ts',
              code: TRACCE_GEO_CODE,
            },
          },
        ],
      },
      secondary: [
        {
          id: 'proj-cafelune',
          badge: 'IA & RAG // BINÔME',
          title: 'Cafélune — Assistant RAG & Évaluations',
          summary:
            'Assistante de support client RAG entièrement locale (Ollama) avec banc de mesure qualité et comparaison de prompts v1/v2 tracée dans Arize Phoenix.',
          bullets: [
            'Architecture C# / .NET 10 en 7 projets + interface Angular / TypeScript sous Docker Compose',
            'Embeddings bge-m3 (25 docs), génération llama3.2 et juge qwen2.5:7b sur 20 cas de test',
            'Gains mesurés v1 → v2 : défense injection 2/5 → 4/5, citations 0,12 → 0,75, règles métier 0,45 → 0,73',
          ],
          stack: ['C# / .NET 10', 'Angular', 'TypeScript', 'Docker', 'RAG / Ollama'],
          repoUrl: 'https://github.com/youneshimi/Embeddings-Evals-en-Csharp',
          repoLabel: 'Voir le dépôt',
        },
        {
          id: 'proj-health',
          badge: 'DEVOPS & SRE // GROUPE',
          title: 'Health Tracking Platform',
          summary:
            'Plateforme fullstack de suivi de santé dotée d’une chaîne DevOps/SRE complète : conteneurisation, Kubernetes, observabilité et infrastructure cloud.',
          bullets: [
            'Frontend React, API Node.js (Express) et MySQL conteneurisés avec Docker Compose et manifestes Kubernetes',
            'Stack d’observabilité Prometheus (métriques), Grafana (dashboards), Loki et Promtail (logs)',
            'Infrastructure AWS décrite en Terraform, CI/CD GitHub Actions et contribution aux tests (branche SCRUM-40)',
          ],
          stack: ['React', 'Express.js', 'MySQL', 'Kubernetes', 'Grafana', 'Terraform AWS'],
          repoUrl: 'https://github.com/youneshimi/health-tracking-project',
          repoLabel: 'Voir le dépôt',
        },
        {
          id: 'proj-maze',
          badge: 'FULLSTACK // SOLO',
          title: 'Maze Runner — PWA & Anti-triche',
          summary:
            'Jeu de labyrinthe 2D procédural installable en PWA avec brouillard de guerre, profils joueurs et validation anti-triche côté serveur.',
          bullets: [
            'Génération déterministe (PRNG Mulberry32) sur 4 difficultés (15×15 à 55×55), clavier + D-Pad mobile',
            'Validation serveur du chemin parcouru, de la récupération de clé et du temps avant classement Top 10',
            'API FastAPI, SQLAlchemy / SQLite, authentification JWT + bcrypt et synthèse audio Web Audio API',
          ],
          stack: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Canvas JS', 'PWA'],
          repoUrl: 'https://github.com/erwinn7/maze-runner',
          repoLabel: 'Voir le dépôt',
        },
      ],
    },
    skills: {
      sectionIndex: '// 03.00 SEC_MATRICE',
      kicker: 'INDEX TECHNIQUE VÉRIFIÉ',
      title: 'Matrice de compétences',
      subtitle:
        'Chaque compétence du CV est reliée à un projet réel ou à une expérience professionnelle qui en atteste la pratique.',
      allFilterLabel: 'Tous les domaines',
      proofPrefix: 'Preuve :',
      domains: [
        {
          id: 'dom-web',
          code: '#DOM-01',
          filterKey: 'web',
          title: 'Développement Web',
          summary: 'Interfaces modernes en TypeScript et backends API REST en Python, Node.js et Java.',
          skills: [
            { name: 'TypeScript & React', proofLabel: 'Tracce PWA & TATS-INT', href: '#projets' },
            { name: 'Angular', proofLabel: 'Cafélune & BASIA', href: '#proj-cafelune' },
            { name: 'Vue.js', proofLabel: 'Université de Corse', href: '#education' },
            {
              name: 'Node.js / Express.js',
              proofLabel: 'devops-todo-app',
              href: 'https://github.com/MhandAMRANE/devops-todo-app',
              external: true,
            },
            { name: 'Python (FastAPI, Flask)', proofLabel: 'Maze Runner & Fil Rouge', href: '#proj-maze' },
            {
              name: 'Java (Spring Boot)',
              proofLabel: 'test-moto-trip-app',
              href: 'https://github.com/erwinn7/test-moto-trip-app',
              external: true,
            },
          ],
        },
        {
          id: 'dom-db',
          code: '#DOM-02',
          filterKey: 'data',
          title: 'Bases de données',
          summary: 'Modélisation relationnelle, SQL avancé, PL/pgSQL, optimisation et NoSQL.',
          skills: [
            {
              name: 'PostgreSQL & PL/pgSQL',
              proofLabel: 'TP1 BD Projet',
              href: 'https://github.com/youneshimi/TP1_BD_Projet',
              external: true,
            },
            { name: 'MySQL', proofLabel: 'Health Tracking', href: '#proj-health' },
            { name: 'SQL Server', proofLabel: 'BASIA (ERP)', href: '#exp-basia' },
            { name: 'MongoDB', proofLabel: 'Université de Corse', href: '#education' },
          ],
        },
        {
          id: 'dom-devops',
          code: '#DOM-03',
          filterKey: 'devops',
          title: 'DevOps & Cloud',
          summary: 'Conteneurisation, orchestration, pipelines CI/CD et observabilité des services.',
          skills: [
            { name: 'Docker & Compose', proofLabel: 'Cafélune & Health', href: '#proj-health' },
            {
              name: 'Kubernetes',
              proofLabel: 'Health & cineK8s',
              href: 'https://github.com/erwinn7/cineK8s-Meldi-Ahissou',
              external: true,
            },
            { name: 'Grafana (+ Prometheus/Loki)', proofLabel: 'Health Tracking', href: '#proj-health' },
            {
              name: 'AWS (EC2 & Terraform)',
              proofLabel: 'm1meldinodeapp',
              href: 'https://github.com/erwinn7/m1meldinodeapp',
              external: true,
            },
          ],
        },
        {
          id: 'dom-desktop',
          code: '#DOM-04',
          filterKey: 'desktop',
          title: 'Desktop & Offline-First',
          summary: 'Applications métier desktop et architectures web résilientes sur le terrain.',
          skills: [
            { name: 'C# & .NET Core / .NET 10', proofLabel: 'Cafélune & BASIA', href: '#proj-cafelune' },
            {
              name: 'Java Desktop (Swing / JDBC)',
              proofLabel: 'Scontri (23 commits)',
              href: 'https://github.com/nde-arnauld/scontri',
              external: true,
            },
            { name: 'VB.NET', proofLabel: 'BASIA & ART', href: '#exp-basia' },
            { name: 'PWA (Workbox, IndexedDB)', proofLabel: 'Tracce PWA', href: '#projets' },
          ],
        },
        {
          id: 'dom-ai',
          code: '#DOM-05',
          filterKey: 'ai',
          title: 'IA & Qualité logicielle',
          summary: 'Systèmes RAG évalués, NLP appliqué et tests automatisés multi-niveaux.',
          skills: [
            { name: 'RAG, Embeddings & LLM Evals', proofLabel: 'Cafélune', href: '#proj-cafelune' },
            {
              name: 'NLP / API OpenAI',
              proofLabel: 'Dashboard Feedback',
              href: 'https://github.com/erwinn7/Dashboard-d-Analyse-de-Feedback-Client-',
              external: true,
            },
            { name: 'Tests Vitest', proofLabel: 'Tracce (11 tests)', href: '#projets' },
            {
              name: 'JUnit, Mockito & MockMvc',
              proofLabel: 'test-moto-trip-app',
              href: 'https://github.com/erwinn7/test-moto-trip-app',
              external: true,
            },
          ],
        },
        {
          id: 'dom-methods',
          code: '#DOM-06',
          filterKey: 'methods',
          title: 'Méthodes & Support IT',
          summary: 'Pilotage de projet Agile, architecture orientée objet et exploitation système.',
          skills: [
            { name: 'Méthodologie Scrum / Agile', proofLabel: 'BASIA (2 ans)', href: '#exp-basia' },
            {
              name: 'Design Patterns (MVC, DAO)',
              proofLabel: 'Scontri · Corse',
              href: 'https://github.com/nde-arnauld/scontri',
              external: true,
            },
            { name: 'Active Directory & Réseaux', proofLabel: 'Société Générale', href: '#exp-sg' },
            { name: 'Helpdesk & Maintenance IT', proofLabel: 'TATS-INT, SG & PAC', href: '#exp-tats' },
          ],
        },
      ],
    },
    animation: {
      skip: "Passer l'animation",
      scanning: 'Analyse de la page…',
      layersUnit: 'calques',
      tour: 'Visite guidée',
      stopTour: 'Stop',
      replay: 'Rejouer',
      close: 'Fermer la barre',
      speedLabel: 'Vitesse',
    },
    contact: {
      sectionIndex: '// 04.00 SEC_CONTACT',
      kicker: 'CONTACT DIRECT',
      titleLine1: 'Construisons votre prochain',
      titleLine2: 'projet ensemble.',
      subtitle:
        "Disponible pour un stage de fin d'études de 5 à 6 mois à partir de février 2027 en développement fullstack web, mobile ou IA. Basé en France.",
      email: 'ahissouanselme14@gmail.com',
      copyLabel: "Copier l'e-mail",
      copiedLabel: 'E-mail copié',
      githubLabel: 'github.com/erwinn7',
      githubUrl: 'https://github.com/erwinn7',
      linkedinLabel: 'linkedin.com/in/meldi-ahissou',
      linkedinUrl: 'https://www.linkedin.com/in/meldi-ahissou',
      cvLabel: 'Télécharger le CV (PDF)',
      cvUrl: `${import.meta.env.BASE_URL}CV-Meldi-AHISSOU.pdf`,
      cvFilename: 'CV-Meldi-AHISSOU.pdf',
      footerLine: '© 2026 Meldi AHISSOU · France · Stage fin d’études février 2027',
    },
  },
  en: {
    meta: {
      title: 'Meldi AHISSOU — Fullstack Developer',
      description:
        "Portfolio of Meldi AHISSOU, Fullstack Master's student at the University of Corsica with 3 years of industry experience. Seeking a 5–6 month internship from February 2027.",
    },
    nav: {
      brand: 'MELDI.',
      links: [
        { id: 'a-propos', label: 'About' },
        { id: 'projets', label: 'Projects' },
        { id: 'competences', label: 'Skills' },
        { id: 'contact', label: 'Contact' },
      ],
      availability: 'Available: Feb 2027 internship',
      menuLabel: 'Open menu',
      closeMenuLabel: 'Close menu',
      skipToContent: 'Skip to main content',
    },
    hero: {
      wordmark: 'PORTFOLIO',
      greeting: "Hello, I'm",
      name: 'MELDI.',
      role: 'Fullstack Developer',
      hookParts: [
        { text: 'Pursuing a ' },
        { text: 'Fullstack Web & Mobile Master’s', strong: true },
        { text: ' with ' },
        { text: '3 years of experience', strong: true },
        { text: ' in software engineering and IT support. Seeking a ' },
        { text: '5–6 month graduation internship', strong: true },
        { text: ' starting February 2027.' },
      ],
      primaryCta: 'Get in touch',
      secondaryCta: 'Explore projects',
      portraitStatus: 'France · Fullstack MSc',
      portraitAriaLabel: 'Geometric avatar of Meldi AHISSOU',
      metrics: [
        { value: '3 yrs', label: 'Dev & IT experience', accent: true },
        { value: '5', label: 'Industry roles' },
        { value: '2', label: 'Languages (Native FR · Pro EN)' },
      ],
      highlights: [
        {
          number: '01.',
          tag: 'FULLSTACK',
          title: 'Web & Reliable APIs',
          description:
            'React, TypeScript, Angular, Python (FastAPI/Flask), Node.js, C#/.NET and Java — from SQL schema to responsive UI.',
        },
        {
          number: '02.',
          tag: 'PWA & AI',
          title: 'Offline-First & RAG Systems',
          description:
            'Resilient offline web apps (Workbox, IndexedDB, GPS) and automatically evaluated RAG assistants (Tracce, Cafélune).',
        },
        {
          number: '03.',
          tag: 'AGILE & OPS',
          title: 'Scrum Delivery & DevOps',
          description:
            'Agile ERP delivery, enterprise IT support, Docker containerization, Kubernetes orchestration and Grafana observability.',
        },
      ],
      stackPreview: ['React', 'TypeScript', 'Python', 'C# / .NET', 'Docker', 'Kubernetes'],
    },
    about: {
      sectionIndex: '// 01.00 SEC_ABOUT',
      kicker: 'BACKGROUND & PROFILE',
      title: 'From Benin to Corsica, IT operations to fullstack',
      paragraphs: [
        'I built my foundations in Benin across more than three years of industry experience: hardware maintenance at the Autonomous Port of Cotonou, web and desktop apps at ART CREATIVITY, Active Directory and network operations at Société Générale Bénin, Agile ERP project delivery at BASIA, and hotel web frontend engineering at TATS-INT SARL.',
        'Since September 2024, I have continued my studies in France at the University of Corsica Pasquale Paoli (BSc in Computer Science completed in 2025, currently in the Fullstack Web & Mobile Master’s program graduating in July 2027), focusing on web engineering, offline-first PWAs, DevOps and applied AI.',
      ],
      quote:
        '“Three years spanning IT support, Scrum delivery and application engineering taught me to ship reliable, tested software built for the people who rely on it.”',
      journeyBadges: [
        {
          step: '2018 – 2024',
          place: 'Benin',
          detail: '5 industry experiences (Cotonou & Abomey-Calavi)',
        },
        {
          step: '2024 – 2027',
          place: 'Corsica · France',
          detail: 'BSc & Fullstack Master’s — University of Corsica',
        },
      ],
      timelineTitle: 'Work experience',
      experiences: [
        {
          id: 'exp-tats',
          period: 'Nov 2023 – Aug 2024',
          role: 'Senior Software Developer Technician',
          company: 'TATS-INT SARL',
          location: 'Cotonou, Benin',
          bullets: [
            'Designed and developed the frontend of a hotel management web application',
            'Designed and developed an internal accounting utility',
            'Helpdesk support',
          ],
        },
        {
          id: 'exp-basia',
          period: 'Aug 2021 – Nov 2023',
          role: 'Junior IT Project Manager',
          company: 'BASIA',
          location: 'Cotonou, Benin',
          bullets: [
            'Managed projects with Agile (Scrum) methodology, from design through helpdesk',
            'ERP modules for inventory, invoicing, payroll simulation and port logistics (SQL Server)',
            'Frontend modernization to Angular backed by .NET Core',
          ],
        },
        {
          id: 'exp-sg',
          period: 'Dec 2020 – Jul 2021',
          role: 'IT Support Technician',
          company: 'Société Générale Bénin',
          location: 'Cotonou, Benin',
          bullets: [
            'Helpdesk, task automation and Active Directory administration',
            'Activity reporting',
            'Network setup and workstation domain enrollment',
          ],
        },
        {
          id: 'exp-art',
          period: 'Mar 2020 – Jun 2020',
          role: 'Web & Desktop Application Developer',
          company: 'ART CREATIVITY',
          location: 'Abomey-Calavi, Benin',
          bullets: [
            'E-reputation monitoring platform and restaurant menu management desktop software',
            'English translation of the MathFinEco University Institute showcase website',
          ],
        },
        {
          id: 'exp-pac',
          period: 'Sep 2018',
          role: 'IT Technical Support',
          company: 'Port Autonome de Cotonou',
          location: 'Cotonou, Benin',
          bullets: ['Helpdesk, preventive and corrective maintenance of IT equipment'],
        },
      ],
      educationTitle: 'Education',
      education: [
        {
          period: 'Sep 2025 – Jul 2027',
          degree: 'Master’s in Fullstack Web & Mobile Development',
          school: 'University of Corsica Pasquale Paoli',
          location: 'Corte, France',
        },
        {
          period: 'Sep 2024 – Jun 2025',
          degree: 'BSc in Science & Technology, Computer Science track',
          school: 'University of Corsica Pasquale Paoli',
          location: 'Corte, France',
        },
      ],
      languagesTitle: 'Languages',
      languages: [
        { name: 'French', level: 'Native language' },
        { name: 'English', level: 'Full professional proficiency' },
      ],
      interestsTitle: 'Interests',
      interests: ['Swimming', 'Football', 'Astronomy', 'Stock Market'],
    },
    projects: {
      sectionIndex: '// 02.00 SEC_PROJECTS',
      kicker: 'SELECTED WORK',
      title: 'Featured Projects',
      subtitle:
        'One flagship deep-dive with technical tabs, followed by three projects spanning RAG/AI evaluation, DevOps/SRE and server-verified fullstack systems.',
      tabsHint: 'Select a tab to inspect implementation details',
      featured: {
        badge: 'OFFLINE-FIRST PWA · SOLO PROJECT',
        meta: 'React 19 · TypeScript · Vite · Workbox · Firebase',
        title: 'Tracce — Geolocated Photo Rally in Corsica (PWA)',
        summary:
          'Offline-first Progressive Web App for a heritage photo rally across Ajaccio, Bastia and Corte. Built for dead zones (mountains and coastal trails), it enforces real GPS presence, compresses photos to WebP on-device and syncs progress once back online.',
        liveUrl: 'https://tracce-corse.web.app/',
        liveLabel: 'Open live PWA',
        repoUrl: 'https://github.com/erwinn7/Tracce',
        repoLabel: 'GitHub repo',
        stats: [
          { value: '12', label: 'Verified quests (OSM/Wikidata)' },
          { value: '≤ 50 m', label: 'GPS accuracy threshold' },
          { value: '11', label: 'Vitest unit tests' },
          { value: '3', label: 'Cities (Ajaccio, Bastia, Corte)' },
        ],
        stack: [
          'React 19',
          'TypeScript',
          'Vite',
          'Workbox PWA',
          'IndexedDB (idb)',
          'Leaflet',
          'Firebase Firestore',
          'Vitest',
        ],
        tabs: [
          {
            id: 'problem',
            label: 'Problem',
            kicker: '01 // FIELD CONSTRAINTS',
            title: 'Verifying real-world visits without relying on cellular coverage',
            body: 'Corsican mountain trails and coastal heritage sites frequently lack mobile reception. A standard web app breaks right when users inspect the map, capture a photo or submit a checkpoint. The goal was an installable PWA that works completely offline while preventing remote spoofing through strict GPS accuracy checks.',
            points: [
              'Full offline operation after first visit (App Shell, 12-quest catalog and media precached)',
              'Automatic rejection when GPS sensor accuracy exceeds 50 m or distance exceeds target radius',
              'Demo simulation mode strictly isolated from real scores, IndexedDB and Firestore',
            ],
          },
          {
            id: 'architecture',
            label: 'Architecture',
            kicker: '02 // TECHNICAL DESIGN',
            title: 'Workbox App Shell, IndexedDB persistence and static SEO build',
            body: 'Powered by Vite and vite-plugin-pwa (Workbox) with prompt-based updates. Captures are resized and compressed client-side to ~150 KB WebP (preserving EXIF orientation via createImageBitmap), persisted locally in IndexedDB (idb v3), and asynchronously synced to Cloud Firestore using Anonymous Auth.',
            points: [
              'Local-first IndexedDB state with live sync status indicator (Synced, Pending, Offline)',
              'Interactive Leaflet map with visited pins plus an admin view with one-click GPS capture',
              'Custom build-seo.ts script pre-rendering static /villes/ & /lieux/ HTML pages, JSON-LD, sitemap.xml and llms.txt',
            ],
          },
          {
            id: 'role',
            label: 'My Role',
            kicker: '03 // SOLO OWNERSHIP',
            title: 'End-to-end engineering from spec to Firebase Hosting',
            body: 'Built solo for the M2 DWM PWA module. I designed the data model, built all React/TypeScript views, wrote the technical documentation (ARCHITECTURE.md, TESTS.md), covered geospatial validation with 11 Vitest unit tests and shipped the production build to Firebase Hosting.',
            points: [
              'Curated the 12-quest dataset sourced from OpenStreetMap and Wikidata',
              'Implemented pure Haversine distance, GPS thresholds and deduplicated scoring tested with Vitest',
              'Automated build pipeline: TypeScript check, Workbox bundle, static SEO generation and deploy',
            ],
          },
          {
            id: 'code',
            label: 'Code',
            kicker: '04 // REAL EXCERPT',
            title: 'Haversine distance & strict GPS validation',
            body: 'Verbatim excerpt from src/utils/geo.ts: pure business logic decoupled from React UI and verified by 11 unit tests in src/utils/geo.test.ts.',
            codeSnippet: {
              filename: 'src/utils/geo.ts',
              language: 'TypeScript',
              repoUrl: 'https://github.com/erwinn7/Tracce/blob/main/src/utils/geo.ts',
              code: TRACCE_GEO_CODE,
            },
          },
        ],
      },
      secondary: [
        {
          id: 'proj-cafelune',
          badge: 'AI & RAG // PAIR PROJECT',
          title: 'Cafélune — RAG Assistant & LLM Evals',
          summary:
            'Fully local RAG customer-support assistant (Ollama) paired with an automated evaluation harness comparing prompt versions v1 vs v2 in Arize Phoenix.',
          bullets: [
            '7-project C# / .NET 10 solution + Angular / TypeScript UI orchestrated via Docker Compose',
            'bge-m3 embeddings (25 docs), llama3.2 generation and qwen2.5:7b LLM judge over 20 golden test cases',
            'Measured v1 → v2 gains: prompt-injection defense 2/5 → 4/5, citations 0.12 → 0.75, business rules 0.45 → 0.73',
          ],
          stack: ['C# / .NET 10', 'Angular', 'TypeScript', 'Docker', 'RAG / Ollama'],
          repoUrl: 'https://github.com/youneshimi/Embeddings-Evals-en-Csharp',
          repoLabel: 'View repository',
        },
        {
          id: 'proj-health',
          badge: 'DEVOPS & SRE // TEAM',
          title: 'Health Tracking Platform',
          summary:
            'Fullstack health tracking web application backed by a complete DevOps/SRE pipeline: containerization, Kubernetes, observability and IaC.',
          bullets: [
            'React frontend, Node.js (Express) API and MySQL packaged with Docker Compose and Kubernetes manifests',
            'Observability stack featuring Prometheus metrics, Grafana dashboards, Loki and Promtail log aggregation',
            'AWS infrastructure defined with Terraform, GitHub Actions CI/CD and test/integration work (SCRUM-40)',
          ],
          stack: ['React', 'Express.js', 'MySQL', 'Kubernetes', 'Grafana', 'Terraform AWS'],
          repoUrl: 'https://github.com/youneshimi/health-tracking-project',
          repoLabel: 'View repository',
        },
        {
          id: 'proj-maze',
          badge: 'FULLSTACK // SOLO',
          title: 'Maze Runner — PWA & Anti-Cheat',
          summary:
            'Procedural 2D maze game installable as a PWA featuring fog of war, player profiles and server-side anti-cheat verification.',
          bullets: [
            'Deterministic generation (Mulberry32 PRNG) across 4 difficulties (15×15 to 55×55), keyboard + touch D-Pad',
            'Server-side anti-cheat verifying path legality, key pickup and elapsed time before Top 10 ranking',
            'FastAPI backend, SQLAlchemy / SQLite, JWT + bcrypt auth and Web Audio API sound synthesis',
          ],
          stack: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Canvas JS', 'PWA'],
          repoUrl: 'https://github.com/erwinn7/maze-runner',
          repoLabel: 'View repository',
        },
      ],
    },
    skills: {
      sectionIndex: '// 03.00 SEC_MATRIX',
      kicker: 'VERIFIED TECHNICAL INDEX',
      title: 'Skills Matrix',
      subtitle:
        'Every skill listed on my resume links directly to a real project or industry role proving hands-on use.',
      allFilterLabel: 'All domains',
      proofPrefix: 'Proof:',
      domains: [
        {
          id: 'dom-web',
          code: '#DOM-01',
          filterKey: 'web',
          title: 'Web Development',
          summary: 'Modern TypeScript frontends and REST APIs in Python, Node.js and Java.',
          skills: [
            { name: 'TypeScript & React', proofLabel: 'Tracce PWA & TATS-INT', href: '#projets' },
            { name: 'Angular', proofLabel: 'Cafélune & BASIA', href: '#proj-cafelune' },
            { name: 'Vue.js', proofLabel: 'University of Corsica', href: '#education' },
            {
              name: 'Node.js / Express.js',
              proofLabel: 'devops-todo-app',
              href: 'https://github.com/MhandAMRANE/devops-todo-app',
              external: true,
            },
            { name: 'Python (FastAPI, Flask)', proofLabel: 'Maze Runner & Fil Rouge', href: '#proj-maze' },
            {
              name: 'Java (Spring Boot)',
              proofLabel: 'test-moto-trip-app',
              href: 'https://github.com/erwinn7/test-moto-trip-app',
              external: true,
            },
          ],
        },
        {
          id: 'dom-db',
          code: '#DOM-02',
          filterKey: 'data',
          title: 'Databases',
          summary: 'Relational modeling, advanced SQL, PL/pgSQL, query tuning and NoSQL.',
          skills: [
            {
              name: 'PostgreSQL & PL/pgSQL',
              proofLabel: 'TP1 BD Project',
              href: 'https://github.com/youneshimi/TP1_BD_Projet',
              external: true,
            },
            { name: 'MySQL', proofLabel: 'Health Tracking', href: '#proj-health' },
            { name: 'SQL Server', proofLabel: 'BASIA (ERP)', href: '#exp-basia' },
            { name: 'MongoDB', proofLabel: 'University of Corsica', href: '#education' },
          ],
        },
        {
          id: 'dom-devops',
          code: '#DOM-03',
          filterKey: 'devops',
          title: 'DevOps & Cloud',
          summary: 'Containerization, orchestration, CI/CD pipelines and service observability.',
          skills: [
            { name: 'Docker & Compose', proofLabel: 'Cafélune & Health', href: '#proj-health' },
            {
              name: 'Kubernetes',
              proofLabel: 'Health & cineK8s',
              href: 'https://github.com/erwinn7/cineK8s-Meldi-Ahissou',
              external: true,
            },
            { name: 'Grafana (+ Prometheus/Loki)', proofLabel: 'Health Tracking', href: '#proj-health' },
            {
              name: 'AWS (EC2 & Terraform)',
              proofLabel: 'm1meldinodeapp',
              href: 'https://github.com/erwinn7/m1meldinodeapp',
              external: true,
            },
          ],
        },
        {
          id: 'dom-desktop',
          code: '#DOM-04',
          filterKey: 'desktop',
          title: 'Desktop & Offline-First',
          summary: 'Business desktop software and field-ready offline web architectures.',
          skills: [
            { name: 'C# & .NET Core / .NET 10', proofLabel: 'Cafélune & BASIA', href: '#proj-cafelune' },
            {
              name: 'Java Desktop (Swing / JDBC)',
              proofLabel: 'Scontri (23 commits)',
              href: 'https://github.com/nde-arnauld/scontri',
              external: true,
            },
            { name: 'VB.NET', proofLabel: 'BASIA & ART', href: '#exp-basia' },
            { name: 'PWA (Workbox, IndexedDB)', proofLabel: 'Tracce PWA', href: '#projets' },
          ],
        },
        {
          id: 'dom-ai',
          code: '#DOM-05',
          filterKey: 'ai',
          title: 'AI & Software Quality',
          summary: 'Evaluated RAG pipelines, applied NLP and multi-layer automated testing.',
          skills: [
            { name: 'RAG, Embeddings & LLM Evals', proofLabel: 'Cafélune', href: '#proj-cafelune' },
            {
              name: 'NLP / OpenAI API',
              proofLabel: 'Feedback Dashboard',
              href: 'https://github.com/erwinn7/Dashboard-d-Analyse-de-Feedback-Client-',
              external: true,
            },
            { name: 'Vitest Testing', proofLabel: 'Tracce (11 tests)', href: '#projets' },
            {
              name: 'JUnit, Mockito & MockMvc',
              proofLabel: 'test-moto-trip-app',
              href: 'https://github.com/erwinn7/test-moto-trip-app',
              external: true,
            },
          ],
        },
        {
          id: 'dom-methods',
          code: '#DOM-06',
          filterKey: 'methods',
          title: 'Methods & IT Support',
          summary: 'Agile project management, object-oriented architecture and IT operations.',
          skills: [
            { name: 'Scrum / Agile Delivery', proofLabel: 'BASIA (2 years)', href: '#exp-basia' },
            {
              name: 'Design Patterns (MVC, DAO)',
              proofLabel: 'Scontri · Corsica',
              href: 'https://github.com/nde-arnauld/scontri',
              external: true,
            },
            { name: 'Active Directory & Networks', proofLabel: 'Société Générale', href: '#exp-sg' },
            { name: 'Helpdesk & IT Maintenance', proofLabel: 'TATS-INT, SG & PAC', href: '#exp-tats' },
          ],
        },
      ],
    },
    animation: {
      skip: 'Skip animation',
      scanning: 'Scanning page…',
      layersUnit: 'layers',
      tour: 'Guided tour',
      stopTour: 'Stop',
      replay: 'Replay',
      close: 'Close control bar',
      speedLabel: 'Speed',
    },
    contact: {
      sectionIndex: '// 04.00 SEC_CONTACT',
      kicker: 'DIRECT CONNECT',
      titleLine1: "Let's build your next",
      titleLine2: 'product together.',
      subtitle:
        'Available for a 5–6 month graduation internship starting February 2027 in fullstack web, mobile or AI engineering. Based in France.',
      email: 'ahissouanselme14@gmail.com',
      copyLabel: 'Copy Email Address',
      copiedLabel: 'Email Copied',
      githubLabel: 'github.com/erwinn7',
      githubUrl: 'https://github.com/erwinn7',
      linkedinLabel: 'linkedin.com/in/meldi-ahissou',
      linkedinUrl: 'https://www.linkedin.com/in/meldi-ahissou',
      cvLabel: 'Download Resume (PDF)',
      cvUrl: `${import.meta.env.BASE_URL}CV-Meldi-AHISSOU.pdf`,
      cvFilename: 'CV-Meldi-AHISSOU.pdf',
      footerLine: '© 2026 Meldi AHISSOU · France · Graduation Internship Feb 2027',
    },
  },
};
