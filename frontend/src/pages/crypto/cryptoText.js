import { createContext, useContext } from "react";
import { cryptoFr } from "../../i18n/crypto/fr";
import { cryptoEn } from "../../i18n/crypto/en";

export const CRYPTO_TEXTS = { fr: cryptoFr, en: cryptoEn };

// Language of the tools: provided by CryptoLayout, which reads it from the address of the tab.
export const CryptoLangContext = createContext("fr");

export function useCryptoText() {
  return CRYPTO_TEXTS[useContext(CryptoLangContext)];
}
