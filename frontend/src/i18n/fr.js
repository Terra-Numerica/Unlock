export const fr = {
  projectTitle: "PROJET DE BUT3",
  partner: "En partenariat avec",
  info: {
    ariaLabel: "Informations sur le projet",
    origin:
      "Version débranchée (manuelle) : escape game réalisé à partir d'un projet de Master mené par Julien Gaultier et Allan Clerc dans le cadre d'un projet MAM4 de Polytech en janvier 2024.",
    description:
      "Version branchée (en ligne => version actuelle du site) : projet de BUT 3 de l'IUT de Sophia Antipolis, réalisé dans le cadre d'une SAE pour Terra Numerica.",
    membersTitle: "Membres du projet initial",
    members: [
      "Ben Hassine Sofiane",
      "Coutton Aurélien",
      "Gouiame Basma",
      "Labarthe Thibault",
      "Leong Foc Sing Andhy Raharison",
      "Thiaw Khadidja",
    ],
    revisionTitle: "Version révisée (2026)",
    revisionAuthor: "Pascual Eric (Terra Numerica Sophia)",
    version: "Version"
  },
  subtitle: "ESCAPE GAME VERSION WEB",
  missionTitle: "Mission cryptographie :\nrécupérer un cours",
  terminalLines: [
    "Le professeur est parti, mais il revient dans 1 heure.",
    "Infiltrez son bureau.",
    "Décryptez les codes.",
    "Récupérez le support du cours que vous avez manqué.",
    "Le temps vous est compté...",
  ],
  placeholder: "Votre pseudonyme...",
  pseudoHelp: "Lettres, chiffres, tiret ou espace, 15 maximum",
  pseudoRequired: "Veuillez saisir votre pseudonyme",
  startGame: "DÉMARRER L'AVENTURE",
  rulesBtn: "Règles du jeu",
  soundOn: "Activer le son",
  soundOff: "Couper le son",
  rulesTitle: "Règles de la Mission",
  rulesContent: [
    "Bienvenue dans un escape game consacré à la cryptographie, l’art de protéger et de décoder des messages. Vous avez manqué un cours essentiel pour l’examen à venir : le support du professeur est enfermé dans son bureau. Votre mission : le récupérer en résolvant une série d’énigmes qui vous font découvrir et manipuler des techniques de chiffrement. Chaque énigme résolue vous donne de nouveaux indices qui vous rapprochent de l’objectif final.",
    "Le jeu se joue seul (mode solo) ou en équipe (mode multijoueur).",
    "En mode multijoueur, une room correspond à une équipe : tous les joueurs de la room coopèrent, avec le même plateau de cartes et le même chronomètre, pour atteindre ensemble l’objectif. Il n’y a pas d’adversaire : le seul ennemi, c’est le temps.",
    "Déroulement type : un joueur crée la room (de 2 à 7 joueurs) et communique le code aux autres ; chacun rejoint la room avec son pseudo et se déclare prêt ; le créateur lance alors la partie pour toute l’équipe.",
    "Pendant la partie, ce que fait un joueur (cartes retournées, retirées ou découvertes) est visible par toute l’équipe, et une carte malus pénalise tout le monde. Répartissez-vous les cartes et les énigmes, et partagez vos découvertes à voix haute. Un joueur déconnecté peut revenir en rechargeant la page : il retrouve le plateau de l’équipe. À la victoire, l’équipe n’occupe qu’une seule ligne du classement.",
    "Chaque partie dure au maximum 60 minutes.",
    "Les cartes sont votre principal outil : observez-les, cliquez sur les numéros repérés pour en découvrir de nouvelles, et cherchez les indices qu’elles contiennent.",
    "Faites attention aux cartes malus : chacune entraîne une pénalité importante, avec une perte de temps d’au moins 5 minutes.",
    "Les énigmes sont variées et font appel à de nombreux systèmes de décodage tels que : le code Morse, le chiffrement de César, la machine Enigma, le chiffrement de Vigenère, et bien d’autres.",
    "La rapidité est un atout important, mais prendre le temps d’analyser les indices peut parfois faciliter la résolution d’une série d’énigmes.",
    "Pour gagner, le joueur ou l’équipe doit résoudre toutes les énigmes avant la fin du temps imparti et mettre la main sur le support de cours.",
    "Bonne chance à vous, chers détectives !!!"
  ],
  close: "Fermer",
  modes: {
    solo: "Mode solo",
    multi: "Mode multijoueur"
  },
  quitModal: {
    title: "Voulez-vous vraiment quitter la partie ?",
    yes: "OUI",
    no: "NON"
  },
  // cards taken off the board by the game ({cards}: their numbers)
  board: {
    cardRemoved: "Carte retirée du plateau : {cards}",
    cardsRemoved: "Cartes retirées du plateau : {cards}",
  },
  team: {
    // puzzle window open on the screen of a teammate
    tools: { phone: "est au téléphone", morse: "est sur le clavier Morse" },
    // what a teammate just did, {name} being his nickname
    unlockedOffice: "{name} a déverrouillé le bureau.",
    solvedMorse: "{name} a trouvé le code Morse : la carte 88 est apparue.",
  },
  gameOver: {
    message: "Cher détective vous avez perdu la partie, Mais n'abandonnez pas du premier coup, retentez votre chance",
    line1: "Cher détective vous avez perdu la partie,",
    line2: "Mais n'abandonnez pas du premier coup, retentez votre chance"
  },
  victory: {
    congrats: "BRAVO",
    text: "Vous avez gagné la partie. Le support de cours a été récupéré avec succès.",
    team: "Votre équipe",
    seeRanking: "Voir le classement",
    reviewResult: "Revoir votre résultat",
    returnHome: "Retour à l'accueil",
    resultsTitle: "Résultats de la mission",
    datePartie: "Date",
    pseudo: "Pseudo détective",
    score: "Score",
    timeRemaining: "Temps restant",
    closeFolder: "Fermer le dossier",
    topPlayers: "Top 50 meilleurs détéctives",
    todayDate: "Date du jour",
    noRecord: "Aucun record en mode",
    rank: "Rang",
    rankPseudo: "Pseudo",
    time: "Temps",
    rankingError: "Le classement est indisponible pour le moment.",
    quitRanking: "Quitter le classement",
    table: {
      rank: "Rang",
      pseudo: "Pseudo",
      time: "Temps",
      totalScore: "Score Total"
    }
  },
  // Lobby of the multiplayer mode (components/MultiplayerRoom.jsx)
  room: {
    title: "Accès aux rooms",
    lobbyTitle: "Attendez vos équipiers",
    createRoom: "Ouvrir une room",
    create: "Créer",
    joinRoom: "Rejoindre une room",
    players: "Joueurs",
    maxPlayers: "Nombre maximum de joueurs",
    roomCode: "Code de la room",
    enterCode: "Entrer le code",
    join: "Rejoindre",
    waiting: "En attente...",
    ready: "Prêt",
    notReady: "Pas prêt",
    start: "Lancer",
    shareCode: "Communiquez ce code aux autres joueurs.",
    waitHost: "L’hôte lance la partie quand tout le monde est prêt.",
    leave: "Quitter",
    ok: "OK",
    host: "(Hôte)",
    sizeHint: "Entre 2 et 7 joueurs",
    or: "OU",
    errors: {
      "unknown-room": "Cette room n’existe pas.",
      "room-full": "La room est pleine.",
      "pseudo-taken": "Ce pseudo est déjà utilisé dans la room.",
      "already-started": "La partie a déjà commencé.",
      "nobody-ready": "Au moins un autre joueur doit être prêt pour lancer la partie.",
      "not-host": "Seul l’hôte peut lancer la partie.",
      disconnected: "La connexion au serveur a été coupée : vous n’êtes plus dans la room. Créez-en une ou rejoignez-la de nouveau.",
      default: "Une erreur est survenue.",
    },
  },
};
