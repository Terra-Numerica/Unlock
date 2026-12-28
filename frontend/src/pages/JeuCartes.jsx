import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useRoomGame } from "../multiplayer/useRoomGame";
import { readRoomSession } from "../multiplayer/roomSession";
import { applyTeamAction } from "../multiplayer/applyTeamAction";
import { EMPTY_PHONE } from "../multiplayer/phoneState";
import "../styles/JeuCartes.css";
import { fr } from "../i18n/fr";
import { en } from "../i18n/en";
import QuitModal from "../components/game/QuitModal";
import GameOverModal from "../components/game/GameOverModal";
import HintModal from "../components/game/HintModal";
import HistoryModal, { HistoryZoomModal } from "../components/game/HistoryModal";
import GameHeader from "../components/game/GameHeader";
import GameToasts from "../components/game/GameToasts";
import PasswordVictoryPanel from "../components/game/PasswordVictoryPanel";
import GameBoard from "../components/game/GameBoard";
import PostItZoom from "../components/game/PostItZoom";
import PuzzleTools from "../components/game/PuzzleTools";
import { GameContext } from "../game/GameContext";
import { cardOpening, getCardLabel, getDemo, getHint, hintPenalty, isMalus } from "../game/cardsMeta";
import ComputerScreen from "../components/game/ComputerScreen";
import { getCardLock } from "../utils/cardLocks";
import { useBoard } from "../hooks/useBoard";
import { useVisitedCards } from "../hooks/useVisitedCards";
import { useCardNavigation } from "../hooks/useCardNavigation";
import { useCardNotices } from "../hooks/useCardNotices";
import CipherCinematic from "../components/game/CipherCinematic";
import EnigmaDemo from "./crypto/EnigmaDemo";
import { CryptoLangContext } from "./crypto/cryptoText";
import { usePuzzleTools } from "../hooks/usePuzzleTools";
import { useBackgroundMusic } from "../hooks/useBackgroundMusic";
import { useCustomAlert } from "../hooks/useCustomAlert";
import { useGameTimer } from "../hooks/useGameTimer";
import { usePenalty } from "../hooks/usePenalty";
import { useHints } from "../hooks/useHints";
import { useVictoryFlow } from "../hooks/useVictoryFlow";
import { isTestMode } from "../dev/testMode";

// Loaded on the development server only: neither the panel nor its style is part of a production build
const TestPanel = import.meta.env.DEV ? lazy(() => import("../dev/TestPanel")) : null;

const computerCard = cardOpening("crypto");

