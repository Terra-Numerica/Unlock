import { useState, useEffect, useMemo, useCallback } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import socket from "../socket";
import "../styles/JeuCartes.css";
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
import GameBoard from "../components/game/GameBoard";
import { getCardImage } from "../utils/cardImages";
import {
  getLockInfo,
  getLockInfoForCard31,
  getLockInfoForCard56,
  getLockInfoForCard97,
} from "../utils/cardLocks";
import { useCardRegistry } from "../hooks/useCardRegistry";
import { publicUrl } from "../utils/paths";
import { useGameAudio } from "../hooks/useGameAudio";
import { useCustomAlert } from "../hooks/useCustomAlert";
import { useGameTimer } from "../hooks/useGameTimer";
import { usePenalty } from "../hooks/usePenalty";
import { useHints } from "../hooks/useHints";
import { useVictoryFlow } from "../hooks/useVictoryFlow";
import { createCardFlipHandlers } from "../game/cardRegistry";
import { createHintsData } from "../data/hintsData";

function JeuCartes() {
  const navigate = useNavigate();
  const location = useLocation();
  const { roomId } = useParams();
  const currentLang = location.state?.language || "fr";
  const t = currentLang === "en" ? en : fr;

  const registry = useCardRegistry();
  const {
    showCard1, setShowCard1, isFlipped1, setIsFlipped1,
    showCard2, setShowCard2, isFlipped2, setIsFlipped2,
    showCard3, setShowCard3, isFlipped3, setIsFlipped3,
    showCard4, setShowCard4, isFlipped4, setIsFlipped4,
    showCard5, setShowCard5, isFlipped5, setIsFlipped5,
    showCard6, setShowCard6, isFlipped6, setIsFlipped6,
    showCard7, setShowCard7, isFlipped7, setIsFlipped7,
    showCard8, setShowCard8, isFlipped8, setIsFlipped8,
    showCard9, setShowCard9, isFlipped9, setIsFlipped9,
    showCard11, setShowCard11, isFlipped11, setIsFlipped11,
    showCard13, setShowCard13, isFlipped13, setIsFlipped13,
    showCard14, setShowCard14, isFlipped14, setIsFlipped14,
    showCard16, setShowCard16, isFlipped16, setIsFlipped16,
    showCard17, setShowCard17, isFlipped17, setIsFlipped17,
    showCard18, setShowCard18, isFlipped18, setIsFlipped18,
    showCard21, setShowCard21, isFlipped21, setIsFlipped21,
    showCard22, setShowCard22, isFlipped22, setIsFlipped22,
    showCard23, setShowCard23, isFlipped23, setIsFlipped23,
    showCard26, setShowCard26, isFlipped26, setIsFlipped26,
    showCard31, setShowCard31, isFlipped31, setIsFlipped31,
    showCard37, setShowCard37, isFlipped37, setIsFlipped37,
    showCard38, setShowCard38, isFlipped38, setIsFlipped38,
    showCard39, setShowCard39, isFlipped39, setIsFlipped39,
    showCard40, setShowCard40, isFlipped40, setIsFlipped40,
    showCard41, setShowCard41, isFlipped41, setIsFlipped41,
    showCard42, setShowCard42, isFlipped42, setIsFlipped42,
    showCard43, setShowCard43, isFlipped43, setIsFlipped43,
    showCard44, setShowCard44, isFlipped44, setIsFlipped44,
    showCard45, setShowCard45, isFlipped45, setIsFlipped45,
    showCard49, setShowCard49, isFlipped49, setIsFlipped49,
    showCard50, setShowCard50, isFlipped50, setIsFlipped50,
    showCard55, setShowCard55, isFlipped55, setIsFlipped55,
    showCard56, setShowCard56, isFlipped56, setIsFlipped56,
    showCard58, setShowCard58, isFlipped58, setIsFlipped58,
    showCard59, setShowCard59, isFlipped59, setIsFlipped59,
    showCard61, setShowCard61, isFlipped61, setIsFlipped61,
    showCard62, setShowCard62, isFlipped62, setIsFlipped62,
    showCard63, setShowCard63, isFlipped63, setIsFlipped63,
    showCard64, setShowCard64, isFlipped64, setIsFlipped64,
    showCard67, setShowCard67, isFlipped67, setIsFlipped67,
    showCard71, setShowCard71, isFlipped71, setIsFlipped71,
    showCard74, setShowCard74, isFlipped74, setIsFlipped74,
    showCard75, setShowCard75, isFlipped75, setIsFlipped75,
    showCard76, setShowCard76, isFlipped76, setIsFlipped76,
    showCard77, setShowCard77, isFlipped77, setIsFlipped77,
    showCard78, setShowCard78, isFlipped78, setIsFlipped78,
    showCard84, setShowCard84, isFlipped84, setIsFlipped84,
    showCard85, setShowCard85, isFlipped85, setIsFlipped85,
    showCard87, setShowCard87, isFlipped87, setIsFlipped87,
    showCard88, setShowCard88, isFlipped88, setIsFlipped88,
    showCard90, setShowCard90, isFlipped90, setIsFlipped90,
    showCard91, setShowCard91, isFlipped91, setIsFlipped91,
    showCard93, setShowCard93, isFlipped93, setIsFlipped93,
    showCard94, setShowCard94, isFlipped94, setIsFlipped94,
    showCard95, setShowCard95, isFlipped95, setIsFlipped95,
    showCard96, setShowCard96, isFlipped96, setIsFlipped96,
    showCard97, setShowCard97, isFlipped97, setIsFlipped97,
    setCardVisible,
    setCardFlipped,
  } = registry;

  const hasCard59 = showCard59;
  const hasCard78 = isFlipped78;
  const hasCard23 = isFlipped23;
  const hasCard71 = isFlipped71;
  const hasCard67 = isFlipped67;
  const hasCard62 = isFlipped62;
  const hasCard74 = isFlipped74;
  const hasCard14 = isFlipped14;
  const hasCard75 = isFlipped75;
  const hasCard4 = isFlipped4;
  const hasCard17 = isFlipped17;
  const hasCard18 = isFlipped18;

  const [showMorseHelp, setShowMorseHelp] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [visitedCards, setVisitedCards] = useState([]);
  const [showQuitModal, setShowQuitModal] = useState(false);
  const [showGameOverModal, setShowGameOverModal] = useState(false);
  const [minimizedCards, setMinimizedCards] = useState([]);
  const [deletedCards, setDeletedCards] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [zoomedCardId, setZoomedCardId] = useState(null);
  const [showRotorZoom, setShowRotorZoom] = useState(false);
  const [showRotor21Zoom, setShowRotor21Zoom] = useState(false);
  const [showRotor11Zoom, setShowRotor11Zoom] = useState(false);

  const savedTime = localStorage.getItem("lastAudioTime");
  const initialAudioTime =
    location.state?.initialAudioTime || parseFloat(savedTime) || 0;

  const { isMuted, setIsMuted, fadeOutAndNavigate } = useGameAudio({
    musicFile,
    initialAudioTime,
  });
  const { customAlert, triggerAlert } = useCustomAlert();

  const handleGameOver = useCallback(() => {
    setShowGameOverModal(true);
  }, []);

  const { temps, setTemps } = useGameTimer({
    roomId,
    pseudo: location.state?.pseudo,
    onGameOver: handleGameOver,
  });

  const { triggerMalusCard, applyTimePenalty } = usePenalty({
    roomId,
    currentLang,
    visitedCards,
    setVisitedCards,
    setTemps,
    triggerAlert,
  });

  const {
    passwordInput,
    setPasswordInput,
    isGameComplete,
    handlePasswordSubmit,
    enregistrerFinDePartie,
  } = useVictoryFlow({
    navigate,
    location,
    roomId,
    currentLang,
    temps,
    triggerAlert,
  });

  const handleQuitRequest = () => setShowQuitModal(true);
  const confirmQuit = () => fadeOutAndNavigate(navigate, "/");
  const cancelQuit = () => setShowQuitModal(false);

  const handleMorseSuccess = () => {
    setShowCard88(true);
    triggerAlert("Code Morse correct ! La carte 88 est apparue.");
  };

  useEffect(() => {
    if (showGameOverModal) {
      const timeout = setTimeout(() => navigate("/"), 3000);
      return () => clearTimeout(timeout);
    }
  }, [showGameOverModal, navigate]);

  useEffect(() => {
    if (!roomId) return;
    const handleRemoteAction = ({ cardId }) => {
      setVisitedCards((prev) =>
        prev.includes(cardId) ? prev : [...prev, cardId],
      );
    };
    socket.on("remote-card-action", handleRemoteAction);
    return () => socket.off("remote-card-action", handleRemoteAction);
  }, [roomId]);

  const handleSafeCardClick = (cardId, action, actionType = "flip") => {
    if (!action) return;
    if (visitedCards.includes(cardId)) {
      triggerAlert(
        currentLang === "fr"
          ? "Vous avez déjà cliqué sur cette carte"
          : "You already clicked this card",
      );
      return;
    }
    setVisitedCards((prev) => [...prev, cardId]);
    action();
    if (roomId) {
      socket.emit("card-action", { roomCode: roomId, cardId, actionType });
    }
  };

  const {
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
    [setCardVisible, setCardFlipped],
  );

  useEffect(() => {
    if (isFlipped22) {
      const timer = setTimeout(() => {
        window.open(`${window.location.origin}${publicUrl("/crypto")}`, "_blank");
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isFlipped22]);

  const lock97 = getLockInfoForCard97(hasCard17, hasCard18, isFlipped17, isFlipped18);
  const lock56 = getLockInfoForCard56(hasCard74, hasCard71);
  const lock31 = getLockInfoForCard31(hasCard67, hasCard62);
  const lock50 = getLockInfo([
    { id: 75, has: hasCard75 },
    { id: 4, has: hasCard4 },
  ]);
  const lock88 = getLockInfo([
    { id: 14, has: hasCard14 },
    { id: 59, has: hasCard59 },
  ]);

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

  const {
    hintState,
    activeHintCard,
    setActiveHintCard,
    openHintModal,
    nextHint,
    skipWithPenalty,
  } = useHints({ hintsData, applyTimePenalty, triggerAlert });

  const handlePhoneVerify = (code) => {
    if (code === "LUNE") {
      setShowPhone(false);
      handleSafeCardClick("reveal-37", () => setShowCard37(true));
      triggerAlert("Accès autorisé : Bureau déverrouillé !");
    } else {
      triggerAlert("Essayez encore !");
    }
  };

  return (
    <div className="app">
      <PasswordVictoryPanel
        passwordInput={passwordInput}
        isGameComplete={isGameComplete}
        onPasswordChange={setPasswordInput}
        onPasswordSubmit={handlePasswordSubmit}
        onFinish={enregistrerFinDePartie}
      />

      <CustomAlert show={customAlert.show} message={customAlert.message} />

      <GameHeader
        temps={temps}
        isMuted={isMuted}
        onToggleMute={() => setIsMuted(!isMuted)}
        onQuit={handleQuitRequest}
        onToggleHistory={() => setShowHistory(!showHistory)}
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

      <QuitModal
        show={showQuitModal}
        onConfirm={confirmQuit}
        onCancel={cancelQuit}
        t={t}
      />

      <GameBoard
        showCard1={showCard1}
        setShowCard1={setShowCard1}
        isFlipped1={isFlipped1}
        setIsFlipped1={setIsFlipped1}
        showCard2={showCard2}
        setShowCard2={setShowCard2}
        isFlipped2={isFlipped2}
        setIsFlipped2={setIsFlipped2}
        showCard3={showCard3}
        setShowCard3={setShowCard3}
        isFlipped3={isFlipped3}
        setIsFlipped3={setIsFlipped3}
        showCard4={showCard4}
        setShowCard4={setShowCard4}
        isFlipped4={isFlipped4}
        setIsFlipped4={setIsFlipped4}
        showCard5={showCard5}
        setShowCard5={setShowCard5}
        isFlipped5={isFlipped5}
        setIsFlipped5={setIsFlipped5}
        showCard6={showCard6}
        setShowCard6={setShowCard6}
        isFlipped6={isFlipped6}
        setIsFlipped6={setIsFlipped6}
        showCard7={showCard7}
        setShowCard7={setShowCard7}
        isFlipped7={isFlipped7}
        setIsFlipped7={setIsFlipped7}
        showCard8={showCard8}
        setShowCard8={setShowCard8}
        isFlipped8={isFlipped8}
        setIsFlipped8={setIsFlipped8}
        showCard9={showCard9}
        setShowCard9={setShowCard9}
        isFlipped9={isFlipped9}
        setIsFlipped9={setIsFlipped9}
        showCard11={showCard11}
        setShowCard11={setShowCard11}
        isFlipped11={isFlipped11}
        setIsFlipped11={setIsFlipped11}
        showCard13={showCard13}
        setShowCard13={setShowCard13}
        isFlipped13={isFlipped13}
        setIsFlipped13={setIsFlipped13}
        showCard14={showCard14}
        setShowCard14={setShowCard14}
        isFlipped14={isFlipped14}
        setIsFlipped14={setIsFlipped14}
        showCard16={showCard16}
        setShowCard16={setShowCard16}
        isFlipped16={isFlipped16}
        setIsFlipped16={setIsFlipped16}
        showCard17={showCard17}
        setShowCard17={setShowCard17}
        isFlipped17={isFlipped17}
        setIsFlipped17={setIsFlipped17}
        showCard18={showCard18}
        setShowCard18={setShowCard18}
        isFlipped18={isFlipped18}
        setIsFlipped18={setIsFlipped18}
        showCard21={showCard21}
        setShowCard21={setShowCard21}
        isFlipped21={isFlipped21}
        setIsFlipped21={setIsFlipped21}
        showCard22={showCard22}
        setShowCard22={setShowCard22}
        isFlipped22={isFlipped22}
        setIsFlipped22={setIsFlipped22}
        showCard23={showCard23}
        setShowCard23={setShowCard23}
        isFlipped23={isFlipped23}
        setIsFlipped23={setIsFlipped23}
        showCard26={showCard26}
        setShowCard26={setShowCard26}
        isFlipped26={isFlipped26}
        setIsFlipped26={setIsFlipped26}
        showCard31={showCard31}
        setShowCard31={setShowCard31}
        isFlipped31={isFlipped31}
        setIsFlipped31={setIsFlipped31}
        showCard37={showCard37}
        setShowCard37={setShowCard37}
        isFlipped37={isFlipped37}
        setIsFlipped37={setIsFlipped37}
        showCard38={showCard38}
        setShowCard38={setShowCard38}
        isFlipped38={isFlipped38}
        setIsFlipped38={setIsFlipped38}
        showCard39={showCard39}
        setShowCard39={setShowCard39}
        isFlipped39={isFlipped39}
        setIsFlipped39={setIsFlipped39}
        showCard40={showCard40}
        setShowCard40={setShowCard40}
        isFlipped40={isFlipped40}
        setIsFlipped40={setIsFlipped40}
        showCard41={showCard41}
        setShowCard41={setShowCard41}
        isFlipped41={isFlipped41}
        setIsFlipped41={setIsFlipped41}
        showCard42={showCard42}
        setShowCard42={setShowCard42}
        isFlipped42={isFlipped42}
        setIsFlipped42={setIsFlipped42}
        showCard43={showCard43}
        setShowCard43={setShowCard43}
        isFlipped43={isFlipped43}
        setIsFlipped43={setIsFlipped43}
        showCard44={showCard44}
        setShowCard44={setShowCard44}
        isFlipped44={isFlipped44}
        setIsFlipped44={setIsFlipped44}
        showCard45={showCard45}
        setShowCard45={setShowCard45}
        isFlipped45={isFlipped45}
        setIsFlipped45={setIsFlipped45}
        showCard49={showCard49}
        setShowCard49={setShowCard49}
        isFlipped49={isFlipped49}
        setIsFlipped49={setIsFlipped49}
        showCard50={showCard50}
        setShowCard50={setShowCard50}
        isFlipped50={isFlipped50}
        setIsFlipped50={setIsFlipped50}
        showCard55={showCard55}
        setShowCard55={setShowCard55}
        isFlipped55={isFlipped55}
        setIsFlipped55={setIsFlipped55}
        showCard56={showCard56}
        setShowCard56={setShowCard56}
        isFlipped56={isFlipped56}
        setIsFlipped56={setIsFlipped56}
        showCard58={showCard58}
        setShowCard58={setShowCard58}
        isFlipped58={isFlipped58}
        setIsFlipped58={setIsFlipped58}
        showCard59={showCard59}
        setShowCard59={setShowCard59}
        isFlipped59={isFlipped59}
        setIsFlipped59={setIsFlipped59}
        showCard61={showCard61}
        setShowCard61={setShowCard61}
        isFlipped61={isFlipped61}
        setIsFlipped61={setIsFlipped61}
        showCard62={showCard62}
        setShowCard62={setShowCard62}
        isFlipped62={isFlipped62}
        setIsFlipped62={setIsFlipped62}
        showCard63={showCard63}
        setShowCard63={setShowCard63}
        isFlipped63={isFlipped63}
        setIsFlipped63={setIsFlipped63}
        showCard64={showCard64}
        setShowCard64={setShowCard64}
        isFlipped64={isFlipped64}
        setIsFlipped64={setIsFlipped64}
        showCard67={showCard67}
        setShowCard67={setShowCard67}
        isFlipped67={isFlipped67}
        setIsFlipped67={setIsFlipped67}
        showCard71={showCard71}
        setShowCard71={setShowCard71}
        isFlipped71={isFlipped71}
        setIsFlipped71={setIsFlipped71}
        showCard74={showCard74}
        setShowCard74={setShowCard74}
        isFlipped74={isFlipped74}
        setIsFlipped74={setIsFlipped74}
        showCard75={showCard75}
        setShowCard75={setShowCard75}
        isFlipped75={isFlipped75}
        setIsFlipped75={setIsFlipped75}
        showCard76={showCard76}
        setShowCard76={setShowCard76}
        isFlipped76={isFlipped76}
        setIsFlipped76={setIsFlipped76}
        showCard77={showCard77}
        setShowCard77={setShowCard77}
        isFlipped77={isFlipped77}
        setIsFlipped77={setIsFlipped77}
        showCard78={showCard78}
        setShowCard78={setShowCard78}
        isFlipped78={isFlipped78}
        setIsFlipped78={setIsFlipped78}
        showCard84={showCard84}
        setShowCard84={setShowCard84}
        isFlipped84={isFlipped84}
        setIsFlipped84={setIsFlipped84}
        showCard85={showCard85}
        setShowCard85={setShowCard85}
        isFlipped85={isFlipped85}
        setIsFlipped85={setIsFlipped85}
        showCard87={showCard87}
        setShowCard87={setShowCard87}
        isFlipped87={isFlipped87}
        setIsFlipped87={setIsFlipped87}
        showCard88={showCard88}
        setShowCard88={setShowCard88}
        isFlipped88={isFlipped88}
        setIsFlipped88={setIsFlipped88}
        showCard90={showCard90}
        setShowCard90={setShowCard90}
        isFlipped90={isFlipped90}
        setIsFlipped90={setIsFlipped90}
        showCard91={showCard91}
        setShowCard91={setShowCard91}
        isFlipped91={isFlipped91}
        setIsFlipped91={setIsFlipped91}
        showCard93={showCard93}
        setShowCard93={setShowCard93}
        isFlipped93={isFlipped93}
        setIsFlipped93={setIsFlipped93}
        showCard94={showCard94}
        setShowCard94={setShowCard94}
        isFlipped94={isFlipped94}
        setIsFlipped94={setIsFlipped94}
        showCard95={showCard95}
        setShowCard95={setShowCard95}
        isFlipped95={isFlipped95}
        setIsFlipped95={setIsFlipped95}
        showCard96={showCard96}
        setShowCard96={setShowCard96}
        isFlipped96={isFlipped96}
        setIsFlipped96={setIsFlipped96}
        showCard97={showCard97}
        setShowCard97={setShowCard97}
        isFlipped97={isFlipped97}
        setIsFlipped97={setIsFlipped97}
        minimizedCards={minimizedCards}
        setMinimizedCards={setMinimizedCards}
        handleSafeCardClick={handleSafeCardClick}
        triggerMalusCard={triggerMalusCard}
        openHintModal={openHintModal}
        handleFlip11={handleFlip11}
        handleFlip62={handleFlip62}
        handleFlip50={handleFlip50}
        handleFlip88={handleFlip88}
        handleFlip55={handleFlip55}
        handleFlip96={handleFlip96}
        handleFlip97={handleFlip97}
        handleFlip37={handleFlip37}
        lock97={lock97}
        lock56={lock56}
        lock31={lock31}
        lock50={lock50}
        lock88={lock88}
        hasCard23={hasCard23}
        hasCard78={hasCard78}
        hasCard67={hasCard67}
        hasCard62={hasCard62}
        hasCard74={hasCard74}
        hasCard14={hasCard14}
        hasCard75={hasCard75}
        hasCard4={hasCard4}
        hasCard17={hasCard17}
        hasCard18={hasCard18}
        hasCard71={hasCard71}
        hasCard59={hasCard59}
        setShowPhone={setShowPhone}
        setShowMorseHelp={setShowMorseHelp}
        showRotorZoom={showRotorZoom}
        setShowRotorZoom={setShowRotorZoom}
        showRotor21Zoom={showRotor21Zoom}
        setShowRotor21Zoom={setShowRotor21Zoom}
        showRotor11Zoom={showRotor11Zoom}
        setShowRotor11Zoom={setShowRotor11Zoom}
        getCardImage={getCardImage}
      />

      <GameOverModal show={showGameOverModal} t={t} />

      <HintModal
        activeHintCard={activeHintCard}
        hintsData={hintsData}
        hintState={hintState}
        currentLang={currentLang}
        onClose={() => setActiveHintCard(null)}
        onNext={nextHint}
        onSkip={skipWithPenalty}
      />

      {showPhone && (
        <PhoneModal
          onClose={() => setShowPhone(false)}
          onVerify={handlePhoneVerify}
          getCardImage={getCardImage}
          isMuted={isMuted}
        />
      )}
      {showMorseHelp && (
        <ClavierMorse
          onClose={() => setShowMorseHelp(false)}
          onSuccess={handleMorseSuccess}
        />
      )}
    </div>
  );
}

export default JeuCartes;