# SAE-S5-BUT3-ESCAPEGAME
### Élaboration d'une version web d'un escape game numérique en partenariat avec Terra Numerica
## Membres du projet :
Ben Hassine Sofiane ; Coutton Aurélien ; Gouiame Basma ; Labarthe Thibault ; 
Leong Foc Sing Andhy Raharison ; Thiaw Khadidja 
## Objectif du jeu numérique développé :

L'objectif principal est de proposer une expérience ludique, mettant l'accent sur la découverte de diverses techniques de cryptographie pour la résolution d'énigmes. 

## Installation et lancement du jeu :
- Prérequis : Node.js ≥ 22.13.
- Installation : `make install`. Toutes les opérations passent par le `Makefile` : `make help` les liste.
- Développement : `make dev`, puis ouvrir [http://localhost:5173/](http://localhost:5173/) (frontend Vite avec rechargement à chaud, relayé vers le backend sur le port 3001).
- Version « production » locale : `make run` → [http://localhost:3001/](http://localhost:3001/) (le backend sert aussi le frontend).
- Tests : `make test`.
- Les outils de l’« ordinateur du professeur » (Enigma, analyse fréquentielle, cours) sont intégrés dans la même application : `/crypto`.
- Déploiement (Clever Cloud, serveur interne) : voir [deploy/README.md](deploy/README.md).

## Documentation :

- [architecture.md](architecture.md) : organisation du projet, échanges entre frontend et backend ;
- [contributing.md](contributing.md) : workflow Git, standards de code, numéro de version ;
- [docs/maintenance-jeu.md](docs/maintenance-jeu.md) : modifier les cartes et le jeu.

## Technologies employées :

Le projet est basé sur une architecture Client/Serveur afin de séparer les interfaces utilisateurs et la logique métier.

- Frontend : React en environnement Vite, conception du style en CSS et support multilingue avec i18n.

- Backend : Node.js avec le framework Express.

- Base de données : SQLite, pour les scores et le classement.

- Temps Réel : Socket.io pour la synchronisation fluide du mode multijoueur.

- Déploiement : un seul serveur Node (API + frontend statique) ; Clever Cloud (git subtree) et lighttpd + systemd en mode user.

## Fonctionnalités du projet :
### Gameplay et ergonomie

- Un plateau de cartes à explorer : des lieux avec des numéros à cliquer, des documents et des objets à examiner, certaines cartes se combinant par « glisser-déposer ».

- Des outils intégrés aux énigmes : téléphone, clavier Morse, ordinateur du professeur (analyse des fréquences de lettres, machine Enigma).

- Les cartes peuvent être agrandies ou réduites. L’historique des cartes retirées permet de suivre la progression tout au long de la partie.

### Énigmes

- Des énigmes variées, qui font appel à plusieurs systèmes de codage ou de chiffrement : **le code Morse**, **le Braille**, **le chiffrement de César**, **le chiffrement de Vigenère** et **la machine Enigma**, entre autres.

### Modes de jeu et accessibilité

- Deux modes : seul ou en équipe (de 2 à 7 joueurs). En équipe, un joueur crée une room et communique son code aux autres, qui la rejoignent depuis la page d’accueil du même serveur. Le plateau de cartes et le chronomètre sont communs.

- Parties de 60 minutes au maximum.

- Classement des 50 meilleures parties, selon le temps restant (commun aux deux modes).

- Interface disponible en français et en anglais (les cartes et les réponses des énigmes restent en français ; la version anglaise le signale).

- Indices progressifs, gratuits ; après le troisième, le joueur peut faire révéler la solution au prix de 5 minutes.

- En cas de sélection des cartes malus, une pénalité de temps est également appliquée au chronomètre.
