# Guide de maintenance – page de jeu (`/jeu`)

Ce document s'adresse aux personnes qui reprennent le code. Il décrit la
page de jeu (le « bureau » de cartes) et indique **où intervenir** selon ce
que l'on veut modifier. Il ne remplace pas `architecture.md` (vue d'ensemble
du projet) ni `deploy/README.md` (déploiement).

Les chemins sont relatifs à `frontend/src/` sauf mention contraire.

---

## 1. Principe général

Le joueur voit un « bureau » de cartes de 5:7 posées sur une grille. Il clique
sur des **marqueurs** (zones cliquables) dessinés sur les cartes ; chaque
marqueur révèle une autre carte, ouvre une énigme ou déclenche une pénalité
(carte *malus*). Quand les conditions d'une carte sont remplies, elle se
retourne et devient lisible.

Trois couches se partagent le travail :

| Couche | Contenu | Où |
|---|---|---|
| **Données et règles** | Images des cartes, marqueurs, prérequis, cartes retirées, indices, réponses, pénalités | `frontend/assets-src/cards/` (`card-NNN.png`, `cards.yml`) |
| **Mécaniques** | Application des règles, clavier Morse, téléphone, rotors, mode équipe | `game/`, `hooks/`, `components/` |
| **Présentation** | Composition d'une carte, boutons, fenêtres, styles | `components/game/`, `styles/` |

Le YAML décrit le jeu : le graphe des cartes, leur comportement (pénalité, scène, fusion, retraits,
clavier à ouvrir), les indices et les réponses des claviers. Ajouter ou modifier une carte, un
prérequis, un indice ou une réponse se fait sans toucher au JavaScript ; créer un **nouveau type**
d'énigme (un autre clavier, une autre manipulation), non.

Le plateau est une **boucle sur la liste des cartes** : un seul composant
générique (`Card`) lit les données de la carte et l'état du jeu à travers un
contexte React. Il n'y a plus de code propre à chaque carte.

---

## 2. Les données : `frontend/assets-src/cards/`

- `card-NNN.png` : image carrée 800×800 de la carte, **sans** marqueur ni
  numéro (ils sont ajoutés en HTML). Les `.xcf` (GIMP) sont les sources ; ils
  sont stockés avec **Git LFS**.
- `cards.yml` : métadonnées de toutes les cartes (marqueurs, prérequis,
  fusion, étiquette, pénalité, clavier `tool` et sa zone `tool_area`, `face_up`) et règles du jeu
  (`type: scene`, `start`, `removes`, `hint`, `code`, `unlocks`, `opens`, `final_password`).
- `CONVENTIONS.md` : **la référence** pour le format du YAML, les règles
  graphiques (zones, polices, tailles) et la procédure d'ajout d'une carte.
  À lire avant de toucher aux images ou au YAML.

Le YAML est transformé en module JavaScript par un petit plugin Vite
(`vite.config.js`, avec `js-yaml`). Il est lu au runtime par
`game/cardsMeta.js` (`getNeeds`, `getCardLabel`, `mergedInto`, `mergeRole`, `getTool`,
`getToolArea`, `startsFaceUp`, `isMalus`, `malusPenalty`, `malusMessage`…), qui a ses tests (`game/cardsMeta.test.js`).

Les images sont chargées par `utils/cardImages.js` (`getCardFront(id)`) ; une
image manquante déclenche un `console.error`. Il n'y a **qu'un seul dos de
carte**, partagé.

---

## 3. Comment une carte s'affiche

Une carte à l'écran est composée en CSS, pas dessinée dans l'image :

```
.card (5:7)
 └─ .card-inner
     ├─ .card-face.back   → dos commun + numéro
     └─ .card-face.front  → entêtes marine, <img> carrée, pastille du numéro,
                            <CardNeeds/> (prérequis), <CardMarkers/> (marqueurs)
 + boutons de l'en-tête : loupe (CardZoomButton) et réduire (.minimize-btn)
```

Fichiers concernés :

- `components/game/Card.jsx` : **la** carte à image (toutes sauf les pénalités). Elle ne
  prend que son `id` : image, prérequis, marqueurs, boutons (indice, clavier, loupe,
  réduire) viennent du YAML et du contexte de jeu. Elle gère aussi le glisser-déposer
  des cartes fusionnées (`merge` du YAML) et la zone cliquable du clavier (`tool_area`).
