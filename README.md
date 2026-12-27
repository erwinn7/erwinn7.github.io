# Portfolio — Meldi AHISSOU

Portfolio web statique de **Meldi AHISSOU** (Développeur Fullstack, Master à l'Université de Corse, disponible pour un stage de fin d'études de 5 à 6 mois à partir de février 2027).

La page se construit sous les yeux du visiteur via une nuée de curseurs colorés façon édition collaborative : intro courte (≤ 4 s), cadres de sélection bleus (`#0D99FF`) avec poignées et dimensions réelles, barre de contrôle avec visite guidée et regroupement en sourire en bas de page.

---

## Stack technique

- **Framework** : React 19, TypeScript, Vite 6
- **Styles** : Tailwind CSS v4, palette sombre à accent violet doux (`#6D42E5` / `#9D7BFF`), bleu vif (`#0D99FF`) réservé aux cadres de sélection
- **Animations** : Motion (`motion/react`) + **un seul `<canvas>`** pour tous les curseurs, croix, cadres de sélection et le sourire final
- **Tests E2E** : Playwright (vérification à `375 px`, `768 px` et `1440 px`)

---

## Fonctionnalités & garanties

- **Bilingue FR / EN** : tout le contenu est centralisé dans [`src/content.ts`](src/content.ts) avec sélecteur de langue persistant.
- **Contenu vérifié** :
  - **Tracce (PWA)** en projet phare à 4 onglets (`Problème`, `Architecture`, `Mon rôle`, `Code` issu de `src/utils/geo.ts`).
  - **Cafélune (RAG & Évals C#/.NET + Angular)**, **Health Tracking Platform (DevOps/SRE, K8s, Grafana, Terraform AWS)** et **Maze Runner (FastAPI, anti-triche serveur, PWA)**.
  - **Matrice de compétences** filtrable où chaque compétence renvoie vers un projet ou une expérience professionnelle.
- **Confidentialité** : aucun numéro de téléphone n'est présent dans le code ni dans [`public/CV-Meldi-AHISSOU.pdf`](public/CV-Meldi-AHISSOU.pdf).
- **Accessibilité & performance** :
  - Tout le texte est présent dans le DOM dès le chargement (l'animation ne fait que le révéler).
  - Bouton **« Passer l'animation »** visible dès la première seconde ; intro jouée une seule fois par session (`sessionStorage`).
  - `prefers-reduced-motion: reduce` : aucune animation, page complète immédiate.
  - Mobile (`375 px`) : 6 curseurs maximum, zéro défilement horizontal.
  - Aucun son.

---

## Développement local

```bash
npm install
npm run dev
```

Le site est accessible sur `http://localhost:5173/`.

### Autres commandes

```bash
npm run build      # Vérification TypeScript + build de production dans dist/
npm run preview    # Prévisualisation du build de production
npm run test:e2e   # Suite Playwright (375, 768 et 1440 px)
```

---

## Mettre à jour le contenu ou ajouter une photo

- **Textes FR / EN, projets, expériences, compétences** : modifier [`src/content.ts`](src/content.ts).
- **Remplacer l'avatar géométrique par une photo** : placer la photo dans `public/photo.jpg` puis remplacer le bloc `<svg>` dans [`src/components/Hero.tsx`](src/components/Hero.tsx) par `<img src={`${import.meta.env.BASE_URL}photo.jpg`} alt="Meldi AHISSOU" className="h-full w-full object-cover" />`.

---

## Déploiement gratuit

Le projet est prêt pour **GitHub Pages** (gratuit et automatique à chaque `git push`) et pour **Vercel**.

### Option 1 — GitHub Pages (recommandé, 100 % gratuit)

1. Créer un dépôt public sur GitHub nommé **`erwinn7.github.io`** (pour obtenir l'adresse courte `https://erwinn7.github.io/`) — ou n'importe quel autre nom comme `mon-portfolio` (`https://erwinn7.github.io/mon-portfolio/`).
2. Pousser le projet :
   ```bash
   git remote add origin https://github.com/erwinn7/erwinn7.github.io.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Build and deployment → Source : `GitHub Actions`**.
4. Le workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) compile et met le site en ligne automatiquement (~1 min).

### Option 2 — Vercel (gratuit, sans configuration)

1. Pousser le dépôt sur GitHub (public ou privé).
2. Aller sur [vercel.com/new](https://vercel.com/new), importer le dépôt et cliquer sur **Deploy** (`vercel.json` est déjà configuré).
