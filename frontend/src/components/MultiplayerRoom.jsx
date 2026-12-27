import React, { useState, useEffect, useRef } from "react";
import socket from "../socket";
import { fr } from "../i18n/fr";
import { en } from "../i18n/en";
import { saveRoomSession, clearRoomSession } from "../multiplayer/roomSession";
import "../styles/MultiplayerRoom.css";

// Line icons of the buttons of the waiting room (same style as the other icons of the game)
const ICONS = {
  check: <path d="M4 12.5l5 5L20 6.5" />,
  cross: <path d="M6 6l12 12M18 6L6 18" />,
  play: <path d="M7 4.5v15l12-7.5z" />,
  exit: <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />,
};

function RoomIcon({ name }) {
  return (
    <svg
      className="room-btn-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

const MultiplayerRoom = ({ pseudo, language, onBack, onStartGame }) => {
  const [maxPlayers, setMaxPlayers] = useState(3);
  const [roomCode, setRoomCode] = useState("");
  const [players, setPlayers] = useState([]);
  const [roomCreated, setRoomCreated] = useState(false);
  const [joinCode, setJoinCode] = useState("");
  const text = (language === "en" ? en : fr).room;
  const [message, setMessage] = useState(null); // an error to show in a dialog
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

    // In the lobby the server forgets a player whose connection drops: say so, and go back to the entry
    const onDisconnect = () => {
      if (!roomCodeRef.current) return;
      roomCodeRef.current = "";
      clearRoomSession();
      setRoomCode("");
      setRoomCreated(false);
      setPlayers([]);
      setMessage(text.errors.disconnected);
    };

    socket.on("room-update", onRoomUpdate);
    socket.on("game-started", onGameStarted);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("room-update", onRoomUpdate);
      socket.off("game-started", onGameStarted);
      socket.off("disconnect", onDisconnect);
    };
  }, [onStartGame, text]);

  // The server answers with the code of the room and the token of the player (kept to come back after a reload)
  const enterRoom = (res) => {
    if (!res?.ok) {
      setMessage(text.errors[res?.error] || text.errors.default);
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
      if (!res?.ok) setMessage(text.errors[res?.error] || text.errors.default);
    });
  };

  const handleLeave = () => {
    socket.emit("leave-room");
    clearRoomSession();
    onBack();
  };

  // the host can start once another player is ready (the others may be missing or late)
  const someoneReady = players.some((p) => !p.isHost && p.ready);
  const me = players.find((p) => p.pseudo === pseudo);
  const isHost = me?.isHost;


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
                    onKeyDown={(e) => e.key === "Enter" && joinRoom()}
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
            <div className="room-section">
              <div className="section-body section-body--column">
                <h2 className="section-title">{text.roomCode}</h2>
                <div className="room-code-area">
                  <p className="room-code">{roomCode}</p>
                </div>
              </div>
              <div className="section-footer">
                <p className="input-hint">{isHost ? text.shareCode : text.waitHost}</p>
              </div>
            </div>

            <div className="room-section">
              <div className="section-body">
                <h2 className="section-title">
                  {text.players} ({players.length}/{maxPlayers})
                </h2>
                <ul className="players-list">
                  {players.map((player) => (
                    <li key={player.pseudo} className="player-row">
                      <span className={`led ${player.ready ? "led--on" : ""}`} aria-hidden="true" />
                      <span className="player-name">
                        {player.pseudo}
                        {player.isHost && <span className="player-host"> {text.host}</span>}
                      </span>
                      <span className="player-status">{player.ready ? text.ready : text.notReady}</span>
                    </li>
                  ))}
                  {Array(Math.max(0, maxPlayers - players.length))
                    .fill(0)
                    .map((_, index) => (
                      <li key={`empty-${index}`} className="player-row player-row--empty">
                        <span className="led" aria-hidden="true" />
                        <span className="player-name">{text.waiting}</span>
                      </li>
                    ))}
                </ul>
              </div>
              <div className="section-footer section-footer--actions">
                {!isHost && (
                  <button onClick={toggleReady} className="ready-btn">
                    <RoomIcon name={me?.ready ? "cross" : "check"} />
                    {me?.ready ? text.notReady : text.ready}
                  </button>
                )}
                {isHost && (
                  <button onClick={handleStartGame} className="start-btn" disabled={!someoneReady}>
                    <RoomIcon name="play" />
                    {text.start}
                  </button>
                )}
                <button onClick={handleLeave} className="leave-btn">
                  <RoomIcon name="exit" />
                  {text.leave}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* outside of the panel: its blur would make the overlay cover the panel only */}
      {message && (
        <div className="room-dialog-overlay" onClick={() => setMessage(null)}>
          <div
            className="room-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-describedby="room-dialog-text"
            onClick={(e) => e.stopPropagation()}
          >
            <p id="room-dialog-text" className="room-dialog-text">
              {message}
            </p>
            <button className="room-dialog-btn" onClick={() => setMessage(null)} autoFocus>
              {text.ok}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiplayerRoom;
