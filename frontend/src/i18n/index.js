import { fr } from "./fr";
import { en } from "./en";

/** Texts of a language ("fr" | "en"); French by default. */
export const texts = (lang) => (lang === "en" ? en : fr);
