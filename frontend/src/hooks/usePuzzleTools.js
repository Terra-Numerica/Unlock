import { useCallback, useEffect, useState } from "react";
import { getCardLabel, getToolCard } from "../game/cardsMeta";
import { EMPTY_PHONE } from "../multiplayer/phoneState";
import { texts } from "../i18n";

const phone = getToolCard("phone");
const morse = getToolCard("morse");

// The keypads of the puzzles (old phone, Morse keyboard): which one is open, what is typed on the phone (shared
// live by the team), and what a right answer brings on the board (cards.yml).
export function usePuzzleTools({ lang, setCardVisible, once, triggerAlert, sendPhone, setTool }) {
  const [openedTool, setOpenedTool] = useState({ phone: false, morse: false });
  const [phoneState, setPhoneState] = useState(EMPTY_PHONE);

  const g = texts(lang).game;

  const open = (tool) => setOpenedTool((prev) => ({ ...prev, [tool]: true }));
  const close = useCallback((tool) => setOpenedTool((prev) => ({ ...prev, [tool]: false })), []);

  // The teammates see which puzzle window is open on this screen
  useEffect(() => {
    setTool(openedTool.phone ? "phone" : openedTool.morse ? "morse" : null);
  }, [openedTool.phone, openedTool.morse, setTool]);

  const changePhone = (value) => {
    setPhoneState(value);
    sendPhone(value);
  };

  const verifyPhone = (code) => {
    if (code !== phone.code) {
      triggerAlert(g.tryAgain, "error");
      return;
    }
    close("phone");
    changePhone(EMPTY_PHONE);
    once(`reveal-${phone.unlocks}`, () => setCardVisible(phone.unlocks, true));
    triggerAlert(g.officeUnlocked, "success");
  };

  const solveMorse = () => {
    setCardVisible(morse.unlocks, true);
    triggerAlert(g.morseRight.replace("{card}", getCardLabel(morse.unlocks)), "success");
  };

  return {
    isOpen: openedTool,
    open,
    close,
    phoneState,
    setPhoneState,
    changePhone,
    verifyPhone,
    solveMorse,
  };
}
