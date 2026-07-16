import { useCallback, useState } from "react";
import socket from "../socket";
import { FINAL_PASSWORD } from "../constants/game";
import { apiUrl } from "../utils/paths";

export function useVictoryFlow({
  navigate,
  location,
  roomId,
  currentLang,
  temps,
  triggerAlert,
}) {
  const [passwordInput, setPasswordInput] = useState("");
  const [isGameComplete, setIsGameComplete] = useState(false);

  const handlePasswordSubmit = useCallback(() => {
    if (passwordInput.toUpperCase() === FINAL_PASSWORD) {
      setIsGameComplete(true);
      triggerAlert(
        "Mot de passe correct ! Vous pouvez maintenant terminer la partie.",
      );
    } else {
      triggerAlert("Mot de passe incorrect. Réessayez !");
      setPasswordInput("");
    }
  }, [passwordInput, triggerAlert]);

  const enregistrerFinDePartie = useCallback(async () => {
    const data = {
      pseudo: location.state?.pseudo || "Détective",
      score: 0,
      temps,
      roomCode: roomId || "SOLO",
      language: currentLang,
    };

    if (roomId && roomId !== "SOLO") {
      socket.emit("submit-multi-score", {
        roomCode: roomId,
        pseudo: data.pseudo,
        temps: data.temps,
      });
    }

    try {
      await fetch(apiUrl("/api/save-score"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } finally {
      navigate("/victoire", { state: data });
    }
  }, [navigate, location.state?.pseudo, roomId, currentLang, temps]);

  return {
    passwordInput,
    setPasswordInput,
    isGameComplete,
    handlePasswordSubmit,
    enregistrerFinDePartie,
  };
}
