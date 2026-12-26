# Clavier du portable du professeur

Source des images du clavier affichées sur la page `/crypto` (le portable dessiné en CSS).

- `make-keyboard.mjs` génère les SVG : `node assets-src/keyboard/make-keyboard.mjs` (depuis `frontend/`).
  - `src/assets/laptop-keyboard.svg` : disposition **AZERTY**, importée par `pages/crypto/CryptoLayout.jsx` ;
  - `src/assets/laptop-keyboard-en.svg` : disposition **QWERTY**, utilisée quand la page `/crypto` reçoit `?lang=en` (langue anglaise du jeu).
- Pour changer une disposition, modifier les tableaux `LAYOUTS` du script (une touche = `[légende, largeur]`,
  une rangée fait 15 unités) puis relancer le script et commiter les SVG régénérés.

Ce dossier reste dans le dépôt mais n'est pas déployé : seuls `backend/` et le frontend compilé partent sur
Clever Cloud.
