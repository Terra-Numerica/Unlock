import FrenchFlag from "./FrenchFlag";
import { en } from "../i18n/en";

/** The warning of the English version: the answers are French words, and the flag which recalls it. */
export default function FrenchNotice() {
  const { answers, beforeFlag, afterFlag } = en.frenchNotice;
  return (
    <>
      {answers}
      <br />
      {beforeFlag} <FrenchFlag className="french-flag--inline" /> {afterFlag}
    </>
  );
}
