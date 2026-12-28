// Messages between the game and the computer it displays in a frame (components/game/ComputerScreen.jsx).
export const SHOW_DESKTOP = "unlock:show-desktop"; // game → computer: the player comes (back) to it
export const BUY_PASSWORD = "unlock:buy-password"; // computer → game: the player takes the password for a penalty
export const BUY_ANALYSIS_PASSWORD = "unlock:buy-analysis-password"; // computer → game: same, frequency analysis
export const ASK_PURCHASES = "unlock:ask-purchases"; // computer → game: what has the team already paid for?
export const PURCHASES = "unlock:purchases"; // game → computer: { type, names }, the answer, and at each new purchase
export const COMPUTER_OFF = "unlock:computer-off"; // computer → game: the player turned it off

// The passwords the team can have for a penalty, each paid once: the name under which the game keeps it
export const COMPUTER_PASSWORD_PURCHASE = "computer-password";
export const ANALYSIS_PASSWORD_PURCHASE = "analysis-password";

/** Is this page displayed inside the game? */
export const isEmbedded = () => window.parent !== window;
