# Conventions pour les sources des cartes (Gimp)

Les fichiers `.xcf` de ce dossier sont les **sources** des images de
`frontend/src/assets/cards/`. Les PNG exportés sont des produits dérivés :
on ne les retouche jamais directement.

> Les valeurs marquées **À DÉCIDER** sont des propositions à valider avant de
> produire la première carte. Une fois fixées, les consigner ici.

## 1. Ce qui est dans l'image, et ce qui n'y est pas

| Dans l'image (calques Gimp) | En HTML (jamais dans l'image) |
|---|---|
| Fond (photo ou illustration) | Marqueurs cliquables (pastilles numérotées) |
| Texte de l'énigme : chiffres, clés, messages chiffrés, énoncés | Zones cliquables, infobulles |
| Éléments faisant partie de la scène (ex. un numéro peint sur un objet) | Numéro de la carte |
| | Boutons d'action (réduire, indice, clavier), dans le header |
| | Halo, bordure et fond bleu de la carte |

Règle simple : **si l'élément peut changer de place, d'état ou de style sans
que l'énigme change, il est en HTML.** Les positions des marqueurs vivent dans
les métadonnées, pas dans l'image.

Les cases barrées (« carte plus nécessaire ») n'existent plus.

## 1 bis. La carte à l'écran

Une carte affichée est un **format carte à jouer 5:7** composé en CSS autour de
l'image, qui est **carrée** :

```
┌───────────────────┐   largeur de carte = L (ex. 350 px)
│  header           │   bandeau marine, hauteur (1,4 L − art) / 2 ≈ 0,245 L
│  [clavier][💡][–] │   actions de la carte, alignées à droite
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
- Le dos de la carte reçoit le même traitement et doit donc aussi être carré.
- Les positions des marqueurs et des zones cliquables sont des
  **pourcentages de l'illustration**, pas de la carte entière.

## 2. Fichiers et nommage

- Source : `assets-src/cards/cardNN-front.xcf` et `cardNN-back.xcf`
  (`NN` = numéro de la carte, sans zéro de tête, comme les PNG actuels).
- Export : `src/assets/cards/cardNN-front.png` et `cardNN-back.png`
  (mêmes noms que l'existant, pour ne rien changer dans le code).
- Une carte = un `.xcf` par face. Ne pas mélanger les deux faces.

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

- **Image carrée, 1125×1125 px pour toutes les faces** (la taille des versos),
  exportée en PNG 8 bits RVB, sans transparence. Le format 5:7 de la carte est
  fait par le CSS : **ne pas ajouter de marge ni de bandeau dans l'image**.
- À l'écran, l'image est affichée à environ 0,91 × la largeur de la carte
  (318 px pour une carte de 350 px) : pour 1125 px de côté, il y a de la marge
  pour un affichage net, y compris sur écran haute densité.
- Profil colorimétrique : sRGB. Pas de métadonnées inutiles à l'export.
- Poids cible : sous ~500 Ko par PNG. Si on dépasse, passer par une
  quantification ou JPEG uniquement pour les fonds photo sans transparence
  (le nom d'export doit alors rester `.png` tant que le code ne change pas).

## 5. Texte

- **Police** : À DÉCIDER, une seule famille pour tout le jeu, libre de droits
  (ex. famille Open Sans ou équivalent). La nommer ici : `__________`.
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
- Prévoir de la place pour les marqueurs « il vous faut la carte N », en haut à
  gauche de l'image, quand la carte en a.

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

- Les `.xcf` pèsent plusieurs Mo : utiliser **Git LFS** pour
  `frontend/assets-src/**/*.xcf` si la collection dépasse quelques dizaines de
  fichiers.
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
- [ ] Image carrée 1125×1125, sans bandeau ni marge ajoutés
- [ ] Aucune information utile sous un marqueur ni dans la marge de 3 %
- [ ] Format et poids respectés
- [ ] Carte vérifiée dans le jeu
- [ ] `.xcf` et PNG commités ensemble
- [ ] Origine du fond notée dans `SOURCES.md`
