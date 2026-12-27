import PhoneModal from "../PhoneModal";
import ClavierMorse from "../ClavierMorse";
import { getCardLabel, getToolCard } from "../../game/cardsMeta";

const morse = getToolCard("morse");

/** The open keypads; `tools`: what usePuzzleTools returns. */
function PuzzleTools({ tools, isMuted, lang }) {
  return (
    <>
      {tools.isOpen.phone && (
        <PhoneModal
          onClose={() => tools.close("phone")}
          onVerify={tools.verifyPhone}
          isMuted={isMuted}
          lang={lang}
          value={tools.phoneState}
          onChange={tools.changePhone}
        />
      )}
      {tools.isOpen.morse && (
        <ClavierMorse
          code={morse.code}
          unlocks={getCardLabel(morse.unlocks)}
          onClose={() => tools.close("morse")}
          onSuccess={tools.solveMorse}
          isMuted={isMuted}
          lang={lang}
        />
      )}
    </>
  );
}

export default PuzzleTools;
