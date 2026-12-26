# Contributing Guide

## Stratégie d'utilisation de Git

### Organisation du dépôt

Le projet est organisé en trois zones principales :
- **frontend/** : Application React (Vite), y compris la zone `/crypto` (ex-module Django)
- **backend/** : Serveur Node.js avec Socket.IO, SQLite et l’API Enigma (`/api/crypto/enigma`)

### Workflow Git

Nous utilisons un workflow basé sur les branches avec les conventions suivantes :

#### Branches principales
- `main` : Branche de production stable
- `develop` : Branche d'intégration pour le développement

#### Branche de fonctionnalité
- `feature/<nom-fonctionnalité>` : Nouvelles fonctionnalités

### Conventions de commit

Nous utilisons des messages de commit clairs et descriptifs :

**Format simple :**
```bash
git commit -m "Description claire de la modification"
```

**Exemples :**
```bash
git commit -m "Ajout du système de rooms multijoueur"
git commit -m "Correction du bug du chronomètre"
git commit -m "Mise à jour du README"
git commit -m "Ajout des traductions EN/FR"
git commit -m "Implémentation du clavier morse"
```

**Bonnes pratiques :**
- Utiliser l'impératif présent : "Ajoute" plutôt que "Ajouté" ou "Ajouter"
- Être concis mais descriptif
- Mentionner la partie concernée si nécessaire : "Multiplayer: ajout des rooms"
- Un commit = une modification logique

## Comment contribuer au projet

### 1. Configuration initiale

```bash
# Cloner le dépôt
git clone <url-du-depot>
cd sae-s5-but3-escapegame

### 2. Créer une nouvelle branche

```bash
# Partir de develop
git checkout develop
git pull origin develop

# Créer une branche de fonctionnalité
git checkout -b feature/ma-nouvelle-fonctionnalite
```

### 3. Développer et commiter

```bash
# Faire vos modifications
# ...

# Vérifier les fichiers modifiés
git status

# Ajouter les fichiers modifiés
git add .

# Ou ajouter des fichiers spécifiques
git add frontend/src/components/MonComposant.jsx

# Commiter avec un message descriptif
git commit -m "Ajout du composant MonComposant"
```

### 4. Pousser et créer une Pull Request

```bash
# Pousser la branche
git push origin feature/ma-nouvelle-fonctionnalite

# Créer une Pull Request sur la plateforme Git
# Demander une revue de code à au moins un membre de l'équipe
```

### 5. Revue de code

- Au moins **1 approbation** requise avant le merge
- Les commentaires de revue doivent être traités
- Les tests doivent passer (si implémentés)
- Vérifier qu'il n'y a pas de conflits avec develop

### 6. Merge

Une fois approuvée :
```bash
git checkout develop
git merge feature/ma-nouvelle-fonctionnalite
git push origin develop
```

## Standards de code

### JavaScript/React
- Utiliser les **React Hooks** (useState, useEffect, useRef, etc.)
- Nommer les composants en **PascalCase** : `MultiplayerRoom`, `ClavierMorse`
- Nommer les fichiers comme les composants : `MultiplayerRoom.jsx`
- Utiliser des **fonctions fléchées** pour les composants
- **Destructurer** les props : `const { pseudo, difficulty } = props;`
- Utiliser `const` et `let`, éviter `var`

**Exemple de composant :**
```jsx
import React, { useState, useEffect } from 'react';
import '../styles/MonComposant.css';

const MonComposant = ({ titre, onAction }) => {
  const [etat, setEtat] = useState(false);

  useEffect(() => {
    // Logique d'effet
  }, []);

  return (
    <div className="mon-composant">
      <h2>{titre}</h2>
      <button onClick={onAction}>Action</button>
    </div>
  );
};

export default MonComposant;
```

### CSS
- Utiliser des fichiers CSS séparés par composant
- Nommer les classes de manière descriptive et cohérente
- Utiliser des noms en kebab-case : `.multiplayer-room`, `.room-content`

### Node.js (Backend)
- Utiliser **async/await** plutôt que des callbacks quand possible
- Gérer les erreurs avec try/catch
- Logger les événements importants avec `console.log`
- Utiliser des émojis pour les logs : `console.log("✅ Connexion réussie")`

**Exemple Socket.IO :**
```javascript
socket.on('event-name', (data) => {
    console.log(`📩 Événement reçu :`, data);
    // Logique...
    io.to(roomCode).emit('response-event', result);
});
```

## Structure des fichiers

```
sae-s5-but3-escapegame/
├── backend/
│   ├── server.js           # Serveur principal avec Socket.IO
│   ├── data/database.sqlite  # Base de données SQLite (créée au démarrage, non versionnée)
│   ├── package.json        # Dépendances backend
│   └── package-lock.json
├── frontend/
│   ├── public/
│   │   └── assets/         # Ressources statiques
│   ├── src/
│   │   ├── assets/         # Images, sons
│   │   ├── components/     # Composants React réutilisables
│   │   │   ├── game/       # Composants extraits de JeuCartes
│   │   │   ├── Chronometre.jsx
│   │   │   ├── ClavierMorse.jsx
│   │   │   ├── MultiplayerRoom.jsx
│   │   │   └── PhoneModal.jsx
│   │   ├── hooks/          # Hooks partagés
│   │   ├── utils/          # Utilitaires (cardImages, cardLocks, time)
│   │   ├── data/           # Données de jeu (hintsData)
│   │   ├── constants/      # Constantes partagées
│   │   ├── game/           # Logique registre cartes
│   │   ├── pages/          # Pages principales
│   │   │   ├── JeuCartes.jsx
│   │   │   ├── PageAccueil.jsx
│   │   │   └── Victoire.jsx
│   │   ├── styles/         # Fichiers CSS
│   │   ├── i18n/           # Traductions FR/EN
│   │   │   ├── fr.js
│   │   │   └── en.js
│   │   ├── App.jsx         # Composant racine
│   │   ├── socket.js       # Configuration Socket.IO client
│   │   └── main.jsx        # Point d'entrée
│   ├── package.json        # Dépendances frontend
│   └── vite.config.js      # Configuration Vite
├── README.md               # Documentation principale
├── architecture.md         # Architecture du projet
└── contributing.md         # Guide de contribution (ce fichier)
```

## Gestion des conflits

Si vous rencontrez des conflits lors d'un merge :

```bash
# Récupérer les dernières modifications de develop
git checkout develop
git pull origin develop

# Retourner sur votre branche
git checkout feature/ma-branche

# Merger develop dans votre branche
git merge develop

# Résoudre les conflits manuellement dans les fichiers
# Les conflits sont marqués par <<<<<<< HEAD

# Une fois résolus, ajouter les fichiers
git add .

# Finaliser le merge
git commit -m "Résolution des conflits avec develop"

# Pousser les modifications
git push origin feature/ma-branche
```

## Communication

- Utiliser les **issues** pour signaler des bugs ou proposer des fonctionnalités
- Commenter les **Pull Requests** pour discuter des modifications
- Documenter les décisions importantes dans `architecture.md`
- Communiquer avec l'équipe avant de faire des changements majeurs

## Checklist avant de commit

- [ ] Le code fonctionne localement
- [ ] Pas de `console.log` de debug inutiles
- [ ] Respect des conventions de nommage
- [ ] Fichiers formatés correctement
- [ ] Message de commit descriptif
- [ ] Pas de fichiers sensibles (tokens, mots de passe)

## Checklist avant une Pull Request

- [ ] La branche est à jour avec `develop`
- [ ] Tous les commits sont pertinents
- [ ] Le code est testé et fonctionnel
- [ ] La documentation est mise à jour si nécessaire
- [ ] Les fichiers inutiles sont supprimés
- [ ] Description claire de la Pull Request

## Démarrage rapide pour les nouveaux contributeurs

```bash
# 1. Cloner le dépôt
git clone <url-du-depot>
cd sae-s5-but3-escapegame

# 2. Installer les dépendances (Node.js ≥ 22)
npm run install:all

# 3. Lancer en mode développement (backend + frontend avec rechargement à chaud)
make dev

# 4. Accéder à l'application
# Frontend (Vite) : http://localhost:5173
# Backend         : http://localhost:3001

# 5. Lancer comme en production (frontend buildé, tout servi par le backend)
make run    # http://localhost:3001
```


## Technologies utilisées

### Frontend
- **React** 18.x avec Vite
- **React Router** pour la navigation
- **Socket.IO Client** pour le temps réel
- **CSS** pur (pas de framework CSS)

### Backend
- **Node.js** avec Express
- **Socket.IO** pour la communication temps réel
- **SQLite3** pour la base de données
- **CORS** pour les requêtes cross-origin

### Déploiement
- Un seul serveur Node (API + frontend statique) : Clever Cloud ou serveur interne
  (lighttpd + systemd), voir [deploy/README.md](deploy/README.md)

## Numéro de version

Le numéro de version du projet est celui du `package.json` **racine** (par exemple `1.0.0`). Les
`package.json` de `backend/` et `frontend/` en sont une copie, tenue à jour par le script
`scripts/sync-version.mjs` : on ne les modifie pas à la main. Le numéro apparaît dans le coin inférieur
droit de l'accueil et dans la bulle d'information (« i »).

Pour publier une version, depuis `main`, arbre de travail propre (les fichiers non suivis sont ignorés) :

```bash
make bump-patch          # ou bump-minor, bump-major : 1.0.0 -> 1.0.1 / 1.1.0 / 2.0.0
git push --follow-tags   # publie le commit de version et le tag vX.Y.Z
```

`make show-version` affiche la version courante. Les cibles `bump-*` appellent `npm version` (on peut aussi
l'utiliser directement) et refusent de s'exécuter hors de `main` ou avec des modifications non commitées.

`npm version` met à jour les trois `package.json` (et leurs `package-lock.json`), crée le commit
« 1.0.1 » et le tag annoté `v1.0.1`. Pour personnaliser le message : `npm version minor -m "Release %s : …"`.

## Bonnes pratiques Git

### Commits fréquents
- Commiter régulièrement plutôt que de faire un gros commit
- Chaque commit doit être une unité logique de travail

### Messages clairs
- ❌ Mauvais : `git commit -m "fix"`
- ❌ Mauvais : `git commit -m "wip"`
- ✅ Bon : `git commit -m "Correction du bug d'affichage des cartes"`
- ✅ Bon : `git commit -m "Ajout de la fonctionnalité de room privée"`

### Synchronisation
- Toujours pull avant de push
- Communiquer avec l'équipe avant de merger sur develop

---

**Merci de contribuer au projet Escape Game Cryptographie !**