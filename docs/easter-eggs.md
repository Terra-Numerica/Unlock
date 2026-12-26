# Easter eggs du jeu

Petits détails cachés que les joueurs peuvent remarquer (ou pas). Aucun n'est nécessaire pour finir la partie.
Liste à compléter au fil du développement.

## Ordinateur du professeur (`/crypto`)

| Détail | Où le trouver |
|---|---|
| **Le clavier change de disposition selon la langue** : AZERTY en français, QWERTY en anglais | Regarder le clavier du portable, après avoir lancé le jeu dans l'une ou l'autre langue (`?lang=` dans l'adresse de l'onglet). Images générées par `frontend/assets-src/keyboard/make-keyboard.mjs`. |
| **L'horloge est celle du joueur** (heure réelle) | Barre des tâches, et écran verrouillé avec la date du jour. |
| **La touche ON/OFF du clavier marche** et sa diode verte s'éteint | Touche à droite de la rangée des touches de fonction : elle éteint l'ordinateur comme le bouton du haut. |
| **Le post-it** collé sur le couvercle donne le mot de passe de la session | Visible uniquement sur l'écran verrouillé. |
| **Le nom d'utilisateur** de l'ordinateur est le nom du professeur | Écran verrouillé (champ fixe, avec un cadenas). |
| **Le fond d'écran** porte le logo de Terra Numerica en filigrane | Coin inférieur droit du bureau. |

## Cartes et clavier Morse

| Détail | Où le trouver |
|---|---|
| **Un mot en Morse sous le manipulateur** de la carte 50 : « LOVE » | Ligne de points et de traits sous l'image du manipulateur, en bas à droite de l'écran de l'ordinateur. |
| **Le clavier Morse joue un vrai message** : « CECI EST UN MESSAGE IMPORTANT » (il ne sert pas à l'énigme) | Écouter la boucle sonore pendant que le clavier est ouvert (`ClavierMorse`) ; point de 100 ms, trait de 300 ms. |

## À ajouter

- Les idées qui viendront ; une ligne par détail, avec où le trouver.
