import React, { useState, useEffect, useRef } from "react";
import socket from "../socket";
import { fr } from "../i18n/fr";
import { en } from "../i18n/en";
import { saveRoomSession, clearRoomSession } from "../multiplayer/roomSession";
import "../styles/MultiplayerRoom.css";

const MultiplayerRoom = ({ pseudo, language, onBack, onStartGame }) => {
  const [maxPlayers, setMaxPlayers] = useState(3);
  const [roomCode, setRoomCode] = useState("");
  const [players, setPlayers] = useState([]);
  const [roomCreated, setRoomCreated] = useState(false);
  const [joinCode, setJoinCode] = useState("");
  const text = (language === "en" ? en : fr).room;
  // the latest room code, for the listeners below
  const roomCodeRef = useRef("");
  useEffect(() => {
    roomCodeRef.current = roomCode;
  }, [roomCode]);

  useEffect(() => {
    const onRoomUpdate = (data) => {
      const updatedPlayers = data.players || data;
      setPlayers([...updatedPlayers]);
      if (data.maxPlayers) {
        setMaxPlayers(data.maxPlayers);
      }
    };

    const onGameStarted = () => {
      onStartGame?.({ roomCode: roomCodeRef.current });
    };

    socket.on("room-update", onRoomUpdate);
    socket.on("game-started", onGameStarted);

    return () => {
      socket.off("room-update", onRoomUpdate);
      socket.off("game-started", onGameStarted);
    };
  }, [onStartGame]);

  // The server answers with the code of the room and the token of the player (kept to come back after a reload)
  const enterRoom = (res) => {
    if (!res?.ok) {
      alert(text.errors[res?.error] || text.errors.default);
      return;
    }
    saveRoomSession({ roomCode: res.roomCode, playerId: res.playerId, pseudo });
    setRoomCode(res.roomCode);
    setRoomCreated(true);
  };

  const createRoom = () => {
    socket.emit("create-room", { pseudo, maxPlayers }, enterRoom);
  };

  const joinRoom = () => {
    if (!joinCode.trim()) return;
    socket.emit("join-room", { roomCode: joinCode.trim().toUpperCase(), pseudo }, enterRoom);
  };

  const toggleReady = () => {
    socket.emit("toggle-ready");
  };

  const handleStartGame = () => {
    socket.emit("start-game", null, (res) => {
      if (!res?.ok) alert(text.errors[res?.error] || text.errors.default);
    });
  };

  const handleLeave = () => {
    socket.emit("leave-room");
    clearRoomSession();
    onBack();
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      alert(text.codeCopied);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = roomCode;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
        alert(text.codeCopied);
      } catch (copyErr) {
        console.error("Copy failed:", copyErr);
      }
      document.body.removeChild(textArea);
    }
  };

  const isHost = players.find((p) => p.pseudo === pseudo)?.isHost;
  const allReady = players.length >= 2 && players.every((p) => p.ready === true);


  return (
    <div className="multiplayer-room">
      <div className="room-overlay"></div>
      <div className="room-content">
        <h1 className="room-title">
          <span className="room-prompt">&gt;</span> {roomCreated ? text.lobbyTitle : text.title}
          <span className="room-cursor" aria-hidden="true" />
        </h1>

        {!roomCreated ? (
          <div className="setup-container">
            <div className="room-section">
              <div className="section-body">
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
                    <span className="input-hint">{text.sizeHint}</span>
                  </div>
                </div>
              </div>
              <div className="section-footer">
                <button onClick={createRoom} className="create-btn">
                  {text.create}
                </button>
              </div>
            </div>

            <div className="divider" role="separator">
              <span className="divider-text">{text.or}</span>
            </div>

            <div className="room-section">
              <div className="section-body">
                <h2 className="section-title">{text.joinRoom}</h2>
                <div className="player-selector">
                  <label className="selector-label" htmlFor="room-code-input">
                    {text.enterCode}:
                  </label>
                  <input
                    id="room-code-input"
                    type="text"
                    value={joinCode}
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                    maxLength={6}
                    className="code-input"
                  />
                </div>
              </div>
              <div className="section-footer">
                <button onClick={joinRoom} className="join-btn">
                  {text.join}
                </button>
              </div>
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
              <button onClick={handleLeave} className="leave-btn">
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
