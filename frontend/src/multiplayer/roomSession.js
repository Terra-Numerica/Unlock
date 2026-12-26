// Who this tab is in a room: the token the server gave when the player created or joined it. It lets the player
// come back to the same place after a reload (sessionStorage: one identity per tab).
const KEY = "unlock-room-session";

export function saveRoomSession(session) {
  sessionStorage.setItem(KEY, JSON.stringify(session));
}

// The session of a given room, or null (another room, nothing saved, damaged value)
export function readRoomSession(roomCode) {
  try {
    const session = JSON.parse(sessionStorage.getItem(KEY));
    return session && session.roomCode === roomCode && session.playerId ? session : null;
  } catch {
    return null;
  }
}

export function clearRoomSession() {
  sessionStorage.removeItem(KEY);
}
