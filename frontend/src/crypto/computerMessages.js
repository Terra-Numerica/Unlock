// Messages between the game and the computer it displays in a frame (components/game/ComputerScreen.jsx).
export const SHOW_DESKTOP = "unlock:show-desktop"; // game → computer: the player comes (back) to it
export const BUY_PASSWORD = "unlock:buy-password"; // computer → game: the player takes the password for a penalty
export const BUY_ANALYSIS_PASSWORD = "unlock:buy-analysis-password"; // computer → game: same, frequency analysis
export const COMPUTER_OFF = "unlock:computer-off"; // computer → game: the player turned it off

/** Is this page displayed inside the game? */
export const isEmbedded = () => window.parent !== window;
