# Frontend

Interface web du jeu, développée avec React et Vite. Son organisation est décrite dans
[`../architecture.md`](../architecture.md), la modification des cartes dans
[`../docs/maintenance-jeu.md`](../docs/maintenance-jeu.md).

## Commandes (depuis `frontend/`)

| Commande | Rôle |
|---|---|
| `npm install` | installer les dépendances |
| `npm run dev` | serveur Vite (port 5173), accessible sur le réseau local ; le backend doit tourner sur le port 3001 |
| `npm test` | tests Vitest |
| `npm run lint` | vérification ESLint |
| `npm run build` | build dans `frontend/dist` (pour le build servi par le backend : `make build` à la racine) |

La variable `BASE_PATH` fixe le préfixe d'adresse de l'application au build (défaut `/`).

## Ressources

- [`assets-src/cards/CONVENTIONS.md`](assets-src/cards/CONVENTIONS.md) : conventions des cartes (`cards.yml`) ;
- [`assets-src/keyboard/README.md`](assets-src/keyboard/README.md) : clavier du portable du professeur ;
- [`src/assets/fonts/README.md`](src/assets/fonts/README.md) : polices embarquées et licences.
