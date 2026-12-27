export const en = {
  projectTitle: "BUT3 PROJECT",
  partner: "In partnership with",
  info: {
    ariaLabel: "Project information",
    origin:
      "Offline version (manual): escape game based on a Master's project by Julien Gaultier and Allan Clerc as part of a MAM4 project at Polytech in January 2024.",
    description:
      "Online version (connected => current website) : BUT 3 project from IUT Sophia Antipolis, developed as part of an SAE project for Terra Numerica.",
    membersTitle: "Initial project members",
    members: [
      "Ben Hassine Sofiane",
      "Coutton Aurélien",
      "Gouiame Basma",
      "Labarthe Thibault",
      "Leong Foc Sing Andhy Raharison",
      "Thiaw Khadidja",
    ],
    revisionTitle: "Revised version (2026)",
    revisionAuthor: "Pascual Eric (Terra Numerica Sophia)",
    version: "Version"
  },
  subtitle: "ESCAPE GAME WEB VERSION",
  missionTitle: "Cryptography Mission:\nRetrieve a Lesson",
  terminalLines: [
    "The professor is gone, but he will be back in 1 hour.",
    "Infiltrate his office.",
    "Decrypt the codes.",
    "Retrieve the material of the class you missed.",
    "Time is running out...",
  ],
  placeholder: "Your nickname...",
  pseudoHelp: "Letters, digits, hyphen or space, 15 maximum",
  pseudoRequired: "Please enter your nickname",
  startGame: "START THE ADVENTURE",
  rulesBtn: "Game Rules",
  soundOn: "Turn the sound on",
  soundOff: "Turn the sound off",
  rulesTitle: "Mission Rules",
  rulesContent: [
    "Welcome to an escape game about cryptography, the art of protecting and decoding messages. You missed a lesson that is essential for the upcoming exam: the professor’s course material is locked in the office. Your mission: retrieve it by solving a series of puzzles that let you discover and use encryption techniques. Each puzzle you solve gives you new clues that bring you closer to the final goal.",
    "The game was designed in France: some answers are French words.",
    "The game is played alone (solo mode) or as a team (multiplayer mode).",
    "In multiplayer mode, a room is a team: all the players in the room cooperate, with the same board of cards and the same timer, to reach the goal together. There is no opponent: your only enemy is time.",
    "Typical flow: one player creates the room (2 to 7 players) and gives the code to the others; everyone joins the room with their nickname and declares themselves ready; the creator then starts the game for the whole team.",
    "During the game, what one player does (cards flipped, removed or discovered) is visible to the whole team, and a penalty card penalizes everyone. Split the cards and puzzles between you, and share your discoveries out loud. A disconnected player can come back by reloading the page: they get the team’s board back. When you win, the team takes a single line of the leaderboard.",
    "Each game lasts a maximum of 60 minutes.",
    "Cards are your main tool: examine them, click the numbers you spot to discover new ones, and look for the clues they contain.",
    "Be careful with penalty cards: each one causes a significant penalty, a loss of at least 5 minutes.",
    "The puzzles are varied and involve many decoding systems such as: Morse code, Caesar cipher, the Enigma machine, the Vigenère cipher, and many others.",
    "Speed is an important asset, but taking the time to analyze clues can sometimes make it easier to solve a series of puzzles.",
    "To win, the player or the team must solve all the puzzles before the allotted time runs out and get their hands on the course material.",
    "Good luck, dear detectives !!!"
  ],
  close: "Close",
  modes: {
    solo: "Solo mode",
    multi: "Multiplayer mode"
  },
  quitModal: {
    title: "Do you really want to quit the game?",
    yes: "YES",
    no: "NO"
  },
  // cards taken off the board by the game ({cards}: their numbers)
  board: {
    cardRemoved: "Card removed from the board: {cards}",
    cardsRemoved: "Cards removed from the board: {cards}",
  },
  team: {
    // puzzle window open on the screen of a teammate
    tools: { phone: "is on the phone", morse: "is on the Morse keypad" },
    // what a teammate just did, {name} being his nickname
    unlockedOffice: "{name} unlocked the office.",
    solvedMorse: "{name} found the Morse code: card 88 appeared.",
  },
  gameOver: {
    message: "Dear detective, you have lost the game. But don't give up on the first try, try your luck again",
    line1: "Dear detective, you have lost the game,",
    line2: "But don't give up on the first try, try your luck again"
  },
  victory: {
    congrats: "WELL DONE",
    text: "You won the game. The course material has been successfully retrieved.",
    team: "Your team",
    seeRanking: "See Leaderboard",
    reviewResult: "Review your result",
    returnHome: "Return to Home",
    resultsTitle: "Mission Results",
    datePartie: "Date",
    pseudo: "Detective Nickname",
    score: "Score",
    timeRemaining: "Time remaining",
    closeFolder: "Close folder",
    topPlayers: "Top 50 best detectives",
    todayDate: "Today's date",
    noRecord: "No records in mode",
    rank: "Rank",
    rankPseudo: "Nickname",
    time: "Time",
    rankingError: "The leaderboard is not available right now.",
    quitRanking: "Exit Leaderboard",
    table: {
      rank: "Rank",
      pseudo: "Nickname",
      time: "Time",
      totalScore: "Total Score"
    }
  },
  // Lobby of the multiplayer mode (components/MultiplayerRoom.jsx)
  room: {
    title: "Room access",
    lobbyTitle: "Wait for your teammates",
    createRoom: "Open a room",
    create: "Create",
    joinRoom: "Join Room",
    players: "Players",
    maxPlayers: "Maximum players",
    roomCode: "Room Code",
    enterCode: "Enter code",
    join: "Join",
    waiting: "Waiting...",
    ready: "Ready",
    notReady: "Not ready",
    start: "Start",
    shareCode: "Give this code to the other players.",
    waitHost: "The host starts the game when everybody is ready.",
    leave: "Leave",
    ok: "OK",
    host: "(Host)",
    sizeHint: "Between 2 and 7 players",
    or: "OR",
    errors: {
      "unknown-room": "This room does not exist.",
      "room-full": "The room is full.",
      "pseudo-taken": "This nickname is already used in the room.",
      "already-started": "The game has already started.",
      "nobody-ready": "At least one other player must be ready to start the game.",
      "not-host": "Only the host can start the game.",
      disconnected: "The connection to the server was lost: you are no longer in the room. Create one or join it again.",
      default: "Something went wrong.",
    },
  },
};
