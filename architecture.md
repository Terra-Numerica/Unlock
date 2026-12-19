# Architecture du projet – Escape Game numérique

## 1. Vue d’ensemble

Ce projet est un escape game numérique reposant sur une architecture **multi-services**, combinant un **frontend web**, un **backend applicatif** et une **infrastructure de bases de données**. Les outils de cryptographie sont intégrés au frontend (route `/crypto`) et au backend (API).  
L’application est servie par **un seul processus Node.js** (API, Socket.IO et frontend buildé en fichiers statiques). Le déploiement (Clever Cloud ou serveur interne derrière lighttpd) est décrit dans `deploy/README.md`. *(Les sections ci-dessous mentionnant Docker/Nginx sont historiques.)*

L’architecture a été pensée pour séparer clairement :
- l’interface utilisateur,
- la logique applicative et multijoueur,
- les mécanismes de décryptage (intégrés à l’application web),
- la gestion des données.

---

## 2. Backend – Serveur applicatif et base de données SQLite

### 2.1 Rôle du backend

Le backend constitue le cœur logique du projet. Il héberge :
- le **serveur applicatif Node.js**,
- la **base de données SQLite**,
- la logique de jeu multijoueur,
- les routes API permettant la communication avec le frontend.

Il est responsable de la gestion des états du jeu, des interactions entre joueurs et de la persistance des données.

---

### 2.2 Composants principaux

Le backend est découpé en modules :
- `server.js` — bootstrap Express + Socket.IO
- `db/init.js` — initialisation SQLite
- `routes/crypto.js` — API Enigma
- `routes/scores.js` — scores et classement
- `sockets/rooms.js` — logique multijoueur (rooms)
- `cryptoEnigma.js` — logique pure Enigma

#### `server.js` (point d'entrée)
Le fichier `server.js` est le point d’entrée du backend. Il assure plusieurs responsabilités essentielles :

- Création et configuration du **serveur HTTP** (Express)
- Initialisation et connexion à la **base de données SQLite**
- Création et initialisation des **tables de la base de données**
- Gestion de la **logique multijoueur**, en lien avec le système de sockets utilisé côté frontend (`frontend/src/socket.js`)
- Définition et gestion des **routes API** utilisées par l’interface web
- Synchronisation des états de jeu entre les différents joueurs connectés

Ce fichier centralise donc la logique métier et la communication temps réel.

---

### 2.3 Base de données SQLite

La base de données SQLite est hébergée directement dans le backend.  
Elle permet :
- la persistance des données de jeu,
- la gestion des états,
- le stockage d’informations nécessaires au déroulement des parties.

SQLite a été choisi pour sa simplicité, sa légèreté et son intégration directe avec Node.js, ce qui est adapté à un projet de cette envergure.

---

### 2.4 Conteneurisation

Le backend est lancé via un **Dockerfile dédié**, permettant :
- l’installation des dépendances Node.js,
- la configuration de l’environnement d’exécution,
- le lancement automatique du serveur.

Cela garantit une exécution identique quel que soit l’environnement (local, serveur, machine de test).

---

## 3. Frontend – Interface web et logique client

### 3.1 Rôle du frontend

Le frontend héberge l’**interface web de l’escape game**.  
Il permet aux joueurs :
- d’accéder au jeu via un navigateur,
- d’interagir avec les différentes étapes,
- de communiquer avec le backend en temps réel.

Il est développé avec **React** et **Vite**, afin de proposer une interface moderne, dynamique et performante.

---

### 3.2 Structure du frontend

#### Dossier `src/`
Le dossier `src` contient le code source du frontend, organisé ainsi :
- `pages/` — pages principales (`PageAccueil`, `JeuCartes`, `Victoire`, module `/crypto`)
- `components/` — composants réutilisables (`Chronometre`, `PhoneModal`, `MultiplayerRoom`, etc.)
- `components/game/` — composants extraits du jeu (modales, en-tête, `GameCard`, etc.)
- `hooks/` — hooks partagés (`useCardRegistry`, `useCustomAlert`, `useGameAudio`, …)
- `utils/` — utilitaires (`cardImages`, `cardLocks`, `time`)
- `data/` — données de jeu (`hintsData`)
- `constants/` — constantes (`game.js`)
- `game/` — logique cartes (`cardRegistry`, flip handlers)
- `styles/` — CSS (dont `tokens.css` pour variables partagées)
- `i18n/` — traductions FR/EN
- `socket.js` — client Socket.IO singleton

---

### 3.3 Chaîne d’appel des composants

Le fonctionnement de l’interface suit une hiérarchie claire :

1. `index.html`  
   → point d’entrée de l’application web  
2. `index.html` appelle `src/main.jsx`  
3. `main.jsx` initialise React et appelle `App.jsx`  
4. `App.jsx` gère la navigation globale :
   - page d’accueil,
   - page de jeu,
   - page de victoire

