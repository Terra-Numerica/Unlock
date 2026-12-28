// English texts of the tools of the professor's computer (/crypto). The ciphered text and the secret word of the
// course are part of the puzzle: they are the same in both languages.
export const cryptoEn = {
  locale: "en-GB",
  percent: "%",
  close: "Close",
  instructions: "Instructions",
  shell: {
    powerOff: "Turn the computer off",
    postit: "Password:",
    taskbar: "Task bar",
    desktop: "Desktop",
  },
  lock: {
    heading: "Professor's computer: session locked",
    user: "User",
    password: "Password",
    unlock: "Unlock",
    wrongPassword: "Wrong password",
  },
  desktop: { heading: "Decryption station: the professor's computer" },
  items: {
    cours: "cours_crypto.txt",
    frequences: "Frequency analysis",
    enigma: "Enigma",
  },
  cours: { content: "Content", secret: "Secret word" },
  enigma: {
    title: "Enigma machine",
    helpIntro:
      "Enigma is a cipher machine used during the Second World War. Each letter goes through three rotors, a reflector, then the three rotors again. The rotors are set to their starting position.",
    helpSteps: [
      "Choose the wiring of each of the three rotors in the lists: a wiring is a shuffled alphabet of 26 letters, without duplicates.",
      "The reflector is fixed, there is nothing to set.",
      "Type the text to process then submit: the machine shows the resulting message.",
    ],
    helpOutro:
      "If the result makes no sense, check the choice and the order of the rotors: swapping any two gives an unreadable message.",
    choose: "-- Choose a value --",
    rotor1: "1st rotor",
    rotor2: "2nd rotor",
    rotor3: "3rd rotor",
    reflector: "Reflector",
    text: "Text",
    textPlaceholder: "Text to decipher",
    submit: "Submit",
    computing: "Computing…",
    serverError: "Server error",
    noServer: "Unable to reach the server.",
    invalidRotors:
      "Each rotor must contain exactly the 26 letters of the alphabet, without duplicates. Please correct your selection.",
    result: "Processed message",
  },
  freq: {
    title: "Frequency analysis tool",
    helpIntro:
      "In a language, some letters come up much more often than others. If a text was ciphered by replacing each letter with another one, the most frequent letter of the ciphered message probably matches one of the most frequent letters of the language.",
    helpSteps: [
      "In “Frequencies”, compare the “Text” column with the “French reference”: the percentages are computed on the letters only, in both columns.",
      "In “Replace … with”, type a letter of the current text, then the one you think it stands for, and click “Apply”: the two are swapped everywhere, and the second one is highlighted as placed. Typing the same letter twice marks it as right.",
      "Repeat until the text makes sense. “Reset” goes back to the starting text.",
    ],
    frequencies: "Frequencies",
    textColumn: "Text",
    referenceColumn: "French reference",
    swap: "Replace",
    by: "with",
    sourceLetter: "Source letter",
    targetLetter: "Target letter",
    apply: "Apply",
    reset: "Reset",
    current: "Current text",
    placedLegend: "The letters you have placed are highlighted in the text.",
    moved: "Watch out: the letter “{letter}”, which you had placed, has become “{to}”.",
  },
};
