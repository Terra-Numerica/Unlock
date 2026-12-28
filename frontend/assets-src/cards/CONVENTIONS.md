# Conventions pour les sources des cartes (Gimp)

Les fichiers `.xcf` de ce dossier sont les **sources** des images des cartes.
Les PNG exportés (`card-NNN.png`), qui sont lus par le jeu, en sont des produits
dérivés : on ne les retouche jamais directement.

> Les valeurs marquées **À DÉCIDER** sont des propositions à valider avant de
> produire la première carte. Une fois fixées, les consigner ici.

## 1. Ce qui est dans l'image, et ce qui n'y est pas

| Dans l'image (calques Gimp) | En HTML (jamais dans l'image) |
|---|---|
| Fond (photo ou illustration) | Marqueurs cliquables (pastilles numérotées) |
| Texte de l'énigme : chiffres, clés, messages chiffrés | Zones cliquables, infobulles |
| Éléments faisant partie de la scène (ex. un numéro peint sur un objet) | Numéro de la carte |
| | Légendes traduites (`legends` dans `cards.yml`) : ne pas les dessiner |
| | Cartes requises (« il vous faut la carte N »), dans le header |
| | Boutons d'action (réduire, indice, clavier), dans le header |
| | Halo, bordure et fond bleu de la carte |

Règle simple : **si l'élément peut changer de place, d'état ou de style sans
que l'énigme change, il est en HTML.** Les positions des marqueurs vivent dans
les métadonnées, pas dans l'image.

Les cases barrées (« carte plus nécessaire ») et les cases vertes
(« il vous faut la carte N ») n'existent plus dans l'image : les premières sont
supprimées, les secondes deviennent des pastilles HTML dans le header (§ 1 bis).

## 1 bis. La carte à l'écran

Une carte affichée est un **format carte à jouer 5:7** composé en CSS autour de
l'image, qui est **carrée** :

```
┌───────────────────┐   largeur de carte = L (ex. 350 px)
│ (23)  [⌨][💡][–]  │   bandeau marine, hauteur (1,4 L − art) / 2 ≈ 0,245 L
│                   │   à gauche : cartes requises ; à droite : actions
│ ┌───────────────┐ │
│ │ illustration  │ │   image carrée, largeur art = L − 2 × 4,5 % L ≈ 0,91 L,
│ │   (l'image)   │ │   centrée verticalement, coins arrondis (6 px)
│ └───────────────┘ │
│  footer   ( 26 )  │   numéro de la carte (carte révélée uniquement)
└───────────────────┘
```

- Le fond du corps de la carte est un dégradé de `--tn-navy-3` à `--tn-navy`
  (palette Terra Numerica, `src/styles/tokens.css`).
- Le halo et la bordure prennent la couleur du type de carte : doré (scène),
  cyan (indice), rouge (malus, une fois révélée). Voir `src/game/cardKinds.js`.
- **Le dos** est commun à toutes les cartes : une seule image de texture
  (`card-back.png`), sans numéro. Le numéro de la carte est ajouté en HTML,
  centré, avec les mêmes règles de style que celui du footer.
- Les positions des marqueurs et des zones cliquables sont des
  **pourcentages de l'illustration**, pas de la carte entière.
