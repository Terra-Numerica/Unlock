// Texts of the tools of the professor's computer (/crypto), apart from the ones of the game (../fr.js).
export const cryptoFr = {
  locale: "fr-FR",
  percent: " %",
  close: "Fermer",
  instructions: "Instructions",
  shell: {
    powerOff: "Éteindre l’ordinateur",
    postit: "Mot de passe :",
    taskbar: "Barre des tâches",
    desktop: "Bureau",
  },
  lock: {
    heading: "Ordinateur du professeur : session verrouillée",
    user: "Utilisateur",
    password: "Mot de passe",
    unlock: "Déverrouiller",
    wrongPassword: "Mot de passe incorrect",
  },
  desktop: { heading: "Station de décryptage : ordinateur du professeur" },
  items: {
    cours: "cours_crypto.txt",
    frequences: "Analyse fréquentielle",
    enigma: "Enigma",
  },
  cours: { content: "Contenu", secret: "Mot secret" },
  enigma: {
    title: "Machine Enigma",
    helpIntro:
      "Enigma est une machine à chiffrer utilisée pendant la Seconde Guerre mondiale. Chaque lettre traverse trois rotors, un réflecteur, puis de nouveau les trois rotors. Les rotors sont réglés sur leur position de départ.",
    helpSteps: [
      "Choisissez le câblage de chacun des trois rotors dans les listes : un câblage est un alphabet mélangé de 26 lettres, sans doublon.",
      "Le réflecteur est fixe, vous n’avez rien à régler.",
      "Saisissez le texte à traiter puis validez : la machine affiche le message obtenu.",
    ],
    helpOutro:
      "Si le résultat n’a pas de sens, vérifiez le choix et l’ordre des rotors : le moindre échange donne un message illisible.",
    choose: "-- Choisissez une valeur --",
    rotor1: "1er rotor",
    rotor2: "2e rotor",
    rotor3: "3e rotor",
    reflector: "Réflecteur",
    text: "Texte",
    textPlaceholder: "Texte à déchiffrer",
    submit: "Soumettre",
    computing: "Calcul…",
    serverError: "Erreur serveur",
    noServer: "Impossible de contacter le serveur.",
    invalidRotors:
      "Chaque rotor doit contenir exactement les 26 lettres de l’alphabet, sans doublon. Corrigez votre sélection.",
    result: "Message traité",
  },
  freq: {
    title: "Outil d’analyse fréquentielle",
    helpIntro:
      "Dans une langue, certaines lettres reviennent bien plus souvent que d’autres. Si un texte a été chiffré en remplaçant chaque lettre par une autre, la lettre la plus fréquente du message chiffré correspond probablement à l’une des lettres les plus fréquentes de la langue.",
    helpSteps: [
      "Comparez, dans « Fréquences », la colonne « Texte » avec la « Référence français » : les pourcentages sont calculés sur la longueur totale du texte.",
      "Saisissez deux lettres dans « Échanger » puis cliquez sur « Appliquer » : elles sont échangées partout dans le texte courant, et les fréquences se mettent à jour.",
      "Recommencez jusqu’à obtenir un texte qui a du sens. « Réinitialiser » revient au texte de départ.",
    ],
    helpOutro: "Le texte original, en haut, sert de point de repère.",
    frequencies: "Fréquences",
    textColumn: "Texte",
    referenceColumn: "Référence français",
    original: "Texte original (référence)",
    swap: "Échanger",
    sourceLetter: "Lettre source",
    targetLetter: "Lettre cible",
    apply: "Appliquer",
    reset: "Réinitialiser",
    current: "Texte courant",
  },
};
