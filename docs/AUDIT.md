# Étape 1 : audit du portfolio

*Audit réalisé le 27/12/2026. Sources : `reference/portfolio.mp4` (70 images extraites), `reference/CV.pdf`, les 19 dépôts publics de `erwinn7` (clonés avec tout leur historique).*

> [!NOTE]
> `ffmpeg` et `gh` ne sont pas installés sur la machine. J'ai extrait les images avec AVFoundation (outil natif de macOS) au rythme demandé : 2 images/s sur 0–12 s, puis 1 image/s jusqu'à 57 s. J'ai lu les dépôts via l'API publique de GitHub et `git clone` : **seuls les dépôts publics sont visibles**. `reference/photo.jpg` est absent.

---

## 1. Ce que montre la vidéo (structure à reprendre, sans aucun contenu)

| Moment | Ce qu'on voit |
|---|---|
| 0–2 s | Écran noir avec halo rouge sombre. Une vingtaine de curseurs colorés partent en grappes, tournent autour d'un logo central, puis convergent. La barre du bas affiche « Scanning page… ». |
| 2–3 s | Fond gris en mode maquette : cadres de sélection bleus avec poignées et étiquettes de dimensions (`138 × 56`, `1342 × 160`…), croix blanches, texte en cours de frappe. |
| 3–6 s | Le hero apparaît : nav en pilule centrée, « PORTFOLIO » géant en contour rouge, mention manuscrite, nom sur bloc rouge, rôle en monospace précédé d'un point rouge, accroche avec mots en gras, 2 boutons, 3 chiffres en bas, portrait sur aplat rouge avec étiquette, colonne de droite « 01 / 02 / 03 ». |
| 7–15 s | Section À propos : petite étiquette rouge en capitales monospace, grand titre sans-serif, paragraphes tapés dans des cadres bleus, citation avec filet rouge, liste numérotée à droite. |
| 15–35 s | Projets : grande carte à bordure fine, 4 chiffres, onglets (couches) avec panneau de détail, puis 3 cartes plus petites avec étiquettes rouges et badges techno. |
| 35–47 s | Matrice : titre, filtres en pastilles, grille de cartes numérotées. |
| 47–57 s | Contact centré : étiquette, titre sur 2 lignes, e-mail + bouton rouge « Copier », liens. Les curseurs se regroupent en sourire à droite. La barre affiche « reconstruit par N agents en X s » avec un bouton « Rejouer ». |

Barre de contrôle (en bas, au centre) : pastilles de couleur des curseurs, « N agents », « n / 252 calques » avec une barre de progression, « Touring », « 1x », un bouton son et « × ». **Le bouton son ne sera pas repris** (consigne : aucun son).

---

## 2. Tableau des dépôts

Part de travail calculée à partir de `git shortlog` (tous les e-mails `Erwinn7`, `Erwinn` et `Meldi` sont regroupés).