- `components/game/MalusCard.jsx` : carte pénalité, entièrement en HTML (pas d'image).
- `components/game/CardMarkers.jsx` : marqueurs ; un marqueur vers une pénalité déjà subie
  est grisé et inerte (`isSpent`). `CardNeeds.jsx` : pastilles des cartes requises ; une
  pastille de carte déjà acquise ramène à cette carte (`focusCard`).
- `components/game/CardZoomButton.jsx` : bouton loupe (ouvre la modale de zoom).
- `game/cardKinds.js` : classe CSS `card--scene | clue | malus` selon le `type` de la carte
  dans le YAML. `game/boardOrder.js` : ordre d'affichage, voir §4.
- `styles/JeuCartes.css` : presque tout le style de la page ; `styles/tokens.css` :
  variables (couleurs, tailles, polices `--font-card`, `--font-card-mono`).
- Polices des éléments de carte : Liberation Sans (« Card Sans ») et FreeMono Bold,
  embarquées dans `assets/fonts/` pour que la mise en page et le centrage ne dépendent
  pas des polices de la machine.

---

## 4. Le « bureau » : quelles cartes, dans quel ordre

### 4.1 Les rangées

`GameBoard.jsx` découpe la séquence des cartes présentes en **rangées : une par scène**. Une
rangée (`.cards-section`) contient la scène puis les cartes découvertes après elle ; la première
colonne ne contient donc que des scènes (contour jaune). Seule la première rangée peut
commencer sans scène (si une scène a été retirée par le jeu, ses cartes restantes rejoignent la
rangée précédente).

Les cartes d'une rangée **se chevauchent légèrement**, comme une main de cartes : la scène reste à
gauche, la première carte se place à côté d'elle, puis chacune recouvre `OVERLAP` (15 %) de la
précédente. Le calcul est dans `game/boardLayout.js` (`layoutLines`, testé), appelé par `GameBoard.jsx`
avec la largeur de la zone (suivie par un `ResizeObserver`) :

- le chevauchement **augmente quand la rangée ne tient pas** dans la largeur de la fenêtre ;
- il ne descend jamais sous un **plancher** : la partie visible d'une carte recouverte doit contenir la
  moitié de la carte et la moitié de la pastille de son numéro (centrée en pied de carte), pour que le
  numéro reste entièrement visible (`PASTILLE`) ;
- les cartes qui ne tiennent pas, même avec ce plancher, passent sur une **ligne suivante** de la rangée, qui commence sous la première carte de la ligne du dessus (deuxième emplacement, sous rien : la place de la scène reste vide).

La carte sur laquelle le joueur clique passe au premier plan (classe `card--front`, `z-index`) pour que
tous ses éléments soient accessibles ; elle le reste jusqu'au clic sur une autre. Taille d'une carte :
`--card-size = clamp(120px, (100cqw − 3×40px) / 4, 350px)` (`cardSize` en JavaScript, qui doit rester
identique). Le CSS (`.cards-row`, `.cards-section`, `.cards-line`, `.card--front` de `JeuCartes.css`)
reçoit de `GameBoard` la largeur visible d'une carte dans `--clue-step` ; la zone défile verticalement
(`.cards-scroll`).

### 4.2 L'ordre des cartes

L'ordre est celui de la **découverte** : les nouvelles cartes s'ajoutent à la suite de la séquence,
quel que soit leur numéro. La règle est dans `game/boardOrder.js` (`placeCard`, testée) :

- une carte révélée s'ajoute à la fin ;
- une **scène** (`type: scene` : cartes 1, 16, 37, 45, 76) ouvre une nouvelle rangée et
  s'ajoute toujours à la fin ;
- si le joueur **revient sur une carte** dont un marqueur n'avait pas été exploré, la carte
  trouvée se place à la fin de la rangée de cette carte, juste avant la scène suivante, au
  lieu de tomber après tout le reste.

`hooks/useBoard.js` tient la séquence (exposée dans le contexte sous le nom `sequence`) :
toute apparition passe par `setCardVisible`, et la carte d'origine du marqueur cliqué est transmise
par `openCard(id, from)`. Les révélations sans marqueur (indices, téléphone, fusion) s'ajoutent
à la fin.

Une carte qui n'est pas sur le bureau (pas encore révélée, réduite, ou retirée par le jeu) est
simplement absente des rangées.

### 4.3 Modifier l'affichage

- **Changer l'ordre** : `placeCard` dans `game/boardOrder.js` (par exemple remettre l'ordre des
  numéros : `order` = numéro de la carte).
