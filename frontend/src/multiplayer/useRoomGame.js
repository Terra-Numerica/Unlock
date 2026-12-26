import { useCallback, useEffect, useRef, useState } from "react";
import socket from "../socket";
import { clearRoomSession, readRoomSession } from "./roomSession";

// The link of the game page with the room of the team (see backend/sockets/roomStore.js). Without roomId (solo
// game) it does nothing: `send` is a no-op, so the game code can call it in both modes.
//
// handlers (the latest ones are always used):
//  - onNoSession(): this tab is not a player of the room (or the room is gone);
//  - onState(state, pseudo): first connection, with what the team did so far (state.log) to replay;
//  - onAction(action): an action of a teammate;
//  - onPhone(state): a teammate typed on the phone (shared live);
//  - onTime(seconds): the chronometer of the team;
//  - onGameOver(): the time is up;
//  - onFinished(result): the team won ({ temps, players }).
export function useRoomGame(roomId, handlers) {
  const handlersRef = useRef(handlers);
  useEffect(() => {
    handlersRef.current = handlers;
  });
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    if (!roomId) return undefined;
    const session = readRoomSession(roomId);
    if (!session) {
      handlersRef.current.onNoSession?.();
      return undefined;
    }

    let first = true;
    const join = () =>
      socket.emit("rejoin-room", { roomCode: roomId, playerId: session.playerId }, (res) => {
        if (!res?.ok) {
          handlersRef.current.onNoSession?.();
          return;
        }
        setPlayers(res.state.players);
        if (first) {
          first = false;
          handlersRef.current.onState?.(res.state, res.pseudo);
        } else {
          // back after a lost connection: the board is kept, only the chronometer is refreshed
          handlersRef.current.onTime?.(res.state.timeLeft);
        }
      });

    const onRoomUpdate = (room) => setPlayers(room.players);
    const onAction = (action) => handlersRef.current.onAction?.(action);
    const onPhone = (state) => handlersRef.current.onPhone?.(state);
    const onTime = (seconds) => handlersRef.current.onTime?.(seconds);
    const onOver = () => handlersRef.current.onGameOver?.();
    const onFinished = (result) => handlersRef.current.onFinished?.(result);

    socket.on("room-update", onRoomUpdate);
    socket.on("game-action", onAction);
    socket.on("phone-state", onPhone);
    socket.on("timer-update", onTime);
    socket.on("game-over", onOver);
    socket.on("game-finished", onFinished);
    // "connect" fires at the first connection, and again after each reconnection
    if (socket.connected) join();
    socket.on("connect", join);

    return () => {
      socket.off("room-update", onRoomUpdate);
      socket.off("game-action", onAction);
      socket.off("phone-state", onPhone);
      socket.off("timer-update", onTime);
      socket.off("game-over", onOver);
      socket.off("game-finished", onFinished);
      socket.off("connect", join);
    };
  }, [roomId]);

  // Tell the teammates what this player did on the board
  const send = useCallback(
    (action) => {
      if (roomId) socket.emit("game-action", { action });
    },
    [roomId],
  );

  // Tell the teammates which tool (puzzle window) is open on this screen: "phone", "morse" or null
  const setTool = useCallback(
    (tool) => {
      if (roomId) socket.emit("set-tool", { tool });
    },
    [roomId],
  );

  // Tell the teammates what is typed on the phone
  const sendPhone = useCallback(
    (state) => {
      if (roomId) socket.emit("phone-state", { state });
    },
    [roomId],
  );

  // The team ends the game (everybody is sent to the victory page by the server)
  const finish = useCallback(() => {
    if (roomId) socket.emit("finish-game");
  }, [roomId]);

  // The player leaves the team on purpose
  const leave = useCallback(() => {
    if (roomId) socket.emit("leave-room");
    clearRoomSession();
  }, [roomId]);

  return { players, send, setTool, sendPhone, finish, leave };
}