| Dépôt | Ce que fait vraiment le code | Stack | Ma part | État | Démo |
|---|---|---|---|---|---|
| **Tracce** | PWA de rallye photo géolocalisé en Corse (Ajaccio, Bastia, Corte), 12 quêtes. Validation GPS par Haversine (rejet si précision > 50 m), fonctionne hors ligne (Workbox + IndexedDB), photo compressée en WebP côté client, synchronisation différée vers Firestore (auth anonyme), espace admin, pages SEO statiques générées au build. Projet du cours M2 DWM. | React 19, TypeScript, Vite, vite-plugin-pwa/Workbox, idb, Firebase (Hosting, Firestore, Auth), Leaflet, Sharp, Vitest | **Solo** (23/23 commits, tous datés du 12/10/2026) | **Fonctionne** : le site répond (HTTP 200 sur tracce-corse.web.app), 11 tests unitaires sur `geo.ts`, docs ARCHITECTURE et TESTS | **Oui, en ligne** |
| **Tracce-app-android** | Version Android native de Tracce : carte, radar de proximité (service), validation par photo, Room v2 avec migration, synchronisation Firestore (outbox + WorkManager), mode admin, plusieurs profils, état conservé après rotation ou arrêt du processus. 38 fichiers Kotlin, environ 6 600 lignes. | Kotlin, Jetpack Compose, Room, WorkManager, Firebase, Leaflet (WebView) | **Solo** (1 commit) | **Complet d'après le code**, APK fourni (`apk/Tracce-v1.apk`). Je ne l'ai pas compilé | APK à télécharger, captures |
| **HTATSINT_client** | Frontend d'une application de gestion d'hôtel : chambres et types, clients (particuliers et entreprises), occupations, réservations et validation, factures, règlements, éditions PDF, connexion avec JWT. Basé sur le template Argon Dashboard. | React (CRA), reactstrap, axios, Chart.js | **Binôme** : 116 commits sur 194 (gerub : 78), de nov. 2023 à sept. 2024 | **Frontend seul** : le backend n'est pas dans le dépôt et l'API pointe vers une URL ngrok expirée | Non, sans le backend. Captures uniquement |
| **maze-runner** | Jeu de labyrinthe procédural (PRNG Mulberry32), 4 niveaux, brouillard de guerre, anti-triche côté serveur (chemin, clé, temps), classement Top 10, profils et badges, PWA. | Python, FastAPI, SQLAlchemy, SQLite, JS (canvas), Web Audio | **Solo** (2 commits, dont un premier très gros) | Code complet, aucun test. Non déployé | Possible, mais il faut un hébergement Python |
| **cineK8s-Meldi-Ahissou** | Examen Kubernetes : 2 microservices Spring Boot fournis par l'enseignant. Mon travail : 2 Dockerfiles, docker-compose, manifestes K8s (namespace, ConfigMap, Deployments, Services, Ingress), debug d'un déploiement cassé, `reponses.md` (391 lignes), scripts de test. | Docker, Docker Compose, Kubernetes (Minikube), Java/Spring Boot (fourni) | **Exercice sur dépôt fourni** (fork) : 8 commits sur 12 | Parties 1 à 7 + bonus terminés | Non (Minikube). Code et réponses |
| **Cybercool_M1DFS_DE_UC** | Simulation pédagogique de phishing (faux portail Wi-Fi), page d'avertissement, tableau de stats et chronologie. Ne compte que des événements (vérifie seulement si l'identifiant ressemble à un n° étudiant). | FastAPI, Supabase, slowapi, HTML/CSS/JS | **Groupe** (5 contributeurs) : 14 commits sur 59 (contrôle du mot de passe côté front, liens) | API Render injoignable aujourd'hui | Non |
| **Dashboard-d-Analyse-de-Feedback-Client-** | Tableau de bord Streamlit : importe un CSV d'avis clients, l'API OpenAI en extrait le sentiment et les thèmes, graphiques Plotly. Journal de bord tenu. | Python, Streamlit, OpenAI, pandas, Plotly | **Solo** (5 commits) | Fonctionne avec une clé OpenAI | Possible (Streamlit Cloud), mais clé payante |
| **m1meldinodeapp** | Mini-app Express conteneurisée + pipeline GitHub Actions : build, push sur GHCR, déploiement SSH sur AWS EC2. | Node/Express, Docker, GitHub Actions, GHCR, AWS EC2 | **Solo** (20 commits) | Pipeline écrit, mais l'étape « test » se limite à `ls -lah` | Non |
| **test-moto-trip-app** | Exercice de tests : règles métier MotoTrip (capacité, premium, points), tests unitaires, MockMvc, intégration repository, E2E, test de concurrence (bonus). | Java, Spring Boot, JUnit, MockMvc | **Solo** (1 commit) | Complet d'après le code (non exécuté) | Non. Code |
| **fil_rouge2** | Backend e-commerce de groupe. | Node/Express, Prisma, PostgreSQL, Docker | **Groupe** : 3 commits sur 19 (init de l'archi, guide backend, Dockerfile). Le message « frontend next ok » ne correspond à aucun frontend dans le dépôt | Backend fait par les autres | Non |
| **M1DWM_filRouge_uniCorse** | E-commerce Flask : produits, utilisateurs, rôles, connexion, panier, recherche, TVA. | Python, Flask, MySQL, Jinja | **Groupe** : 13 commits sur 23 (la v1) | Fonctionne en local avec MySQL | Non |
| **M1DWM_filRouge_uniCorse_MVC** | Version Django (auth + produits), migration vers MySQL. Premier commit : « récupération du code de Habib ». | Django, MySQL, Docker Compose | **Repris d'un camarade** : 3 commits | Incomplet. 2 environnements virtuels commités (118 Mo) | Non |
| **TP2-POO-Meldi-et-Arnauld-Minecraft-** | Mini-Minecraft en console (solo, PVP prévu). | Java | **Binôme** : 3 commits sur 9 (diagramme de classes) | v0.1, sans P2P | Non |
| **TP_POO** | TP de POO. | Java | Binôme, 1 commit | TP | Non |
| **AtelierProgrammationUC** | Exercices des ateliers de L3. | Python, Java | Solo | Exercices | Non |
| **L3STI_concepts_des_langages** | TD/TP du cours de C. | C | Solo | Exercices | Non |
| **monreposoirtest-** | Forum PHP (2019, 2 fichiers). | PHP, MySQL | Solo | Ébauche | Non |
| **knowYourCountry_Benin** | — | — | — | **Vide** | — |
| **test** | — | — | — | **Vide** | — |

### 2b. Dépôts publics de camarades où tu as contribué (trouvés via commits/événements/README)

| Dépôt | Ce que fait vraiment le code | Stack | Ta part | État | Démo |
|---|---|---|---|---|---|
| **youneshimi/Embeddings-Evals-en-Csharp** | **Cafélune** : assistant IA de support client en RAG + suite d'évaluations (embeddings `bge-m3`, génération `llama3.2`, juge `qwen2.5:7b`, comparaison de prompts v1/v2 contre l'injection, traces Arize Phoenix, tests unitaires/API). | C# / .NET (7 projets), Angular, TypeScript, Docker Compose, Ollama, Arize Phoenix | **Binôme** (crédité dans le README : « Projet réalisé par Younes et Meldi » ; commits regroupés sur le compte de Younes) | **Complet et très propre** (tests auto, rapport de comparaison, présentation) | Local via Docker (pas en ligne) |
| **youneshimi/health-tracking-project** | Plateforme de suivi de santé fullstack avec chaîne DevOps/SRE complète (CI/CD, K8s, monitoring, IaC). | React, Node.js/Express, MySQL, Docker, Kubernetes, Prometheus, **Grafana**, Loki, Terraform (**AWS**), GitHub Actions | **Groupe** (branche `SCRUM-40` + implication sur PR docker/k8s/tests) | Complet d'après le code | Local via Docker / K8s |
| **nde-arnauld/scontri** | Application desktop de gestion d'événements (comptes, création/participation d'événements, MVC + DAO). | Java (Swing), MySQL, JDBC, BCrypt | **Binôme — majoritaire** (23/35 commits) | Complet d'après le code | Non (desktop Java) |
| **vaprez/Hackathon_2024** | Application de gestion de flotte de véhicules (API, mobile, base de données). | Python (API, EasyOCR), React Native / Expo, PostgreSQL, Docker Compose | **Groupe** (4 participants, 14/60 commits sur l'API : CO₂, distance, défauts véhicule) | Prototype hackathon | Non |
| **youneshimi/TP1_BD_Projet** | Base de données relationnelle « Écosystème de la recherche » : schéma, vues, rôles/privilèges, triggers/fonctions, génération de données, optimisation. | PostgreSQL, PL/pgSQL, Python (Faker) | **Binôme** (5/29 commits) | Complet + rapport PDF | Non (SQL) |
| **MhandAMRANE/devops-todo-app** | App Todo conteneurisée + pipeline CI/CD GitHub Actions. | Node.js/Express, HTML/JS, Docker, GitHub Actions | **Binôme — majoritaire** (5/6 commits, création du pipeline) | Fonctionne en local | Non |
| **Robin-Boissay/DistanceClicker** | Jeu Unity 2D/3D avec ML-Agents et Firebase. | C#, Unity, Firebase, ML-Agents | **Groupe** (5/99 commits : joueur, animations, Google Services) | En cours / groupe | Non |

> [!NOTE]
> `MhandAMRANE/Plateforme-de-gestion-de-datasets-scientifiques` (Python, PostgreSQL, **MongoDB**, Docker) apparaît dans les dépôts de M'hand, sans commit ni mention de ton nom : à confirmer avant de l'attribuer.
>
> Sécurité sur les dépôts de camarades : `youneshimi/health-tracking-project` contient un `k8s/secret.yaml` avec un `JWT_SECRET` en dur ; `Robin-Boissay/DistanceClicker` contient `google-services.json`. `youneshimi/Embeddings-Evals-en-Csharp` ne présente aucune fuite repérée.

---

## 3. Trois projets phares proposés

1. **Tracce : PWA + application Android** (grande carte à onglets)
   - Le plus complet, fait seul, en ligne et testé. Il correspond à la stack du portfolio (React, TS, Vite) et à l'intitulé du Master (web **et mobile**).
   - L'architecture est riche pour l'onglet dédié : offline-first, IndexedDB/Room, outbox, synchronisation Firestore, validation GPS.
   - Onglet « code » : `geo.ts` + ses tests, ou le `SyncWorker` Kotlin.
2. **Gestion d'hôtel (HTATSINT_client)**
   - Le seul projet en contexte professionnel (période TATS-INT, cohérente avec le CV) et celui qui a le plus long historique (116 commits sur 10 mois, branches et fusions en binôme).
   - ⚠️ **À condition** que TATS-INT autorise sa présentation et que les fuites listées en section 4 soient corrigées. Sinon, je le remplace par **Maze Runner**.
3. **cineK8s : conteneurisation et déploiement Kubernetes**
   - C'est la preuve concrète de la ligne « DevOps » du CV (Docker, Kubernetes). On peut la compléter avec la pipeline CI/CD de `m1meldinodeapp` (GHCR + EC2) dans la matrice.
   - Je présenterai honnêtement le cadre : services fournis, conteneurisation et déploiement faits par toi.

*Autres choix possibles :* Maze Runner (FastAPI, anti-triche) ou le Dashboard Feedback (IA, Streamlit).

---

## 4. Secrets, données personnelles et code d'employeur repérés

| Gravité | Dépôt | Constat | Action conseillée |
|---|---|---|---|
| 🔴 Haute | HTATSINT_client | **Jetons JWT admin** dans l'historique (et en commentaire dans `src/`) : `role: admin`, sujet = e-mail de ton binôme, **expiration en 2124**. | Si le backend tourne encore : changer la clé de signature. Puis purger l'historique (`git filter-repo`) ou passer le dépôt en privé. |
| 🔴 Haute | HTATSINT_client | **Code d'un employeur** (TATS-INT SARL, mentionné dans `AuthFooter.js` et `AdminFooter.js`) public, avec une URL ngrok contenant une IP (`src/variables/globalesVar.js`). | Demander l'accord de TATS-INT, sinon passer le dépôt en privé. |
| 🔴 Haute | M1DWM_filRouge_uniCorse_MVC | **Photo d'identité** d'une personne (`produits/photo_ID*.jpg`, 3 copies) + images WhatsApp. | Supprimer et purger l'historique, ou passer le dépôt en privé. |
| 🔴 Haute | Tracce, Tracce-app-android | **Règles Firestore totalement ouvertes** (`allow read, write: if true` sur `/quests`, `/users/{uid}` et `/users/{uid}/completions` dans `Tracce/firestore.rules`) + **mot de passe administrateur en dur côté client** (`Tracce/src/hooks/useAuth.ts` et `Tracce-app-android/.../AuthDialog.kt`). N'importe qui peut lire/modifier/supprimer toute la base ou activer le mode admin. | Verrouiller `firestore.rules` (auth requise, écriture limitée à `request.auth.uid`, rôle admin via custom claims Firebase) et retirer le mot de passe du code client. |
| 🟠 Moyenne | M1DWM_filRouge_uniCorse_MVC | `db.sqlite3` commité : 4 comptes (e-mails + hachages PBKDF2), 2 sessions. `SECRET_KEY` Django en clair. | Retirer la base et la clé, puis purger l'historique. |
| 🟠 Moyenne | Tracce, Tracce-app-android | Clé d'API Firebase en dur (`seed-quests.ts`, `google-services.json`). Elle est publique par nature côté client, mais combinée aux règles Firestore ouvertes ci-dessus, elle expose directement le projet `tracce-corse`. | Restreindre la clé dans Google Cloud (domaines autorisés + empreinte SHA-1 Android) après avoir corrigé `firestore.rules`. |
| 🟡 Faible | fil_rouge2 | `backend/.env` commité (identifiants Postgres locaux par défaut), mot de passe admin par défaut `azerty123456`. | Retirer `.env` et changer le mot de passe par défaut. |
| 🟡 Faible | maze-runner | `SECRET_KEY` de secours écrite en dur. | Rendre la variable d'environnement obligatoire. |
| 🟡 Faible | cineK8s | `rapport-professeur.md` supprimé mais encore présent dans l'historique. | Sans danger, à toi de voir. |
| ℹ️ Info | Plusieurs | E-mails de camarades visibles dans les commits (normal sur GitHub). Ton numéro de téléphone n'apparaît dans **aucun** dépôt. | — |

Je n'ai rien modifié dans tes dépôts.

---

## 5. Questions

1. **Projets phares** : valides-tu Tracce / Hôtel / cineK8s ? Pour l'hôtel, as-tu l'accord de TATS-INT pour montrer du code ou des captures ?
2. **Tracce** : présente-t-on la PWA et l'app Android comme **un seul** projet ? Le dossier `.agent/rules` et l'historique (23 commits le même jour) laissent penser que tu as codé avec un assistant IA : veux-tu le mentionner (ce serait un atout honnête) ?
3. **Compétences sans preuve dans les dépôts** : Angular et .NET Core (je peux les rattacher à BASIA), Active Directory (Société Générale), C# et VB.NET (TATS-INT ?). En revanche, je n'ai **aucune preuve** pour **Vue.js, MongoDB, SQL Server, Grafana et AWS** (hors EC2 dans la CI). Pour chacune : je la rattache à quelle expérience, ou je la retire ?
4. **Les 3 chiffres du hero** : je propose « 3 ans d'expérience » (CV), « 5 expériences en entreprise » (CV) et « 2 plateformes pour Tracce : web + Android ». Ça te va ?
5. **Les 3 points forts** : 01 Fullstack web (React/TS, Python, Java) → Tracce ; 02 Mobile offline-first → Tracce Android ; 03 Gestion de projet Scrum + support → BASIA / Société Générale. D'accord ?
6. **Accroche (2 lignes)** : je la tire de ton profil du CV, ou tu en as une ?
7. **Localisation** : afficher « Marseille » (CV) ? Le parcours est « Bénin puis Corse » : faut-il une 3ᵉ étape Marseille dans la frise ?
8. **Contact** : je publie bien `ahissouanselme14@gmail.com` et `linkedin.com/in/meldi-ahissou` ?
9. **Photo** : tu fournis `reference/photo.jpg` ? En attendant, je mets un emplacement neutre.
10. **Version anglaise** : je traduis moi-même et tu relis ?
11. **Dépôts privés** : en as-tu qui mériteraient d'apparaître ? Je ne vois que les publics.
12. **Centres d'intérêt** (natation, football, astronomie, bourse) : je les affiche dans À propos ?
