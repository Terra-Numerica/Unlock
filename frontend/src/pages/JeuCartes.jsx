import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useRoomGame } from "../multiplayer/useRoomGame";
import { readRoomSession } from "../multiplayer/roomSession";
import "../styles/JeuCartes.css";
import musicFile from "../assets/audio/audioJeu.mp3";
import { fr } from "../i18n/fr";
import { en } from "../i18n/en";
import PhoneModal from "../components/PhoneModal";
import { EMPTY_PHONE } from "../multiplayer/phoneState";
import ClavierMorse from "../components/ClavierMorse";
import QuitModal from "../components/game/QuitModal";
import GameOverModal from "../components/game/GameOverModal";
import HintModal from "../components/game/HintModal";
import HistoryModal, { HistoryZoomModal } from "../components/game/HistoryModal";
import GameHeader from "../components/game/GameHeader";
import PasswordVictoryPanel from "../components/game/PasswordVictoryPanel";
import GameBoard from "../components/game/GameBoard";
import { GameContext } from "../game/GameContext";
import { placeCard } from "../game/boardOrder";
import { cardKind } from "../game/cardKinds";
import PostItZoom from "../components/game/PostItZoom";
import { getCardLabel, getNeeds, isMalus, mergedInto, mergeParts } from "../game/cardsMeta";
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
import CustomAlert, { Toast } from "../components/game/CustomAlert";
import { useGameTimer } from "../hooks/useGameTimer";
import { usePenalty } from "../hooks/usePenalty";
import { useHints } from "../hooks/useHints";
import { useVictoryFlow } from "../hooks/useVictoryFlow";
import { CARD_IDS, createCardFlip } from "../game/cardRegistry";
import { createHintsData } from "../data/hintsData";

