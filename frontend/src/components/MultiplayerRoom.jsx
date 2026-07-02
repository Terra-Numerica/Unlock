import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import socket from "../socket";
import "../styles/MultiplayerRoom.css";

const MultiplayerRoom = ({ pseudo, language, onBack, onStartGame }) => {
  const [maxPlayers, setMaxPlayers] = useState(3);
  const [roomCode, setRoomCode] = useState("");
  const [players, setPlayers] = useState([]);
  const [roomCreated, setRoomCreated] = useState(false);
  const [joinCode, setJoinCode] = useState("");
  const location = useLocation();

  useEffect(() => {
    const onRoomUpdate = (data) => {
      const updatedPlayers = data.players || data;
      setPlayers([...updatedPlayers]);
      if (data.maxPlayers) {
        setMaxPlayers(data.maxPlayers);
      }
    };

    const onGameStarted = () => {
      if (onStartGame) {
        onStartGame({
          roomCode,
          players: players.map((p) => p.pseudo),
          isHost: players.find((p) => p.pseudo === pseudo)?.isHost,
        });
      }
    };

    const onError = (msg) => {
      alert(msg);
    };

    socket.on("room-update", onRoomUpdate);
    socket.on("game-started", onGameStarted);
    socket.on("error", onError);

    return () => {
      socket.off("room-update", onRoomUpdate);
      socket.off("game-started", onGameStarted);
      socket.off("error", onError);
    };
  }, [onStartGame, players, pseudo, roomCode]);

  const createRoom = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setRoomCode(code);
    setRoomCreated(true);
    socket.emit("create-room", {
      roomCode: code,
      pseudo,
      maxPlayers,
    });
  };

  const joinRoom = () => {
    if (!joinCode.trim()) return;
    const code = joinCode.toUpperCase();
    setRoomCode(code);
    setRoomCreated(true);
    socket.emit("join-room", { roomCode: code, pseudo });
  };

  const toggleReady = () => {
    socket.emit("toggle-ready", { roomCode, pseudo });
  };

  const handleStartGame = () => {
    socket.emit("start-game", roomCode);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      alert("Code copié dans le presse-papier !");
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = roomCode;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
        alert("Code copié !");
      } catch (copyErr) {
        console.error("Erreur lors de la copie :", copyErr);
      }
      document.body.removeChild(textArea);
    }
  };

  const isHost = players.find((p) => p.pseudo === pseudo)?.isHost;
  const allReady = players.length >= 2 && players.every((p) => p.ready === true);

  const t = {
    fr: {
      title: "Room Multijoueur",
      createRoom: "Créer une room",
      joinRoom: "Rejoindre une room",
      players: "Joueurs",
      maxPlayers: "Nombre maximum de joueurs",
      roomCode: "Code de la room",
      enterCode: "Entrer le code",
      join: "Rejoindre",
      waiting: "En attente...",
      ready: "Prêt",
      notReady: "Pas prêt",
      toggleReady: "Changer statut",
      startGame: "Lancer le jeu",
      leave: "Quitter",
      host: "(Hôte)",
      copyCode: "Copier le code",
    },
    en: {
      title: "Multiplayer Room",
      createRoom: "Create Room",
      joinRoom: "Join Room",
      players: "Players",
      maxPlayers: "Maximum players",
      roomCode: "Room Code",
      enterCode: "Enter code",
      join: "Join",
      waiting: "Waiting...",
      ready: "Ready",
      notReady: "Not ready",
      toggleReady: "Toggle status",
      startGame: "Start Game",
      leave: "Leave",
      host: "(Host)",
      copyCode: "Copy code",
    },
  };

  const text = t[language] || t.fr;

  return (
    <div className="multiplayer-room">
      <div className="room-overlay"></div>
      <div className="room-content">
        <h1 className="room-title">{text.title}</h1>

        {!roomCreated ? (
          <div className="setup-container">
            <div className="room-section">
              <h2 className="section-title">{text.createRoom}</h2>
              <div className="player-selector">
                <label className="selector-label">{text.maxPlayers}:</label>
                <div className="input-group">
                  <input
                    type="number"
                    min="2"
                    max="7"
                    value={maxPlayers}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      if (val >= 2 && val <= 7) {
                        setMaxPlayers(val);
                      } else if (e.target.value === "") {
                        setMaxPlayers("");
                      }
                    }}
                    className="player-number-input"
                  />
                  <span className="input-hint">(Entre 2 et 7 joueurs)</span>
                </div>
              </div>
              <button onClick={createRoom} className="create-btn">
                {text.createRoom}
              </button>
            </div>

            <div className="divider">
              <span className="divider-text">OU</span>
            </div>

            <div className="room-section">
              <h2 className="section-title">{text.joinRoom}</h2>
              <input
                type="text"
                placeholder={text.enterCode}
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                maxLength={6}
                className="code-input"
              />
              <button onClick={joinRoom} className="join-btn">
                {text.join}
              </button>
            </div>
          </div>
        ) : (
          <div className="room-container">
            <div className="code-box">
              <span className="code-label">{text.roomCode}:</span>
              <span className="room-code">{roomCode}</span>
              <button onClick={handleCopyCode} className="copy-btn">
                {text.copyCode}
              </button>
            </div>

            <div className="players-container">
              <h3 className="players-title">
                {text.players} ({players.length}/{maxPlayers})
              </h3>
              <div className="players-list">
                {players.map((player, index) => (
                  <div key={index} className="player-card">
                    <span className="player-name">
                      {player.pseudo} {player.isHost && text.host}
                    </span>
                    <span
                      className={`player-status ${player.ready ? "ready" : "not-ready"}`}
                    >
                      {player.ready ? text.ready : text.notReady}
                    </span>
                  </div>
                ))}
                {Array(Math.max(0, maxPlayers - players.length))
                  .fill(0)
                  .map((_, index) => (
                    <div key={`empty-${index}`} className="empty-slot">
                      <span className="empty-text">{text.waiting}</span>
                    </div>
                  ))}
              </div>
            </div>

            <div className="action-buttons">
              {!isHost && (
                <button onClick={toggleReady} className="ready-btn">
                  {text.toggleReady}
                </button>
              )}
              {isHost && (
                <button
                  onClick={handleStartGame}
                  className="start-btn"
                  disabled={!allReady}
                >
                  {text.startGame}
                </button>
              )}
              <button onClick={onBack} className="leave-btn">
                {text.leave}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiplayerRoom;
