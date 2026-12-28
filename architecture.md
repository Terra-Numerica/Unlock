# Architecture du projet – Escape Game numérique

## 1. Vue d’ensemble

Ce projet est un escape game numérique organisé en monorepo :

- `frontend/` — interface web (React, Vite) ;
- `backend/` — serveur Node.js (Express, Socket.IO) et base de données SQLite.

En production, l’application est servie par **un seul processus Node.js** (API, Socket.IO et frontend buildé en fichiers statiques, copié dans `backend/public`). En développement, Vite sert le frontend (port 5173) et relaie `/api` et `/socket.io` vers le backend (port 3001). Le déploiement (Clever Cloud ou serveur interne derrière lighttpd) est décrit dans `deploy/README.md`.

Le jeu se joue **en solo** ou **en multijoueur coopératif** (une équipe partage le même plateau et le même chronomètre). Les **règles du jeu sont exécutées par le frontend** ; le backend ne les connaît pas.

---

## 2. Backend – Serveur applicatif et base de données SQLite

### 2.1 Rôle du backend

Le backend :
- sert le frontend buildé ;
- gère les rooms multijoueur (joueurs, actions de l’équipe, chronomètre) ;
- enregistre les scores et fournit le classement ;
- calcule le chiffrement Enigma.

### 2.2 Composants principaux

- `server.js` — point d’entrée : serveur HTTP Express et Socket.IO, branchement des modules, `GET /api/health`, fichiers statiques
- `db/init.js` — ouverture de la base SQLite et création des tables
- `routes/crypto.js` — API Enigma
- `routes/scores.js` — enregistrement des scores et classement
- `sockets/roomStore.js` — état des rooms (logique pure, sans Socket.IO)
- `sockets/rooms.js` — liaison des rooms avec Socket.IO, chronomètres, score d’équipe
- `cryptoEnigma.js` — logique pure Enigma

Variables d’environnement : `PORT` (défaut 3001), `HOST` (défaut `0.0.0.0`), `DB_PATH` (défaut `backend/data/database.sqlite`).

### 2.3 API HTTP

| Route | Rôle |
|---|---|
| `GET /api/health` | contrôle de fonctionnement |
| `POST /api/save-score` | enregistre la fin d’une partie solo |
| `GET /api/leaderboard` | 50 meilleures parties (pseudo, temps restant) |
| `POST /api/crypto/enigma` | chiffre ou déchiffre un texte avec les rotors et le réflecteur fournis |

### 2.4 Multijoueur

Une room réunit 2 à 7 joueurs et porte un code de 6 caractères. Le serveur conserve :
- la liste des joueurs, identifiés par un jeton `playerId` qui permet de revenir après un rechargement ;
- le **journal ordonné des actions** faites sur le plateau, rejoué par un joueur qui revient ;
- le **chronomètre** (60 min, diffusé chaque seconde), les pénalités et la fin de partie.

Les actions reçues sont validées dans leur forme, puis relayées aux autres joueurs, qui les appliquent avec le même code qu’en solo. Deux informations sont partagées en direct sans entrer dans le journal : la fenêtre d’énigme ouverte par chacun et la saisie sur le téléphone. La liste des messages Socket.IO est en tête de `sockets/rooms.js`.

Les rooms sont **en mémoire** : une seule instance du serveur, et un redémarrage les efface. Une room sans joueur connecté depuis 10 minutes est supprimée.

### 2.5 Base de données SQLite

La base ne sert qu’aux **scores** ; aucun état de partie n’y est stocké. Elle est lue et écrite avec le module `node:sqlite` intégré à Node (Node ≥ 22.13), sans dépendance à installer.

- `game_history` — une ligne par partie terminée avec succès (code de la room ou `SOLO`, pseudo ou pseudos de l’équipe, temps restant)
- `users` — nombre de parties jouées et score cumulé par pseudo

En multijoueur, c’est le serveur qui enregistre le résultat ; en solo, c’est le navigateur qui l’envoie à `POST /api/save-score`.

---

## 3. Frontend – Interface web et logique client

### 3.1 Rôle du frontend

Le frontend porte l’interface et toute la logique du jeu : cartes, énigmes, indices, pénalités, mot de passe final. Il est développé avec **React** et **Vite**.