Cette organisation permet une navigation fluide et une séparation claire des responsabilités.

---

### 3.4 Fichiers de configuration

Le frontend inclut plusieurs fichiers de configuration essentiels :
- `Dockerfile` : conteneurisation du frontend
- `package.json` : gestion des dépendances
- `vite.config.js` : configuration de l’outil de build Vite
- `index.html` : point d’entrée de l’interface utilisateur

Tous les éléments (composants, styles, assets) sont **triés dans des dossiers dédiés**, ce qui facilite la maintenance et la lisibilité du projet.

---

## 4. Outils de cryptographie (intégrés au frontend et au backend)

L’ancienne application Django « decryptage » a été **fusionnée** dans le monorepo :

- **Interface** : route React `/crypto` (Enigma, analyse fréquentielle avec mot de passe `frequence`, fichier corrige).
- **Logique Enigma** : endpoint `POST /api/crypto/enigma` sur le serveur Node (port interne 3001, exposé au navigateur via le proxy Nginx sur `/api` quand on utilise Docker sur le port 8080).
- **Analyse fréquentielle** : calculs côté client (même algorithme que l’ancien `analyseFreq/views.py`).

Cela supprime le besoin d’un second port HTTP (ex. 8000) pour le joueur.

## 5. Initialisation de la base de données MySQL

### 5.1 Dossier `mysql-init`

Le dossier `mysql-init` contient les scripts nécessaires au **lancement et à l’initialisation de la base de données MySQL** utilisée par certains services du projet.

Ces scripts permettent :
- la création automatique des bases,
- l’initialisation des schémas,
- la préparation de l’environnement de données au démarrage.

---

### 5.2 Intégration avec Docker Compose

Les scripts contenus dans `mysql-init` sont exécutés automatiquement lors du lancement de l’infrastructure via **Docker Compose**, garantissant une base de données prête à l’emploi dès le démarrage des services.

---

## 6. Interactions entre les différentes composantes

L’architecture modulaire du projet repose non seulement sur la séparation des composants, mais également sur leur **communication fluide et coordonnée**. Voici comment les différentes parties interagissent :

### 6.1 Frontend ↔ Backend

- Le **frontend** communique avec le **backend** via :
  - des **requêtes HTTP** (API REST) pour récupérer ou mettre à jour des données de jeu,
  - des **WebSockets** pour la synchronisation en temps réel des états de jeu entre plusieurs joueurs.
- Exemple : lorsqu’un joueur résout une énigme, le frontend envoie l’information au backend qui :
  - valide la solution,
  - met à jour l’état du jeu dans SQLite,
  - notifie tous les autres joueurs connectés via WebSockets.

### 6.2 Backend ↔ Base de données

- Le **backend** est le seul point d’accès direct à la base de données SQLite.
- Il gère :
  - la création et la mise à jour des **états de jeu**,
  - le stockage des **scores et progrès des joueurs**,
  - la récupération d’informations pour le frontend.
- Cette centralisation garantit la **cohérence des données** et la **sécurité** des informations.

### 6.3 Backend ↔ Outils crypto intégrés

- La logique **Enigma** est exposée par le backend via `POST /api/crypto/enigma` ; le frontend `/crypto/enigma` appelle cette route (via le proxy Nginx en production, ou le proxy Vite en développement).

### 6.4 Frontend ↔ Outils crypto

- Les pages sous `/crypto` sont des composants React ; l’analyse fréquentielle s’exécute entièrement côté client avec les mêmes règles que l’ancien module.
- Le joueur n’a plus besoin de changer de port ou d’URL externe pour l’« ordinateur du professeur ».

### 6.5 Docker et orchestration générale

- Les services **frontend** et **backend** sont **conteneurisés** et orchestrés via **Docker Compose**.
- Les interactions inter-services (API, WebSockets, bases de données partagées) sont **facilitées par le réseau interne Docker**, garantissant :
  - la **communication sécurisée entre conteneurs**,
  - le **déploiement identique** sur différents environnements,
  - la **scalabilité** future des services.

---

Cette organisation permet de visualiser clairement **comment chaque composant collabore** pour offrir une expérience de jeu cohérente et réactive, tout en conservant l’indépendance et la modularité de chaque service.

---

## 7. Conclusion

L’architecture du projet repose sur une séparation claire des responsabilités entre :
- le backend (logique, multijoueur, API),
- le frontend (interface utilisateur),
- les outils de cryptographie intégrés (`/crypto` + API),
- les bases de données.

Cette organisation modulaire, associée à l’utilisation de Docker, garantit un projet **structuré, maintenable et évolutif**, tout en respectant les bonnes pratiques de développement d’applications web modernes.
