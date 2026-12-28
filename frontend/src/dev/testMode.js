// Test mode, on the Vite development server only: open the game with "?test" in the address. It is remembered for
// the tab, so that a game started from the home page (in English, say) keeps it. "?test=0" leaves it.
export function isTestMode() {
  if (!import.meta.env.DEV) return false;
  const param = new URLSearchParams(window.location.search).get("test");
  if (param !== null) sessionStorage.setItem("testMode", param === "0" ? "" : "1");
  return sessionStorage.getItem("testMode") === "1";
}
