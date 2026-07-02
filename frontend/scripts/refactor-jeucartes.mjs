#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, "../src/pages/JeuCartes.jsx");
let content = fs.readFileSync(filePath, "utf8");

const CARD_IDS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 14, 16, 17, 18, 21, 22, 23, 26, 31, 37,
  38, 39, 40, 41, 42, 43, 44, 45, 49, 50, 55, 56, 58, 59, 61, 62, 63, 64, 67,
  71, 74, 75, 76, 77, 78, 84, 85, 87, 88, 90, 91, 93, 94, 95, 96, 97,
];

const newImports = `import { useState, useEffect, useRef, useMemo } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import socket from "../socket";
import logoAbandon from "../assets/abandonner.png";
import "../styles/JeuCartes.css";
import logoAudio from "../assets/audio.png";
import musicFile from "../assets/audio/audioJeu.mp3";
import { fr } from "../i18n/fr";
import { en } from "../i18n/en";
import PhoneModal from "../components/PhoneModal";
import ClavierMorse from "../components/ClavierMorse";
import CustomAlert from "../components/game/CustomAlert";
import QuitModal from "../components/game/QuitModal";
import GameOverModal from "../components/game/GameOverModal";
import HintModal from "../components/game/HintModal";
import HistoryModal, { HistoryZoomModal } from "../components/game/HistoryModal";
import GameHeader from "../components/game/GameHeader";
import PasswordVictoryPanel from "../components/game/PasswordVictoryPanel";
import MinimizedBar from "../components/game/MinimizedBar";
import ImageZoomOverlay from "../components/game/ImageZoomOverlay";
import { getCardImage, getCardDisplayId } from "../utils/cardImages";
import {
  getLockInfo,
  getLockInfoForCard31,
  getLockInfoForCard56,
  getLockInfoForCard97,
} from "../utils/cardLocks";
import { GAME_TIME_SECONDS, FINAL_PASSWORD } from "../constants/game";
import { useCardRegistry } from "../hooks/useCardRegistry";
import { createCardFlipHandlers } from "../game/cardRegistry";
import { createHintsData } from "../data/hintsData";
`;

content = content.replace(/^import[\s\S]*?import ClavierMorse from[\s\S]*?;\n/, newImports);

content = content.replace(
  /  const CARD_DISPLAY_ID = \{[\s\S]*?  \};\n\n  const getCardDisplayId[\s\S]*?  \};\n\n/,
  "",
);

content = content.replace(
  /  \/\*useEffect\(\) => \{[\s\S]*?\}, \[\]\);\*\/\n\n/,
  "",
);

content = content.replace(
  /  const GAME_TIME_SECONDS = 60 \* 60;\n/,
  "",
);

content = content.replace(
  /  const FINAL_PASSWORD = "MAXIMALE";\/\*[\s\S]*?\};\*\//,
  "",
);

content = content.replace(
  /  \{\n    \/\*fonction pour enregistrer[\s\S]*?  \}\n\n/,
  "",
);

content = content.replace(
  /  \{\n    \/\* fin de la fonction[\s\S]*?  \}\n\n/,
  "",
);

const destructuring = CARD_IDS.map(
  (id) =>
    `showCard${id}, setShowCard${id}, isFlipped${id}, setIsFlipped${id}`,
).join(",\n    ");

const cardStateBlock = `  const {
    ${destructuring},
    setCardVisible,
    setCardFlipped,
  } = useCardRegistry();

  const hasCard59 = showCard59;
  const hasCard78 = isFlipped78;
  const hasCard23 = isFlipped23;
  const hasCard91 = isFlipped91;
  const hasCard71 = isFlipped71;
  const hasCard67 = isFlipped67;
  const hasCard62 = isFlipped62;
  const hasCard74 = isFlipped74;
  const hasCard14 = isFlipped14;
  const hasCard75 = isFlipped75;
  const hasCard4 = isFlipped4;
  const hasCard17 = isFlipped17;
  const hasCard18 = isFlipped18;

`;

content = content.replace(
  /  const \[showCard58[\s\S]*?const \[zoomedCardId, setZoomedCardId\] = useState\(null\);\n\n\n/,
  cardStateBlock + `  const [deletedCards, setDeletedCards] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [zoomedCardId, setZoomedCardId] = useState(null);

`,
);

const flipHandlers = `  const {
    handleFlip11,
    handleFlip62,
    handleFlip50,
    handleFlip88,
    handleFlip55,
    handleFlip96,
    handleFlip37,
    handleFlip97,
  } = useMemo(
    () =>
      createCardFlipHandlers({
        setCardVisible,
        setCardFlipped,
        setMinimizedCards,
        setDeletedCards,
      }),
    [setCardVisible, setCardFlipped, setMinimizedCards, setDeletedCards],
  );

`;

content = content.replace(
  /  \/\/ fonction pour gérer le clic sur la carte 11[\s\S]*?setDeletedCards\(\(prev\) => \[\.\.\.prev, 9, 96\]\);\n  \};\n\n/,
  flipHandlers,
);

content = content.replace(
  /  const \[hasRotor3, setHasRotor3\] = useState\(false\);\n/,
  "",
);

content = content.replace(
  /  const \[showCard1, setShowCard1\] = useState\(true\);\n\n/,
  "",
);