### 3.2 Structure du frontend

Le dossier `src/` est organisé ainsi :
- `pages/` — pages principales (`PageAccueil`, `JeuCartes`, `Victoire`) et module `pages/crypto/`
- `components/` — composants réutilisables (`Chronometre`, `PhoneModal`, `ClavierMorse`, `MultiplayerRoom`, `CrtTerminal`, etc.)
- `components/game/` — composants du jeu (`GameBoard`, `Card`, `MalusCard`, marqueurs, modales, en-tête, messages)
- `game/` — logique des cartes (registre et règles de retrait, métadonnées, ordre et disposition du plateau, contexte de jeu)
- `multiplayer/` — lien de la page de jeu avec la room (`useRoomGame`), session du joueur, état du téléphone
- `hooks/` — hooks partagés (chronomètre, pénalités, indices, victoire, audio, messages)
- `utils/` — utilitaires (chemins, images et verrous des cartes, temps, langue, version)
- `crypto/` — constantes des outils de cryptographie
- `constants/` — constantes (`game.js`)
- `styles/` — CSS (dont `tokens.css` pour les variables partagées)
- `i18n/` — traductions FR/EN (textes des outils de cryptographie dans `i18n/crypto/`)
- `assets/` — images, sons, polices
- `socket.js` — client Socket.IO unique

Hors de `src/`, `assets-src/` contient les sources des images, dont `assets-src/cards/cards.yml` qui décrit les cartes (marqueurs, prérequis). Ce fichier est lu par le jeu : voir `docs/maintenance-jeu.md`.

### 3.3 Chaîne d’appel et routes

`index.html` → `src/main.jsx` (React et routeur) → `App.jsx`, qui définit les routes :

| Route | Page |
|---|---|
| `/` | accueil (lancement solo, ou salon multijoueur) |
| `/jeu` | partie solo |
| `/jeu/:roomId` | partie en équipe |
| `/victoire` | résultat et classement |
| `/crypto` | bureau de l’ordinateur du professeur |
| `/crypto/enigma`, `/crypto/frequences`, `/crypto/cours` | programmes de cet ordinateur |

### 3.4 Fichiers de configuration

- `package.json` : dépendances et scripts
- `vite.config.js` : build (dont le chargement des fichiers YAML, le numéro de version et le préfixe `BASE_PATH`), proxy de développement, tests
- `eslint.config.js` : règles de vérification du code

---

## 4. Outils de cryptographie (`/crypto`)

Les outils sont présentés comme l’**ordinateur portable du professeur**, affiché par le jeu par-dessus le plateau (dans un cadre : `components/game/ComputerScreen.jsx`). On revient au jeu et on y retourne librement, par le bouton « Ordinateur » ; son état est gardé le temps de l’onglet (`crypto/computerSession.js`). Un écran verrouillé, dont le mot de passe figure sur un post-it, protège les trois programmes :

- **cours** : le fichier à récupérer (`exam.txt`) ;
- **analyse fréquentielle** : calculs faits dans le navigateur ; verrouillée par un mot de passe à trouver sur
  l’ordinateur (`AnalysisLock.jsx`) ;
- **Enigma** : calcul fait par le serveur (`POST /api/crypto/enigma`).

Le verrouillage est un élément de mise en scène, pas une protection : il est géré par le navigateur.

---

## 5. Échanges entre les composantes

- **Frontend → Backend (HTTP)** : Enigma, enregistrement d’un score solo, classement.
- **Frontend ↔ Backend (Socket.IO)** : salon et partie en équipe uniquement ; en solo, aucun état de partie n’est envoyé au serveur.
- **Backend → SQLite** : le serveur est le seul à accéder à la base.

Exemple en équipe : quand un joueur résout une énigme, son navigateur la valide, met à jour son plateau et envoie l’action au serveur, qui l’ajoute au journal et la relaie aux coéquipiers.

---

## 6. Tests et version

- `make test` lance les tests Vitest du backend (dont des tests avec de vrais sockets) et du frontend.
- Le numéro de version est tenu dans le `package.json` racine et recopié dans `backend/` et `frontend/` (voir `contributing.md`).
