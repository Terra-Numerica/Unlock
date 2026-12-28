import { useCallback, useState } from "react";
import { FINAL_PASSWORD } from "../game/cardsMeta";
import { apiUrl } from "../utils/paths";
import { texts } from "../i18n";

export function useVictoryFlow({
  navigate,
  location,
  roomId,
  currentLang,
  temps,
  triggerAlert,
  send,
  finish,
}) {
  const [passwordInput, setPasswordInput] = useState("");
  const [isGameComplete, setIsGameComplete] = useState(false);

  const handlePasswordSubmit = useCallback(() => {
    if (passwordInput.toUpperCase() === FINAL_PASSWORD) {
      setIsGameComplete(true);
      send({ type: "complete" }); // in a room, the whole team can end the game
      triggerAlert(texts(currentLang).game.passwordRight, "success");
    } else {
      triggerAlert(texts(currentLang).game.passwordWrong, "error");
      setPasswordInput("");
    }
  }, [passwordInput, currentLang, triggerAlert, send]);

  const enregistrerFinDePartie = useCallback(async () => {
    // In a room the server ends the game for the team, saves one score for it and sends everybody to the victory page
    if (roomId) {
      finish();
      return;
    }

    const data = {
      pseudo: location.state?.pseudo || texts(currentLang).game.detective,
      score: 0,
      temps,
      roomCode: "SOLO",
      language: currentLang,
    };

    try {
      await fetch(apiUrl("/api/save-score"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } finally {
      navigate("/victoire", { state: data });
    }
  }, [navigate, location.state?.pseudo, roomId, currentLang, temps, finish]);

  return {
    passwordInput,
    setPasswordInput,
    isGameComplete,
    setIsGameComplete,
    handlePasswordSubmit,
    enregistrerFinDePartie,
  };
}
