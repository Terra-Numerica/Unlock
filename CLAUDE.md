# Unlock

Jeu d'évasion sur la cryptographie (Terra Numerica) : frontend React/Vite, backend Node/Express et socket.io.
Repères : `architecture.md`, `docs/maintenance-jeu.md`, `frontend/assets-src/cards/CONVENTIONS.md`,
`deploy/README.md`.

## Échanges et public

- Échanger en français, avec tutoiement.
- Public : non-spécialistes, francophones. La version anglaise traduit tout, mais les réponses des énigmes restent
  en français.
- Usage visé : l'ordinateur. Le smartphone est un bonus : ne pas y investir sans demande.

## Git et publication

- Commit, push, publication et déploiement : sur demande seulement.
- Ne jamais faire de `git checkout` sur un fichier contenant du travail non commité ; ne pas commiter les `.xcf`
  (Git LFS) sans demande.
- **Dépôt public** : les réponses dans `cards.yml` sont acceptées, mais aucune solution dans les commits ni la
  documentation, et `walkthrough.md` reste hors du dépôt.

## Commandes

- `make help` liste tout ; `make install`, `make dev` (développement, http://localhost:5173), `make test`.
- Publier : `make release` (`LEVEL=patch|minor|major`, depuis `main`, arbre propre) : tests, build, version, push,
  déploiement, contrôle de santé et de la version servie (`make check-version` ; `health` ne la donne pas).

## Pièges

- Pas de champ `type="password"` : le navigateur propose de l'enregistrer ou ouvre une alerte qui bloque le jeu.
- Multijoueur : tout effet sur le plateau passe par une action `send` ; une pénalité à ne compter qu'une fois par
  équipe porte une clé.
- Les feuilles de style sont chargées ensemble : une règle plus loin peut écraser la nouvelle (vérifier à l'écran).
- Un texte dessiné dans l'image d'une carte se retouche dans son `.xcf` plutôt que par une légende HTML.
- Téléphone dessiné sans marque ni modèle.