// The game page: assembles the board, the chronometer, the puzzles and the team. The rules come from cards.yml.
function JeuCartes() {
  const navigate = useNavigate();
  const location = useLocation();
  const { roomId } = useParams();
  const currentLang = location.state?.language || "fr";
  const t = currentLang === "en" ? en : fr;

  // Cooperative mode (a room code in the address): the team shares one board and one chronometer. What a player
  // does on the board is sent to the room (`send`, a no-op solo) and applied by the teammates; the server keeps
  // the log, so that a player who reloads the page replays it. See backend/sockets/roomStore.js.
  const room = useRoomGame(roomId, {
    onNoSession: () => navigate("/", { replace: true }),
    onState: (state) => replayTeam(state),
    onAction: (action) => applyAction(action, { live: true }),
    onPhone: (state) => tools.setPhoneState(state ?? EMPTY_PHONE),
    onTime: (seconds) => setTemps(seconds),
    onGameOver: () => setShowGameOverModal(true),
    onFinished: (result) => goToVictory(result),
  });
  const { send, setTool, sendPhone } = room;

  const [showQuitModal, setShowQuitModal] = useState(false);
  const [showGameOverModal, setShowGameOverModal] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [zoomedCardId, setZoomedCardId] = useState(null);
  const [zoomedProp, setZoomedProp] = useState(null);

  const { isMuted, setIsMuted, fadeOut } = useBackgroundMusic();
  const { customAlert, triggerAlert } = useCustomAlert();

  const [computerOpen, setComputerOpen] = useState(false);
  const openComputer = useCallback(() => setComputerOpen(true), []);
  const closeComputer = useCallback(() => setComputerOpen(false), []);
  const board = useBoard({ send, t, triggerAlert, onComputer: openComputer });
  const [demoId, setDemoId] = useState(null); // card whose example animation is played
  const demo = demoId === null ? null : getDemo(demoId, currentLang);
  useCardNotices({ isFlipped: board.isFlipped, lang: currentLang, triggerAlert });
  const { visitedCards, addVisited, markVisited, once } = useVisitedCards({
    send,
    lang: currentLang,
    triggerAlert,
  });
  const navigation = useCardNavigation({
    isVisible: board.isVisible,
    restore: board.restore,
    zoom: setZoomedCardId,
  });
  const tools = usePuzzleTools({
    lang: currentLang,
    setCardVisible: board.setCardVisible,
    once,
    triggerAlert,
    sendPhone,
    setTool,
  });

  const handleGameOver = useCallback(() => {
    setShowGameOverModal(true);
  }, []);

  // Test mode (development server, solo): see dev/testMode.js
  const [testMode] = useState(() => !roomId && isTestMode());
  const [timerPaused, setTimerPaused] = useState(true);

  const { temps, setTemps } = useGameTimer({
    roomId,
    paused: testMode && timerPaused,
    onGameOver: handleGameOver,
  });

  const sendPenalty = useCallback((seconds, key) => send({ type: "penalty", seconds, key }), [send]);

  const { triggerMalusCard, applyTimePenalty } = usePenalty({
    roomId,
    once,
    setTemps,
    sendPenalty,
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

  // A password of the computer taken for a penalty: the team pays it once
  const buyPassword = (name) => {
    if (visitedCards.includes(name)) return;
    markVisited(name);
    applyTimePenalty(hintPenalty() * 60, name); // the server takes it off once, even if two buy
    triggerAlert(t.game.penaltyApplied.replace("{minutes}", hintPenalty()), "warning");
  };

  // Solution revealed from the hints: the card the puzzle leads to
  const { setCardVisible } = board;
  const revealSolution = useCallback(
    (id) => {
      if (visitedCards.includes(`reveal-${id}`)) return;
      markVisited(`reveal-${id}`);
      setCardVisible(id, true);
    },
    [visitedCards, markVisited, setCardVisible],
  );

  const {
    hintState,
    activeHintCard,
    setActiveHintCard,
    openHintModal,
    nextHint,
    skipWithPenalty,
  } = useHints({ lang: currentLang, reveal: revealSolution, applyTimePenalty, triggerAlert });

  const applyAction = (action, { live = false } = {}) =>
    applyTeamAction(action, {
      live,
      board,
      addVisited,
      closeTool: tools.close,
      complete: () => setIsGameComplete(true),
      triggerAlert,
      t,
    });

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
    state.log.forEach((action) => applyAction(action));
    if (state.phone) tools.setPhoneState(state.phone);
    setTemps(state.timeLeft);
    if (state.status === "won") goToVictory(state.result);
    else if (state.status === "over") setShowGameOverModal(true);
    else if (state.status === "lobby") navigate("/", { replace: true });
  };

  const confirmQuit = () => {
    room.leave();
    fadeOut().then(() => navigate("/"));
  };

  useEffect(() => {
    if (showGameOverModal) {
      const timeout = setTimeout(() => navigate("/"), 3000);
      return () => clearTimeout(timeout);
    }
  }, [showGameOverModal, navigate]);

  // Open the card a marker points to (`from`: the card the marker is on): a penalty card triggers its
  // penalty, any other one is revealed, or shown again if the player already has it
  const openCard = (id, from = null) =>
    board.from(from, () => {
      if (isMalus(id)) {
        triggerMalusCard(
          String(id),
          (value) => board.setCardVisible(id, value),
          (value) => board.setCardFlipped(id, value),
        );
      } else if (board.isVisible(id) || visitedCards.includes(`reveal-${id}`)) {
        navigation.focusCard(id, from);
      } else {
        once(`reveal-${id}`, () => board.setCardVisible(id, true));
      }
    });

  // What a card component needs from the board (see GameContext.js)
  const gameContext = {
    lang: currentLang,
    openCard,
    openProp: setZoomedProp,
    zoomCard: setZoomedCardId,
    focusCard: navigation.focusCard,
    sequence: board.sequence,
    isFront: (id) => id === navigation.frontCard,
    bringToFront: navigation.bringToFront,
    isSpent: (id) => visitedCards.includes(String(id)),
    hasCard: board.hasCard,
    lockFor: (id) => getCardLock(id, board.hasCard, currentLang), // markers are locked until the card's needs are met
    isVisible: board.isVisible,
    isFlipped: board.isFlipped,
    isMinimized: (id) => board.minimizedCards.includes(id),
    flip: (id) => once(`card${id}`, () => board.flipCard(id)),
    minimize: board.minimize,
    hasHint: (id) => getHint(id) !== null || getDemo(id) !== null,
    openHint: (id) => (getDemo(id) ? setDemoId(id) : openHintModal(id)),
    merge: board.merge,
    openTool: tools.open,
  };

  const myPseudo = location.state?.pseudo || (roomId ? readRoomSession(roomId)?.pseudo : null);

  return (
    <GameContext.Provider value={gameContext}>
    <div className="app">
      <GameHeader
        temps={temps}
        isMuted={isMuted}
        historyCount={board.deletedCards.length}
        onToggleMute={() => setIsMuted(!isMuted)}
        onQuit={() => setShowQuitModal(true)}
        onToggleHistory={() => setShowHistory(!showHistory)}
        onComputer={board.isFlipped(computerCard) ? openComputer : null}
        backLabel={navigation.backTarget === null ? null : getCardLabel(navigation.backTarget)}
        onBack={navigation.goBack}
      >
        <PasswordVictoryPanel
          passwordInput={passwordInput}
          isGameComplete={isGameComplete}
          onPasswordChange={setPasswordInput}
          onPasswordSubmit={handlePasswordSubmit}
          onFinish={enregistrerFinDePartie}
        />
      </GameHeader>

      <GameToasts
        teammates={room.players.filter((p) => p.tool && p.pseudo !== myPseudo)}
        alert={customAlert}
        t={t}
      />

      <HistoryModal
        show={showHistory}
        deletedCards={board.deletedCards}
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
        onCancel={() => setShowQuitModal(false)}
        t={t}
      />

      <GameBoard
        minimizedCards={board.minimizedCards}
        setMinimizedCards={board.setMinimizedCards}
      />

      {zoomedProp && <PostItZoom name={zoomedProp} onClose={() => setZoomedProp(null)} />}

      <GameOverModal show={showGameOverModal} t={t} />

      <ComputerScreen
        open={computerOpen && !showGameOverModal}
        onClose={closeComputer}
        onBuyPassword={buyPassword}
        visitedCards={visitedCards}
        temps={temps}
        lang={currentLang}
      />

      <HintModal
        activeHintCard={activeHintCard}
        hintState={hintState}
        currentLang={currentLang}
        onClose={() => setActiveHintCard(null)}
        onNext={nextHint}
        onSkip={skipWithPenalty}
      />

      {/* the machine of the professor's computer has its own animation, with the texts of the computer */}
      {demo?.type === "enigma" ? (
        <CryptoLangContext.Provider value={currentLang}>
          <EnigmaDemo key={demoId} onClose={() => setDemoId(null)} />
        </CryptoLangContext.Provider>
      ) : (
        demo && <CipherCinematic key={demoId} demo={demo} onClose={() => setDemoId(null)} />
      )}

      <PuzzleTools tools={tools} isMuted={isMuted} lang={currentLang} />

      {import.meta.env.DEV && testMode && (
        <Suspense fallback={null}>
          <TestPanel
            paused={timerPaused}
            onPause={setTimerPaused}
            onAddCard={(id) => board.setCardVisible(id, true)}
          />
        </Suspense>
      )}
    </div>
    </GameContext.Provider>
  );
}

export default JeuCartes;