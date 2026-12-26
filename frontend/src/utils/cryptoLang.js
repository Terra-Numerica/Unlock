// Language of the /crypto pages. The game opens them in a new tab with ?lang=fr|en in the URL; it is kept
// in the session storage of the tab so that it survives the navigation and a reload.
const KEY = "crypto-lang";
const SUPPORTED = ["fr", "en"];

export function readCryptoLanguage() {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (SUPPORTED.includes(fromUrl)) {
    sessionStorage.setItem(KEY, fromUrl);
    return fromUrl;
  }
  const saved = sessionStorage.getItem(KEY);
  return SUPPORTED.includes(saved) ? saved : "fr";
}