- Les **cartes requises** s'affichent dans le header, à gauche, en pastilles
  vertes : trois au plus sont prévues (c'est le maximum actuel, carte 88). Leur
  état (carte déjà obtenue ou non) vient du jeu, pas de l'image.

## 1 ter. Métadonnées (`cards.yml`)

Les positions des marqueurs, les dépendances et les règles de chaque carte sont dans
`assets-src/cards/cards.yml`, à côté des sources :

```yaml
final_password: MOT      # le mot qui termine la partie

defaults:
  hint_penalty: 5        # minutes perdues pour faire révéler une solution
  size: [800, 800]       # taille standard des images de carte, en pixels
  malus:                 # valeurs par défaut des cartes pénalité
    penalty: 5           # minutes
    message:
      fr: "Erreur : vous perdez {penalty} min."
      en: "Error: you lose {penalty} min."

cards:
  - id: 26
    # size: [800, 800]   # à ne renseigner que pour une carte qui déroge au standard
    needs: [23]          # cartes requises, affichées dans le header (sans position)
    markers:             # points cliquables, positionnés sur l'illustration
      - id: 37           # carte ouverte par le marqueur
        type: scene      # scene | clue | malus : nature de la carte cible
        pos: [342, 649]  # pixels, relevés dans Gimp
  - id: 4
    markers:
      - id: 50
        type: clue
        hidden: true     # aucun dessin : l'indice fait partie de l'énigme
        pos: [467, 534]
  - id: 13
    needs: [78]
    markers:
      - id: 11
        type: clue
        free: true       # non verrouillé par les `needs` de la carte
        pos: [169, 532]
  - id: 11
    markers:
      - prop: rotor-2    # objet à agrandir, pas une carte
        type: prop
        pos: [218, 395]
        size: [176, 160] # (facultatif) zone cliquable rectangulaire centrée sur `pos`, en pixels
  - id: 26
    tool: phone          # bouton « clavier » de la carte : phone (téléphone) ou morse
    tool_area: [x, y, w, h]  # (facultatif) le clavier dessiné devient cliquable : coin haut gauche + taille, en pixels
  - id: 23
    french_answer: [40, 40]   # (facultatif) centre du drapeau français, en pixels : affiché en anglais
                              # seulement, sur les cartes dont l'énigme demande une réponse en français
    legends:             # légendes écrites par-dessus l'image, dans la langue du joueur
      - pos: [368, 663]  # centre du texte, en pixels
        size: 24         # (facultatif) hauteur des caractères, en pixels de l'image ; 28 par défaut
        width: 720       # (facultatif) largeur avant retour à la ligne ; 90 % de l'image par défaut
        color: "#ffffff" # (facultatif) blanc par défaut
        bold: true       # (facultatif) en gras
        align: left      # (facultatif) left, right ou center (défaut), à l'intérieur de `width`
        text:
          fr: "Légende"  # "\n" force un retour à la ligne
          en: "Caption"
      - {pos: [604, 147], text: "C H I F F  R E", monospace: true}
                       # texte identique dans les deux langues : une simple chaîne ;
                       # monospace : chasse fixe, pour aligner des colonnes avec des espaces
  - id: 71
    demo:                # (facultatif) bouton indice : animation sur un exemple, sans pénalité
      type: caesar       # ou vigenere, ou ascii (message en majuscules, ni `shift` ni `key`)
      shift: 3           # caesar : le décalage ; vigenere : `key: {fr: "…", en: "…"}` à la place
      message: {fr: "…", en: "…"}   # message en clair, codé par l'animation, sans rapport avec l'énigme
                         # type: enigma, seul : l'animation de la machine de l'ordinateur du professeur
    notice:              # (facultatif) message affiché une fois, quelques secondes
      with: [74]         # (facultatif) attendre que ces cartes soient aussi retournées
      text:
        fr: "Message"
        en: "Message"
  - id: 59
    label: "58-91"       # numéro affiché au joueur
    merge: [58, 91]      # carte obtenue en fusionnant ces deux cartes : on glisse 91 sur 58
    face_up: true        # apparaît déjà retournée (rien à retourner)
  - id: 2
    type: malus          # carte pénalité : pas d'image, rendue en HTML
    # penalty: 10        # (facultatif) minutes, sinon defaults.malus.penalty
    # message: {fr: "…", en: "…"}   # (facultatif) sinon defaults.malus.message
```

Les règles du jeu (les réponses ci-dessous sont fictives) :

```yaml
  - id: 1
    type: scene          # photo de lieu : ouvre une rangée sur le bureau
    start: true          # posée sur le bureau au début de la partie
  - id: 11
    removes: [13, 78]    # cartes retirées quand celle-ci est retournée
  - id: 22
    opens: crypto        # la retourner ouvre l'ordinateur du professeur
  - id: 26
    tool: phone
    code: MOT            # réponse attendue au clavier
    unlocks: 37          # téléphone : carte obtenue avec la bonne réponse (le clavier Morse n'en donne pas)
    hint:
      title: {fr: "Titre de l'énigme", en: "Puzzle title"}
      steps:             # indices donnés un par un, dans les deux langues
        - {fr: "Premier indice", en: "First hint"}
        - {fr: "Deuxième indice", en: "Second hint"}
      reveals: 37        # carte obtenue si le joueur fait révéler la solution
```

- `size` est la taille du PNG tel qu'exporté : `defaults.size` (800×800) pour
  toutes les cartes, avec une surcharge possible par carte. Un test la compare à
  celle du fichier : si l'image est réexportée à une autre taille, le test échoue
  tant que les positions n'ont pas été relevées à nouveau. Les cartes sans image
  (pénalité) n'en ont pas.
- `needs` n'a pas de position : seules les cartes requises sont listées. Tant
  qu'elles ne sont pas obtenues, **les marqueurs de la carte sont verrouillés**
  (sauf ceux marqués `free: true`). Une carte fusionnée compte pour ses deux
  moitiés : avoir la 59 satisfait un `needs` sur 58 ou sur 91. Les `needs` des
  cartes requises comptent aussi : si A demande B, qui demande C, il faut B et C.
- `pos` est le centre du marqueur, en **pixels de l'image exportée**, depuis le
  coin haut gauche : c'est la valeur affichée par Gimp sous le curseur. Le jeu la
  convertit en fraction de l'image (`pos / size`), donc la résolution d'affichage
  n'a aucune importance.
- Règle d'or : **ne pas redimensionner l'image après avoir relevé les positions**.
  Si on change la taille d'export, il faut relever à nouveau.
- Tous les marqueurs ont le **même aspect**, quelle que soit la carte cible :
  une couleur différente trahirait les cartes pénalité. Le `type` ne sert qu'à la
  logique (un test vérifie qu'un marqueur est `malus` exactement quand sa cible
  est une carte `malus`).
- `tool_area` : rectangle de l'illustration (coin haut gauche, largeur, hauteur,
  en pixels de l'image, comme `pos`) qui ouvre le clavier au clic, avec une
  lueur au survol. Le bouton de l'en-tête reste disponible. Une sélection
  rectangulaire dans Gimp affiche exactement ces quatre valeurs.
- `hidden: true` : pas de pastille, seulement la lueur au survol (un nombre qui
  fait partie de l'énigme, comme sur la carte 4).
- `prop` : un objet de la scène qu'on peut agrandir (post-it des rotors). Il
  reste **dans l'image** ; le marqueur est invisible et ouvre un zoom généré en
  HTML (`src/game/props.js`), dont le texte vient du code (le câblage des rotors
  de l'Enigma), jamais d'une image.
- `label` : numéro montré au joueur quand il diffère de l'identifiant (59 → « 58-91 »).
- `type: malus` sur une carte : pas d'image ; carte rouge avec le message
  `defaults.malus.message` (ou le sien) dans la langue de la partie, et la
  pénalité en minutes de `defaults.malus.penalty` (ou la sienne).

## 2. Fichiers et nommage

- Source : `assets-src/cards/card-NNN.xcf` ; export : `card-NNN.png`.
  `NNN` = identifiant de la carte **sur 3 chiffres** (`card-001`, `card-026`,
  `card-097`), séparé de la racine par un tiret : le classement par nom suit
  l'ordre des cartes et les traitements automatiques s'écrivent simplement. Trois
  chiffres plutôt que deux pour laisser de la place, y compris pour d'autres jeux
  du même type.
- Un seul fichier par carte : il n'y a **plus de dos par carte**. Le dos commun
  est `card-back.png`.
- Dans le YAML, l'identifiant reste un entier ; le nom du fichier se construit à
  partir de lui (`card-` + id sur 3 chiffres + `.png`), à un seul endroit du code.
- Les fichiers qui ne sont pas des cartes (illustrations de jeu, etc.) ne suivent
  pas cette règle. Les post-it des rotors ne sont plus des images : voir `prop`.

## 3. Calques

Nommer les calques de bas en haut, avec ces préfixes :

| Préfixe | Contenu | Exemple |
|---|---|---|
| `bg-` | Fond | `bg-photo`, `bg-uni` |
| `deco-` | Éléments de scène sans enjeu pour l'énigme | `deco-ombre` |
| `txt-` | Texte de l'énigme (calque texte Gimp, pas rastérisé) | `txt-enonce`, `txt-cle` |
| `ref-` | Repères de travail, **masqués à l'export** | `ref-guides` |

- Garder les calques texte **en mode texte** : ne pas les fusionner ni les
  rastériser, pour pouvoir corriger une faute plus tard.
- Un calque = une idée. Pas de calque « Copie de … ».
- Ne pas laisser de calque caché autre que `ref-`.

## 4. Format et résolution

L'existant est incohérent : les versos font presque tous 1125×1125, les rectos
vont de 523 à 1622 px, la plupart autour de 805 px.

- **Image carrée**, exportée en PNG 8 bits RVB, sans transparence. Le format 5:7
  de la carte est fait par le CSS : **ne pas ajouter de marge ni de bandeau dans
  l'image**. Un écart d'un pixel entre largeur et hauteur est sans conséquence.
- **Taille standard : 800×800 px** pour toutes les cartes, de façon que le texte
  en calques ait la même taille apparente d'une carte à l'autre. À l'écran,
  l'illustration fait environ 318 px (carte de 350 px) et 518 px en zoom ; 800 px
  couvre l'affichage normal sur écran haute densité. Une carte peut déroger à ce
  standard en le déclarant dans `cards.yml`.
- Ne jamais agrandir une image pour atteindre une taille : cela alourdit le
  fichier sans ajouter de détail.
- Profil colorimétrique : sRGB. Pas de métadonnées inutiles à l'export.
- Poids cible : sous ~500 Ko par PNG. Si on dépasse, passer par une
  quantification ou JPEG uniquement pour les fonds photo sans transparence
  (le nom d'export doit alors rester `.png` tant que le code ne change pas).

## 5. Texte

- **Police des chaînes à déchiffrer** (post-it des rotors, clés, messages
  chiffrés) : **FreeMono Bold**, police à chasse fixe. Le zoom HTML des post-it
  (`.postit-zoom`) utilise la même, embarquée dans le jeu
  (`src/assets/fonts/`, licence GPL avec exception pour les polices), avec
  Courier New en repli.
- **Police des éléments de carte** (marqueurs, numéro du pied de carte,
  pastilles « requises », dos) : **Liberation Sans** (équivalent d'Arial, licence
  OFL), embarquée sous le nom « Card Sans » (`--font-card` dans `tokens.css`),
  et FreeMono Bold pour le numéro du pied (`--font-card-mono`). Embarquées pour
  que la mise en page et le centrage vertical soient identiques partout.
- **Police du texte courant (énoncés, légendes)** : À DÉCIDER, une seule
  famille libre de droits : `__________`.
- **Tailles** : À DÉCIDER, un barème par type :
  - énoncé : `____` px
  - clé / message à déchiffrer (police à chasse fixe recommandée) : `____` px
  - légende : `____` px
- Couleurs : texte sur fond sombre `#ffffff`, sur fond clair `#111111`.
  Contraste minimum 4,5:1 avec le fond ; sinon ajouter un voile semi-opaque
  dans un calque `deco-`.
- Pour les chaînes à déchiffrer, **copier-coller depuis une source unique**
  (fichier de solutions) : ne jamais retaper à la main.
- Lisibilité : après export, afficher la carte à la taille d'écran réelle
  (~350 px de large) et vérifier qu'on lit tout sans zoomer.

## 6. Marges et zones à ne pas encombrer

Le numéro de la carte et les boutons d'action sont dans le header et le
footer, **hors de l'image** : il n'y a donc plus de coin à réserver dans
l'illustration. Restent les marqueurs HTML, qui se superposent à l'image :

- Marge de sécurité de **3 %** sur chaque bord de l'image (les coins sont
  arrondis et la bordure la touche presque).
- Ne pas placer de texte utile sous un marqueur : consulter la liste des
  marqueurs de la carte dans les métadonnées avant de composer.
- Il n'y a pas de zone à garder pour les cartes requises : elles sont dans le
  header.

## 7. Export

1. Masquer les calques `ref-`.
2. `Fichier › Exporter sous…` avec le nom PNG défini plus haut.
3. Vérifier la taille de l'image (§ 4) et le poids du fichier.
4. Contrôler la carte dans le jeu (`make dev`, page `/jeu`) : lisibilité,
   absence de recouvrement par les marqueurs, image bien dans le cadre de la
   carte (marge latérale, coins arrondis).
5. Enregistrer le `.xcf`, puis commiter **le `.xcf` et le PNG ensemble**,
   dans le même commit, avec un message de la forme
   `Carte 16 : recréation du fond, texte en calques`.

## 8. Stockage des sources

- Les `.xcf` pèsent plusieurs Mo : ils passent par **Git LFS**
  (`frontend/assets-src/**/*.xcf`, règle dans `.gitattributes`). Il faut
  `git-lfs` installé avant de commiter.
- Ne jamais garder les sources uniquement sur un poste personnel : tout `.xcf`
  utilisé pour produire un PNG du jeu doit être dans le dépôt.
- Noter l'origine de chaque fond (photo de stock, génération IA, création)
  dans le fichier `SOURCES.md` voisin, avec licence ou outil utilisé, avant
  toute mise en ligne publique.

## 9. Fonds générés par IA

- Aucun texte, chiffre ou symbole utile à l'énigme dans la génération :
  tout le texte est ajouté en calques (§ 5).
- Conserver le prompt, l'outil et la date dans `SOURCES.md`.
- Pour les scènes liées (même pièce vue sous deux angles), garder la même
  description de base pour conserver la cohérence visuelle.
- Vérifier que l'image ne contient pas de texte involontaire (enseignes,
  tampons) avant de l'intégrer.

## 10. Checklist avant commit

- [ ] Nommage des fichiers et des calques conforme
- [ ] Texte en calques texte, police et tailles du barème
- [ ] Cases barrées et cases vertes absentes de l'image
- [ ] Marqueurs et cartes requises renseignés dans `cards.yml` (types cohérents avec les cartes cibles)
- [ ] Image carrée 800×800 (ou taille déclarée dans `cards.yml`), sans bandeau ni marge ajoutés
- [ ] Aucune information utile sous un marqueur ni dans la marge de 3 %
- [ ] Format et poids respectés
- [ ] Positions relevées sur l'image telle qu'exportée
- [ ] Carte vérifiée dans le jeu
- [ ] `.xcf` et PNG commités ensemble
- [ ] Origine du fond notée dans `SOURCES.md`