content = content.replace(
  /  const getLockInfoForCard97 = \(\) => \{[\s\S]*?  \};\n  const lock97 = getLockInfoForCard97\(\);/,
  "  const lock97 = getLockInfoForCard97(hasCard17, hasCard18, isFlipped17, isFlipped18);",
);

content = content.replace(
  /  const getLockInfoForCard56 = \(\) => \{[\s\S]*?  \};\n  const lock56 = getLockInfoForCard56\(\);/,
  "  const lock56 = getLockInfoForCard56(hasCard74, hasCard71);",
);

content = content.replace(
  /  const getLockInfoForCard31 = \(\) => \{[\s\S]*?  \};\n  const lock31 = getLockInfoForCard31\(\);/,
  "  const lock31 = getLockInfoForCard31(hasCard67, hasCard62);",
);

content = content.replace(
  /  const getLockInfo = \(requirements\) => \{[\s\S]*?  \};\n\n/,
  "",
);

content = content.replace(
  /    HINTS_DATA\[activeHintCard\]\.solve\(\{[\s\S]*?setShowCard39\n    \}\);/,
  `    hintsData[activeHintCard].solve();`,
);

content = content.replace(
  /const HINTS_DATA = \{[\s\S]*?\};\n\nexport default JeuCartes;/,
  `export default JeuCartes;`,
);

// Insert hintsData useMemo before openHintModal
const hintsMemo = `
  const hintsData = useMemo(
    () =>
      createHintsData({
        setShowCard37,
        setIsFlipped1,
        setIsFlipped26,
        handleFlip11,
        setIsFlipped13,
        setShowCard62,
        setIsFlipped56,
        setIsFlipped31,
        setShowCard88,
        setIsFlipped50,
        setShowCard55,
        setIsFlipped88,
        handleSafeCardClick,
        setShowCard39,
        setShowCard97,
        setIsFlipped96,
        setIsFlipped97,
        handleFlip97,
      }),
    [
      setShowCard37,
      setIsFlipped1,
      setIsFlipped26,
      handleFlip11,
      setIsFlipped13,
      setShowCard62,
      setIsFlipped56,
      setIsFlipped31,
      setShowCard88,
      setIsFlipped50,
      setShowCard55,
      setIsFlipped88,
      handleSafeCardClick,
      setShowCard39,
      setShowCard97,
      setIsFlipped96,
      setIsFlipped97,
      handleFlip97,
    ],
  );
`;

content = content.replace(
  /  \/\/ États pour la gestion des indices/,
  hintsMemo + "\n  // États pour la gestion des indices",
);

content = content.replace(/HINTS_DATA/g, "hintsData");

// Remove test victory button comment block
content = content.replace(
  /      \{\/\*bouton pour passer[\s\S]*?      \{\/\*\n      <button[\s\S]*?      \*\/\}\n/,
  "",
);

content = content.replace(
  /      \{\/\*Fin du bouton pour passer[\s\S]*?directement\*\/\}\n/,
  "",
);

// Replace custom alert
content = content.replace(
  /      <div\n        className=\{`custom-alert-box \$\{customAlert\.show \? "slide-down" : ""\}`\}\n      >\n        \{customAlert\.message\}\n      <\/div>\n\n      <div className="chrono-container">[\s\S]*?      <\/button>\n\n      \{\/\* historique cartes supprimés \*\/\}[\s\S]*?\)\}\n\n\n      <div className="audio-control"[\s\S]*?      <\/div>\n\n      <button[\s\S]*?btn-abandon[\s\S]*?<\/button>\n/,
  `      <CustomAlert show={customAlert.show} message={customAlert.message} />

      <GameHeader
        temps={temps}
        isMuted={isMuted}
        onToggleMute={() => setIsMuted(!isMuted)}
        onQuit={handleQuitRequest}
        onToggleHistory={() => setShowHistory(!showHistory)}
        t={t}
      />

      <HistoryModal
        show={showHistory}
        deletedCards={deletedCards}
        onClose={() => setShowHistory(false)}
        onZoomCard={setZoomedCardId}
      />

      <HistoryZoomModal
        cardId={zoomedCardId}
        onClose={() => setZoomedCardId(null)}
      />

`,
);

// Replace quit modal
content = content.replace(
  /      \{showQuitModal && \([\s\S]*?      \)\}\n      <div className="cards-scroll">/,
  `      <QuitModal
        show={showQuitModal}
        onConfirm={confirmQuit}
        onCancel={cancelQuit}
        t={t}
      />
      <div className="cards-scroll">`,
);

// Replace hint modal in cards-row
content = content.replace(
  /          \{\/\* MODALE DES INDICES \*\/\}[\s\S]*?          \)\}\n          \{\/\* ===== CARTE 5/,
  `          {/* ===== CARTE 5`,
);

// Add hint modal before closing app div - find game over modal
content = content.replace(
  /      \{showGameOverModal && \([\s\S]*?      \)\}\n/,
  `      <GameOverModal
        show={showGameOverModal}
        onQuit={confirmQuit}
        t={t}
      />

      <HintModal
        activeHintCard={activeHintCard}
        hintsData={hintsData}
        hintState={hintState}
        currentLang={currentLang}
        onClose={() => setActiveHintCard(null)}
        onNext={nextHint}
        onSkip={skipWithPenalty}
      />

`,
);

fs.writeFileSync(filePath, content);
console.log("JeuCartes.jsx refactored");