function JeuCartes() {
  const navigate = useNavigate();
  const location = useLocation();
  const { roomId } = useParams();
  const currentLang = location.state?.language || "fr";
  const t = currentLang === "en" ? en : fr;

  const registry = useCardRegistry();
  const { setCardFlipped: setCardFlippedLocal } = registry;

  // Cooperative mode (a room code in the address): the team shares one board and one chronometer. What a player
  // does on the board is sent to the room (`send`, a no-op solo) and applied by the teammates; the server keeps
  // the log, so that a player who reloads the page replays it. See backend/sockets/roomStore.js.
  const room = useRoomGame(roomId, {
    onNoSession: () => navigate("/", { replace: true }),
    onState: (state) => replayTeam(state),
    onAction: (action) => applyTeamAction(action, { live: true }),
    onPhone: (state) => setPhoneState(state ?? EMPTY_PHONE),
    onTime: (seconds) => setTemps(seconds),
    onGameOver: () => setShowGameOverModal(true),
    onFinished: (result) => goToVictory(result),
  });
  const { send, setTool, sendPhone } = room;

  // Order of the cards on the board (see game/boardOrder.js). Every card that appears goes through
  // setCardVisible; the marker it was found on, if any, is held in originRef while openCard runs.
  const originRef = useRef(null);
  const [frontCard, setFrontCard] = useState(null); // last card clicked: drawn above its neighbours
  const [boardSequence, setBoardSequence] = useState(() =>
    CARD_IDS.filter((id) => registry.isCardVisible(id)),
  );
  const registrySetVisible = registry.setCardVisible;
  // Put a card on the board or take it off. `scroll`: go to a new scene; `tell`: tell the team (what a player
  // does himself), not for what comes from a teammate.
  const setCardVisibleLocal = useCallback(
    (id, value, { scroll = true, tell = false } = {}) => {
      let origin = null;
      if (value === true) {
        origin = originRef.current;
        setBoardSequence((prev) => placeCard(prev, id, origin));
        // A new scene opens a new row, possibly below the visible part of the board: scroll to it
        if (scroll && cardKind(id) === "scene") {
          setTimeout(() => {
            document
              .querySelector(`.card[data-card="${getCardLabel(id)}"]`)
              ?.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 100);
        }
      }
      registrySetVisible(id, value);
      if (tell) send({ type: "visible", id, value, from: origin });
    },
    [registrySetVisible, send],
  );
  const setCardVisible = useCallback(
    (id, value) => setCardVisibleLocal(id, value, { tell: true }),
    [setCardVisibleLocal],
  );
  // The computer of the professor is opened in a new tab by the player who flips card 22 only
  const ownFlip22 = useRef(false);
  const setCardFlipped = useCallback(
    (id, value) => {
      setCardFlippedLocal(id, value);
      if (id === 22 && value) ownFlip22.current = true;
      send({ type: "flipped", id, value });
    },
    [setCardFlippedLocal, send],
  );
  const flipped = registry.isCardFlipped;

  const hasCard71 = flipped(71);
  const hasCard67 = flipped(67);
  const hasCard62 = flipped(62);
  const hasCard74 = flipped(74);
  const hasCard17 = flipped(17);
  const hasCard18 = flipped(18);
  const isFlipped22 = flipped(22);

  const [showMorseHelp, setShowMorseHelp] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [phoneState, setPhoneState] = useState(EMPTY_PHONE); // what is typed on the phone, shared by the team
  const [visitedCards, setVisitedCards] = useState([]);
  const [showQuitModal, setShowQuitModal] = useState(false);
  const [showGameOverModal, setShowGameOverModal] = useState(false);
  const [minimizedCards, setMinimizedCards] = useState([]);
  const [deletedCards, setDeletedCards] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [zoomedCardId, setZoomedCardId] = useState(null);
  const [zoomedProp, setZoomedProp] = useState(null);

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
    onGameOver: handleGameOver,
  });

  // A card was used (a card can only be used once, by anybody of the team)
  const markVisited = useCallback(
    (key) => {
      setVisitedCards((prev) => (prev.includes(key) ? prev : [...prev, key]));
      send({ type: "visited", key });
    },
    [send],
  );
  const sendPenalty = useCallback((seconds, key) => send({ type: "penalty", seconds, key }), [send]);

  const { triggerMalusCard, applyTimePenalty } = usePenalty({
    roomId,
    currentLang,
    visitedCards,
    markVisited,
    setTemps,
    sendPenalty,
    triggerAlert,
  });

  const {
    passwordInput,
    setPasswordInput,
    isGameComplete,
    setIsGameComplete,
    handlePasswordSubmit,
    enregistrerFinDePartie,
  } = useVictoryFlow({
    navigate,
    location,
    roomId,
    currentLang,
    temps,
    triggerAlert,
    send,
    finish: room.finish,
  });

  const handleQuitRequest = () => setShowQuitModal(true);
  const confirmQuit = () => {
    room.leave();
    fadeOutAndNavigate(navigate, "/");
  };
  const cancelQuit = () => setShowQuitModal(false);

  const handleMorseSuccess = () => {
    setCardVisible(88, true);
    triggerAlert("Code Morse correct ! La carte 88 est apparue.", "success");
  };

  useEffect(() => {
    if (showGameOverModal) {
      const timeout = setTimeout(() => navigate("/"), 3000);
      return () => clearTimeout(timeout);
    }
  }, [showGameOverModal, navigate]);

  const handleSafeCardClick = useCallback((cardId, action) => {
    if (!action) return;
    if (visitedCards.includes(cardId)) {
      triggerAlert(
        currentLang === "fr"
          ? "Vous avez déjà cliqué sur cette carte"
          : "You already clicked this card",
        "warning",
      );
      return;
    }
    markVisited(cardId);
    action();
  }, [visitedCards, currentLang, triggerAlert, markVisited]);

  // Flip a card with the removals attached to it: on this screen only, then told to the team
  // (what is on the board is read when a card is flipped, not when the callback is built)
  const isVisibleRef = useRef(registry.isCardVisible);
  useEffect(() => {
    isVisibleRef.current = registry.isCardVisible;
  }, [registry.isCardVisible]);
  const announceRemoved = (ids) => {
    if (!ids?.length) return;
    const cards = ids.map(getCardLabel).join(", ");
    triggerAlert((ids.length > 1 ? t.board.cardsRemoved : t.board.cardRemoved).replace("{cards}", cards), "info", 5000);
  };
  const flipCardLocal = useMemo(
    () =>
      // eslint-disable-next-line react-hooks/refs -- originRef / ownFlip22 are only read when these callbacks run (events, effects)
      createCardFlip({
        setCardVisible: setCardVisibleLocal,
        setCardFlipped: setCardFlippedLocal,
        setMinimizedCards,
        setDeletedCards,
        isVisible: (id) => isVisibleRef.current(id),
      }),
    [setCardVisibleLocal, setCardFlippedLocal, setMinimizedCards, setDeletedCards],
  );
  const flipCard = useCallback(
    (id) => {
      const removed = flipCardLocal(id);
      if (id === 22) ownFlip22.current = true;
      send({ type: "flip", id });
      return removed;
    },
    [flipCardLocal, send],
  );

  // An action of a teammate, or of the log replayed after a reload: same effect as on the screen of the
  // player who did it (the marker the card was found on is kept, so that the boards are laid out the same way)
  // `live`: a teammate does it now (not the log replayed), so that the messages of the game are shown too
  // and the board scrolls to a new scene as it does for the player who made it appear
  const applyTeamAction = (action, { live = false } = {}) => {
    switch (action.type) {
      case "visible":
        originRef.current = action.from;
        try {
          setCardVisibleLocal(action.id, action.value, { scroll: live });
        } finally {
          originRef.current = null;
        }
        // The puzzle was solved by a teammate: its window closes here too
        if (action.value && action.id === 37) {
          setShowPhone(false);
          if (live) triggerAlert(t.team.unlockedOffice.replace("{name}", action.by ?? "?"), "success");
        }
        if (action.value && action.id === 88) {
          setShowMorseHelp(false);
          if (live) triggerAlert(t.team.solvedMorse.replace("{name}", action.by ?? "?"), "success");
        }
        break;
      case "flipped":
        setCardFlippedLocal(action.id, action.value);
        break;
      case "flip":
        {
          const removed = flipCardLocal(action.id);
          if (live) announceRemoved(removed);
        }
        break;
      case "visited":
        setVisitedCards((prev) => (prev.includes(action.key) ? prev : [...prev, action.key]));
        break;
      case "complete":
        setIsGameComplete(true);
        break;
      default:
    }
  };

  const goToVictory = (result) =>
    navigate("/victoire", {
      state: {
        pseudo: location.state?.pseudo || readRoomSession(roomId)?.pseudo,
        temps: result.temps,
        players: result.players,
        roomCode: roomId,
        language: currentLang,
      },
    });

  // First connection to the room (or after a reload): what the team did so far
  const replayTeam = (state) => {
    state.log.forEach((action) => applyTeamAction(action));
    if (state.phone) setPhoneState(state.phone);
    setTemps(state.timeLeft);
    if (state.status === "won") goToVictory(state.result);
    else if (state.status === "over") setShowGameOverModal(true);
    else if (state.status === "lobby") navigate("/", { replace: true });
  };

  useEffect(() => {
    if (isFlipped22 && ownFlip22.current) {
      const timer = setTimeout(() => {
        window.open(`${window.location.origin}${publicUrl("/crypto")}?lang=${currentLang}`, "_blank");
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isFlipped22, currentLang]);

  const lock97 = getLockInfoForCard97(hasCard17, hasCard18, flipped(17), flipped(18));
  const lock56 = getLockInfoForCard56(hasCard74, hasCard71);
  const lock31 = getLockInfoForCard31(hasCard67, hasCard62);

  // Cards the player owns: flipped ones, plus the two halves of a merged card (58 and 91 give 59)
  const hasCard = (id) => {
    if (registry.isCardFlipped(id)) return true;
    const merged = mergedInto(id);
    return merged !== null && registry.isCardVisible(merged);
  };

  // Bring an owned card to the player's eyes: scroll to it on the board (taking it out of the reduced
  // tray if needed) and make it pulse. A card the game removed, or merged into another one, shows
  // its picture (or the merged one) instead.
  // Navigation from card to card (a "needs" pastille, a marker to a card the player already has):
  // the card the player leaves is remembered, and the back button of the header goes back to it.
  const [navStack, setNavStack] = useState([]);

  // Is the card (or the merged card it went into) on the board, whether or not it is reduced?
  const boardTarget = (id) => {
    const target = registry.isCardVisible(id) ? id : mergedInto(id);
    return target !== null && registry.isCardVisible(target) ? target : null;
  };

  // Scroll to a card of the board and make it pulse (taking it out of the reduced tray if needed)
  const showCard = (target) => {
    setMinimizedCards((prev) => prev.filter((other) => other !== target));
    setFrontCard(target);
    setTimeout(() => {
      const el = document.querySelector(`.card[data-card="${getCardLabel(target)}"]`);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.remove("card--ping");
      void el.offsetWidth; // restart the animation if it is already running
      el.classList.add("card--ping");
      setTimeout(() => el.classList.remove("card--ping"), 1800);
    }, 60);
  };

  // Bring an owned card to the player's eyes (`from`: the card the player comes from, to go back to
  // it). A card the game removed, or merged into another one, shows its picture (or the merged one).
  const focusCard = (id, from = null) => {
    const target = boardTarget(id);
    if (target === null) {
      setZoomedCardId(id);
      return;
    }
    if (from !== null && from !== target) {
      setNavStack((prev) => (prev[prev.length - 1] === from ? prev : [...prev.slice(-49), from]));
    }
    showCard(target);
  };

  // Back to the card the player left last that is still on the board
  const backTarget = navStack.map(boardTarget).findLast((target) => target !== null) ?? null;
  const goBack = () => {
    if (backTarget === null) return;
    const index = navStack.map(boardTarget).lastIndexOf(backTarget);
    setNavStack(navStack.slice(0, index));
    showCard(backTarget);
  };

  // Markers are locked until the card's needs are met; three cards add a "solve it first" step
  const specialLocks = { 31: lock31, 56: lock56, 97: lock97 };
  const lockFor = (cardId) =>
    specialLocks[cardId] ??
    getLockInfo(getNeeds(cardId).map((id) => ({ id, has: hasCard(id) })));

  // Open the card a marker points to (`from`: the card the marker is on): a penalty card triggers its
  // penalty, any other one is revealed, or shown again if the player already has it
  const openCard = (id, from = null) => {
    originRef.current = from;
    try {
      if (isMalus(id)) {
        triggerMalusCard(
          String(id),
          (value) => setCardVisible(id, value),
          (value) => setCardFlipped(id, value),
        );
      } else if (registry.isCardVisible(id) || visitedCards.includes(`reveal-${id}`)) {
        focusCard(id, from);
      } else {
        handleSafeCardClick(`reveal-${id}`, () => setCardVisible(id, true));
      }
    } finally {
      originRef.current = null;
    }
  };

  const hintsData = useMemo(
    () =>
      // eslint-disable-next-line react-hooks/refs -- originRef / ownFlip22 are only read when these callbacks run (events, effects)
      createHintsData({
        setCardVisible,
        setCardFlipped,
        handleSafeCardClick,
      }),
    [setCardVisible, setCardFlipped, handleSafeCardClick],
  );

  const {
    hintState,
    activeHintCard,
    setActiveHintCard,
    openHintModal,
    nextHint,
    skipWithPenalty,
  } = useHints({ hintsData, applyTimePenalty, triggerAlert });

  const changePhone = (value) => {
    setPhoneState(value);
    sendPhone(value);
  };

  // The teammates see which puzzle window is open on this screen
  useEffect(() => {
    setTool(showPhone ? "phone" : showMorseHelp ? "morse" : null);
  }, [showPhone, showMorseHelp, setTool]);
  const myPseudo = location.state?.pseudo || (roomId ? readRoomSession(roomId)?.pseudo : null);
  const busyTeammates = room.players.filter((p) => p.tool && p.pseudo !== myPseudo);

  const handlePhoneVerify = (code) => {
    if (code === "LUNE") {
      setShowPhone(false);
      changePhone(EMPTY_PHONE);
      handleSafeCardClick("reveal-37", () => setCardVisible(37, true));
      triggerAlert("Accès autorisé : Bureau déverrouillé !", "success");
    } else {
      triggerAlert("Essayez encore !", "error");
    }
  };

  // What a card component needs from the board (see GameContext.js)
  const gameContext = {
    lang: currentLang,
    openCard,
    openProp: setZoomedProp,
    zoomCard: setZoomedCardId,
    focusCard,
    sequence: boardSequence,
    isFront: (id) => id === frontCard,
    bringToFront: setFrontCard,
    isSpent: (id) => visitedCards.includes(String(id)),
    hasCard,
    lockFor,
    isVisible: registry.isCardVisible,
    isFlipped: registry.isCardFlipped,
    isMinimized: (id) => minimizedCards.includes(id),
    flip: (id) => handleSafeCardClick(`card${id}`, () => announceRemoved(flipCard(id))),
    minimize: (id) => setMinimizedCards((prev) => [...prev, id]),
    hasHint: (id) => `card${id}` in hintsData,
    openHint: (id) => openHintModal(`card${id}`),
    merge: (resultId) => {
      const parts = mergeParts(resultId);
      if (!parts.every((id) => registry.isCardFlipped(id))) return;
      parts.forEach((id) => setCardVisible(id, false));
      setMinimizedCards((prev) => prev.filter((id) => !parts.includes(id)));
      setCardVisible(resultId, true);
    },
    openTool: (kind) => (kind === "phone" ? setShowPhone(true) : setShowMorseHelp(true)),
  };

  return (
    <GameContext.Provider value={gameContext}>
    <div className="app">
      <GameHeader
        temps={temps}
        isMuted={isMuted}
        historyCount={deletedCards.length}
        onToggleMute={() => setIsMuted(!isMuted)}
        onQuit={handleQuitRequest}
        onToggleHistory={() => setShowHistory(!showHistory)}
        backLabel={backTarget === null ? null : getCardLabel(backTarget)}
        onBack={goBack}
      >
        <PasswordVictoryPanel
          passwordInput={passwordInput}
          isGameComplete={isGameComplete}
          onPasswordChange={setPasswordInput}
          onPasswordSubmit={handlePasswordSubmit}
          onFinish={enregistrerFinDePartie}
        />
      </GameHeader>

      <div className="game-toasts">
        {busyTeammates.map((p) => (
          <Toast key={p.pseudo}>
            {p.pseudo} {t.team.tools[p.tool]}
          </Toast>
        ))}
        <CustomAlert
          show={customAlert.show}
          message={customAlert.message}
          level={customAlert.level}
          duration={customAlert.duration}
          id={customAlert.key}
        />
      </div>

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
        minimizedCards={minimizedCards}
        setMinimizedCards={setMinimizedCards}
      />

      {zoomedProp && <PostItZoom name={zoomedProp} onClose={() => setZoomedProp(null)} />}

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
          isMuted={isMuted}
          lang={currentLang}
          value={phoneState}
          onChange={changePhone}
        />
      )}
      {showMorseHelp && (
        <ClavierMorse
          onClose={() => setShowMorseHelp(false)}
          onSuccess={handleMorseSuccess}
          lang={currentLang}
        />
      )}
    </div>
    </GameContext.Provider>
  );
}

export default JeuCartes;