- **Changer le chevauchement** : `OVERLAP` et `PASTILLE` dans `game/boardLayout.js` ; **la taille** : `--card-size` (CSS) et `cardSize` (JavaScript).

---

## 5. Cycle de vie d'une carte

L'état de chaque carte est tenu par `hooks/useCardRegistry.js` (un
`useReducer`) : pour chaque identifiant, `{ visible, flipped }`.

- La liste des cartes du jeu est celle de `cards.yml`. Sont visibles au départ celles
  marquées `start: true` (la carte 1).
- `visible` : la carte est posée sur le bureau (face cachée tant qu'elle
  n'est pas retournée). `flipped` : elle est retournée, donc lisible, et ses
  marqueurs sont actifs.
- Le registre expose `isCardVisible(id)`, `isCardFlipped(id)`, `setCardVisible` et
  `setCardFlipped` ; il n'y a plus d'alias par carte.

### Ce qui retire une carte du bureau

Trois mécanismes distincts, à ne pas confondre :

1. **Réduction par le joueur** (bouton ▢ dans l'en-tête) : la carte passe dans
   `minimizedCards` et apparaît dans la barre « Cartes réduites »
   (`MinimizedBar.jsx`). Réversible : un clic la remet à sa place.
2. **Retrait par le jeu** : quand certaines cartes sont retournées, d'autres
   deviennent inutiles et disparaissent. C'est la clé `removes` de la carte
   retournée dans `cards.yml`, appliquée par `createCardFlip`
   (`game/cardRegistry.js`) : par exemple retourner la 11 retire les 13 et 78.
   Ces cartes vont dans `deletedCards` et sont consultables dans la fenêtre **« Cartes retirées »**
   (`HistoryModal.jsx`), mais ne reviennent pas sur le bureau.
3. **Cartes malus** : elles ne restent pas. La carte apparaît au milieu de la zone visible de la
   page (couche `.malus-layer` rendue dans `<body>` par `GameBoard.jsx`, hors des rangées), se retourne
   après 0,15 s ; au bout de `MALUS_DISPLAY_MS` (4 s, `hooks/usePenalty.js`), la pénalité est
   appliquée (en équipe, par le serveur, une seule fois par carte) et la carte est cachée de nouveau (aucun message dans l'en-tête : la carte porte déjà le
   sien). Comme elle est cachée et non supprimée, un second clic sur son marqueur est sans effet : le
   marqueur est grisé (`isSpent`).

### Ce qui déclenche l'ouverture

- Un clic sur un marqueur appelle `openCard(id)` (`pages/JeuCartes.jsx`) : malus →
  pénalité ; carte déjà présente (sur le bureau, réduite ou retirée) → `focusCard`, qui la
  ramène sous les yeux du joueur (défilement, remise depuis la barre des cartes réduites,
  halo) ou affiche son image si elle a quitté le bureau ; sinon la carte devient `visible`.
- Un marqueur est **verrouillé** tant que les prérequis (`needs` du YAML) ne
  sont pas satisfaits : `getCardLock(id)` (`utils/cardLocks.js`). Les prérequis
  des cartes requises comptent aussi : la 31 demande la 67, qui demande la 62,
  donc avoir la 67 ne suffit pas (« résous d'abord l'énigme de la carte 67 »).
- **Bouton « Retour »** (en-tête) : quand le joueur passe d'une carte à une autre qu'il a déjà
  (pastille « requise », marqueur vers une carte possédée), `focusCard(id, from)` mémorise la carte
  de départ dans `navStack` (`hooks/useCardNavigation.js`). Le bouton revient à la dernière carte mémorisée qui est
  encore sur le bureau (les cartes retirées par le jeu sont ignorées) ; il est grisé quand il n'y
  en a plus.
- `handleSafeCardClick` protège contre un double clic : une action donnée n'est
  possible qu'une fois (message « Vous avez déjà cliqué sur cette carte », devenu rare :
  les marqueurs et les pastilles ne passent plus par là une fois la carte obtenue). En équipe,
  cette utilisation est signalée aux coéquipiers (action `visited`, voir §6).

Les composants de carte ne reçoivent que leur `id` : ils lisent l'état du jeu et
agissent dessus par un **contexte React** (`game/GameContext.js`, `useGame()`) :
`lang`, `openCard`, `openProp`, `zoomCard`, `focusCard`, `sequence`, `isFront`, `bringToFront`, `hasCard`, `lockFor`,
`isSpent`, `isVisible`, `isFlipped`, `isMinimized`, `flip`, `minimize`, `hasHint`,
`openHint`, `openTool`, `merge`. Le fournisseur englobe toute la page dans
`JeuCartes.jsx` (objet `gameContext`) ; c'est le **seul endroit** où ces fonctions
sont branchées sur l'état de la page.

---

## 6. Carte des fichiers

### Page et état

| Fichier | Rôle |
|---|---|
| `pages/JeuCartes.jsx` | Page : assemble les hooks et les composants, ouvre les cartes (`openCard`), fournit le contexte |
| `hooks/useBoard.js` | Cartes posées, retournées, réduites, retirées, leur ordre ; fusion ; ouverture de l'ordinateur |
| `hooks/useVisitedCards.js` | Ce qui a déjà servi (une seule fois par carte) |
| `hooks/useCardNavigation.js` | Passage d'une carte à une autre, bouton « Retour » |
| `hooks/usePuzzleTools.js` + `components/game/PuzzleTools.jsx` | Claviers (téléphone, Morse) : ouverture, saisie partagée, réponses |
| `components/game/GameToasts.jsx` | Messages du jeu et coéquipiers occupés sur un clavier |
| `components/game/GameBoard.jsx` | Le bureau : une boucle sur la séquence des cartes (`Card` ou `MalusCard`), la couche des pénalités et la barre des cartes réduites |
| `components/game/GameHeader.jsx` | Barre du haut (chronomètre, cartes retirées, retour, son, quitter) |
| `components/game/PasswordVictoryPanel.jsx` | Saisie du dernier mot, puis bouton « Terminer la partie » |
| `components/game/MinimizedBar.jsx` | Plateau des cartes réduites |
| `components/game/HistoryModal.jsx` | Fenêtre « Cartes retirées » (bouton de l'en-tête), avec zoom |
| `components/game/PostItZoom.jsx` | Zoom des post-it (rotors) |
| `components/game/HintModal.jsx`, `QuitModal.jsx`, `GameOverModal.jsx` | Fenêtres |
| `components/game/CustomAlert.jsx` + `hooks/useCustomAlert.js` | Messages sous l'en-tête |
| `components/PhoneModal.jsx`, `ClavierMorse.jsx` | Téléphone et clavier Morse |

### Logique

| Fichier | Rôle |
|---|---|
| `game/cardRegistry.js` | État initial et application des retraits (`createCardFlip`) |
| `game/cardsMeta.js` | Accès aux données du YAML |
| `game/boardOrder.js`, `game/boardLayout.js` | Ordre et disposition des cartes (testés) |
| `game/cardKinds.js` | Genre d'une carte (scène, indice, pénalité) |
| `game/GameContext.js` | Contexte de jeu lu par les cartes |
| `game/props.js` | Post-it des rotors (textes tirés de `pages/crypto/enigmaOptions.js`) |
| `utils/cardLocks.js` | Calcul des verrous et de leurs messages (testé) |
| `hooks/usePenalty.js` | Pénalités de temps et alertes (cartes malus, mauvaises réponses) |
| `hooks/useHints.js` | Indices par énigme (blocs `hint` du YAML, gratuits) ; « Révéler la solution » coûte `defaults.hint_penalty` minutes et fait apparaître la carte `reveals` |
| `hooks/useGameTimer.js` | Chronomètre |
| `hooks/useVictoryFlow.js` | Mot de passe final et enregistrement du score |
| `audio/music.js` (testé) + `hooks/useBackgroundMusic.js` | Musique de fond, partagée par l'accueil et le jeu : fondus, bouton muet, reprise de la position |
| `hooks/useSoundEffect.js` | Bruitage d'une fenêtre (téléphone, clavier Morse) ; le bouton muet le coupe aussi, sauf si `MUTE_SILENCES_EFFECTS` (`constants/game.js`) est à `false` |
| `constants/game.js` | Durée de la partie |
| `socket.js` | Client Socket.IO (mode équipe) |
| `i18n/fr.js`, `i18n/en.js` | Textes de l'interface (importés dans `JeuCartes.jsx`, langue choisie à l'accueil) |

### Énigmes et mécaniques

Plus de composant par carte. Les **réponses attendues** sont dans `cards.yml` :

- claviers (téléphone, Morse) : `code` sur la carte qui porte le `tool`, et `unlocks` pour le téléphone (le
  clavier Morse n'apporte pas de carte : il indique comment trouver l'identifiant) ;
- énigmes à choix (cliquer le bon marqueur) : les marqueurs, où les mauvais choix sont des pénalités ;
- mot de passe final : `final_password`.

Le bloc `hint` d'une carte contient les textes de ses indices et `reveals`, la carte obtenue quand le
joueur fait révéler la solution : il doit rester cohérent avec la réponse. Le glisser-déposer de deux
cartes fusionnées est dans `Card.jsx` (`merge` du YAML).

Les outils de cryptographie (`/crypto`, `pages/crypto/`) sont des pages distinctes : écran verrouillé,
cours, analyse fréquentielle, Enigma (calculée par le serveur, `backend/routes/crypto.js`).

### Mode équipe

Le serveur ne connaît pas les règles : chaque navigateur les applique, et le serveur relaie et mémorise
les actions.

| Fichier | Rôle |
|---|---|
| `multiplayer/useRoomGame.js` | Lien de la page avec la room ; `send` ne fait rien en solo |
| `multiplayer/roomSession.js`, `phoneState.js` | Identité du joueur (retour après rechargement), saisie partagée du téléphone |
| `backend/sockets/roomStore.js` | Validation (`cleanAction`) et journal des actions, chronomètre |
| `backend/sockets/rooms.js` | Messages Socket.IO (liste en tête du fichier) |

Les actions sont `visible`, `flipped`, `flip`, `visited`, `penalty` et `complete`. **Tout nouvel effet
sur le plateau** doit passer par l'une d'elles ; un nouveau type d'action demande de l'envoyer
(`send`), de l'accepter dans `cleanAction` et de l'appliquer dans `applyTeamAction`
(`multiplayer/applyTeamAction.js`, testé), qui sert aussi à rejouer le journal après un rechargement.

---

## 7. Où intervenir pour…

| Je veux… | Je modifie |
|---|---|
| Déplacer, ajouter ou retirer un marqueur ; changer sa cible ; changer un prérequis | `frontend/assets-src/cards/cards.yml` (voir `CONVENTIONS.md`) |
| Changer l'image d'une carte | `card-NNN.png` (+ le `.xcf` source) dans `assets-src/cards/` |
| Changer l'apparence des marqueurs (taille, halo, survol, marqueur épuisé) | `.marker*` dans `JeuCartes.css` ; taille : `--marker-size` ; comportement : `components/game/CardMarkers.jsx` |
| Changer le cadre des cartes (bandeaux marine, pastille du numéro, ombre) | `.card*` dans `JeuCartes.css`, couleurs dans `tokens.css` |
| Changer les boutons d'une carte (loupe, réduire) | `.btn-zoom-card`, `.minimize-btn`, `.modal-close` dans `JeuCartes.css` |
| Changer l'ordre ou la disposition des cartes | §4 ci-dessus : `placeCard` dans `game/boardOrder.js` (ordre), `game/boardLayout.js` (chevauchement), `.cards-row` / `.cards-line` (rangées) |
| Changer quelles cartes disparaissent quand une autre est retournée | `removes` de la carte dans `cards.yml` |
| Rendre cliquable le clavier dessiné sur une carte | `tool` et `tool_area` dans `cards.yml` (voir `CONVENTIONS.md`) |
| Changer une réponse d'énigme | `cards.yml` : `code` (téléphone, Morse) ou marqueurs (choix) ; vérifier ensuite le bloc `hint` |
| Changer le mot de passe final | `final_password` dans `cards.yml` |
| Changer la durée, le coût d'une solution révélée, la pénalité des malus | durée (60 min) : `GAME_TIME_SECONDS` dans `constants/game.js` **et** `backend/sockets/roomStore.js` ; solution : `defaults.hint_penalty` dans `cards.yml` ; malus : `defaults.malus` ou `penalty` dans `cards.yml` |
| Changer le texte d'un indice ou un message | indices : blocs `hint` de `cards.yml` (`fr` et `en`) ; messages : `i18n/fr.js` / `en.js` (les deux) ; malus : `cards.yml` |
| Changer l'en-tête ou la barre de réponse | `GameHeader.jsx`, `PasswordVictoryPanel.jsx` (`.game-hud`, `.hud-*` dans le CSS) |
| Changer la police des chaînes à déchiffrer (post-it) | `PostItZoom.jsx`, police `assets/fonts/` (FreeMono Bold, voir `README` du dossier) |
| Changer les polices des éléments de carte | `--font-card` et `--font-card-mono` dans `tokens.css`, fichiers dans `assets/fonts/` (voir son `README`) |
| Ajouter une carte | image + entrée dans `cards.yml` (avec ses `removes`, `needs`… au besoin). Rien à ajouter dans le code |

---

## 8. Pièges connus

- **`@import` en tête de feuille** : dans `JeuCartes.css`, `@import "./tokens.css"`
  doit rester la **première** instruction. Placé après autre chose, il est ignoré
  sans erreur bloquante : les variables (`--color-accent`, `--tn-navy`…) deviennent
  indéfinies et boutons et dégradés perdent leur fond. Vite affiche un avertissement
  à ce sujet : ne pas l'ignorer.
- **Mode équipe** : une modification du plateau faite sans `send` n'est vue que par son auteur.
  Les rooms sont en mémoire : redémarrer le serveur les efface.
- **Dépôt public** : le dépôt est public. Ne jamais y publier la solution du
  jeu (le parcours détaillé est volontairement exclu, `walkthrough.md` est dans
  `.gitignore`), ni les réponses dans les messages de commit ou la documentation.
  Les réponses figurent dans `cards.yml` : un joueur curieux peut les y trouver.
- **Git LFS** : les `.xcf` passent par LFS. Un clone sans `git lfs install` ne
  contient que des pointeurs.
- **Image oubliée** : une carte du YAML sans image (hors pénalités), ou d'une taille différente de
  celle déclarée, fait échouer `make test`. Les tests vérifient aussi que les règles ne citent que
  des cartes existantes, que les prérequis ne bouclent pas et que chaque clavier a sa réponse.

---

## 9. Tests et outils

```bash
make dev      # backend (3001, --watch) + frontend Vite avec rechargement (5173)
make run      # build puis tout servi sur http://localhost:3001
make test     # tests backend + frontend
```

**Mode test** (serveur de développement seulement, partie solo) : ouvrir `http://localhost:5173/jeu?test`.
Un panneau en bas à gauche arrête le chronomètre et pose sur le plateau, face cachée, les cartes dont on
tape les numéros ; on les retourne ensuite comme en jeu (leurs retraits s'appliquent). L'onglet s'en souvient :
on peut relancer une partie depuis l'accueil, en anglais par exemple ; `?test=0` le quitte. Code dans
`frontend/src/dev/`, absent de la version de production.

- Tests frontend : `vitest` (`game/cardsMeta`, `game/boardOrder`, `game/boardLayout`, `utils/cardLocks`, `multiplayer/applyTeamAction`, `audio/music`,
  `utils/time`, `crypto/cryptoConstants`, fichiers `*.test.js`).
- Tests backend : `roomStore.test.js`, `rooms.socket.test.js` (vrais sockets), `scores.test.js`, `cryptoEnigma.test.js`.
- Pour vérifier un marqueur, ouvrir la carte et survoler : le halo cyan et le
  tooltip doivent apparaître ; les marqueurs verrouillés ou épuisés ne réagissent pas.
- Aucun test automatique ne couvre le parcours complet : lors du refactoring du plateau,
  un script local rejouait la partie dans Chrome sans interface (non versionné). À
  défaut, un essai à la main du parcours après chaque modification de `JeuCartes.jsx`, de ses hooks,
  `Card.jsx` ou des règles de `cards.yml` reste nécessaire.
- Les marqueurs de **toutes** les cartes se contrôlent d'un coup en affichant
  une planche de captures (voir l'historique du projet, dossier local `review/`,
  non versionné).
