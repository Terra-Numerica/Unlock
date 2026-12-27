export function createHintsData(actions) {
  // setCardVisible(id, bool) / setCardFlipped(id, bool): put a card on the board / flip it;
  // handleSafeCardClick: once-per-card guard
  const { setCardVisible, setCardFlipped, handleSafeCardClick } = actions;

  return {
    card26: {
      title: "Accès au bureau",
      steps: [
        "Le nom du professeur est lié à l'astre de la nuit (carte 23).",
        "Chaque lettre du nom trouvé doit être tapée sur le vieux téléphone.",
        "Pour chaque lettre, appuyez sur la touche correspondante autant de fois que sa position (ex: pour 'C', appuyez 3 fois sur le '2').",
      ],
      solve: () => {
        setCardVisible(37, true);
        setCardFlipped(1, true);
        setCardFlipped(26, true);
      },
    },
    card13: {
      title: "Tiroir Braille",
      steps: [
        "Les points sur le tiroir sont une écriture tactile.",
        "Cherchez dans la bibliothèque une table de correspondance (carte 78).",
        "Traduisez les 4 caractères un par un pour former un code à 4 chiffres.",
      ],
      solve: () => {
        handleSafeCardClick("reveal-11", () => setCardVisible(11, true));
        setCardFlipped(13, true);
      },
    },
    card56: {
      title: "Cadenas de César",
      steps: [
        "Un empereur romain a laissé un message crypté sur un post-it (74).",
        "Utilisez la règle de décalage trouvée dans l'armoire (71).",
        "Décalez chaque lettre du message vers l'arrière dans l'alphabet pour trouver le mot de passe.",
      ],
      solve: () => {
        setCardVisible(62, true);
        setCardFlipped(56, true);
      },
    },
    card31: {
      title: "Le livre Océan",
      steps: [
        "Les symboles UV sur le mur (67) sont la clé pour ouvrir le livre.",
        "Convertissez ces symboles en chiffres grâce à la table (62).",
        "Le résultat vous indique une page précise du livre 'Océan Sauvage'.",
      ],
      solve: () => {
        handleSafeCardClick("reveal-4", () => setCardVisible(4, true));
        setCardFlipped(31, true);
      },
    },
    card50: {
      title: "Identifiant Machine",
      steps: [
        "Le mot surligné dans le livre doit être traduit en Morse (carte 75).",
        "Une fois traduit, ne gardez que le rythme des signaux.",
        "Comptez précisément le nombre de points présents entre chaque tiret pour obtenir une suite de chiffres.",
      ],
      solve: () => {
        setCardVisible(88, true);
        setCardFlipped(50, true);
      },
    },
    card88: {
      title: "Mot de passe Ordinateur",
      steps: [
        "Quatre animaux apparaissent sous la lampe UV. Notez leur ordre.",
        "Chaque animal a une valeur cachée dans les livres de la bibliothèque (14).",
        "Assemblez les nombres des animaux dans l'ordre de leur apparition pour créer le code final.",
      ],
      solve: () => {
        handleSafeCardClick("reveal-96", () => setCardVisible(96, true));
        setCardFlipped(88, true);
      },
    },
    card96: {
      title: "Énigme du Chiffrement",
      steps: [
        "Observez bien le texte crypté sur la carte. Il ne semble pas suivre un décalage simple.",
        "L'énigme mentionne un système où la clé change à chaque lettre (poly-alphabétique).",
        "Cherchez parmi les propositions le nom d'un célèbre diplomate français connu pour ce type de chiffre.",
      ],
      solve: () => {
        handleSafeCardClick("reveal-97", () => setCardVisible(97, true));
        setCardFlipped(96, true);
      },
    },
    card97: {
      title: "Décryptage du Code",
      steps: [
        "Les suites de chiffres en bas de la carte correspondent à des mots convertis.",
        "Utilisez le code A=65, B=66... (Code ASCII) pour traduire les nombres en lettres.",
        "Un seul de ces codes correspond à un mot de passe logique lié à la sécurité ou au système.",
      ],
      solve: () => {
        handleSafeCardClick("reveal-55", () => setCardVisible(55, true));
        setCardFlipped(97, true);
      },
    },
  };
}
