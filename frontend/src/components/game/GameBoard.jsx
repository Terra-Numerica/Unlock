import GameCard from "./GameCard";
import MalusCard from "./MalusCard";
import MinimizedBar from "./MinimizedBar";
import Card1Start from "./cards/Card1Start";
import Card26Enigma from "./cards/Card26Enigma";
import Card97Choices from "./cards/Card97Choices";
import Card96Choices from "./cards/Card96Choices";
import Card50FlipChain from "./cards/Card50FlipChain";
import Card56Enigma from "./cards/Card56Enigma";
import Card58DragDrop from "./cards/Card58DragDrop";
import Card13Enigma from "./cards/Card13Enigma";
import Card55Info from "./cards/Card55Info";

function GameBoard({
  showCard1,
  isFlipped1,
  setIsFlipped1,
  showCard2,
  isFlipped2,
  showCard3,
  isFlipped3,
  showCard4,
  isFlipped4,
  setIsFlipped4,
  showCard5,
  isFlipped5,
  showCard6,
  setShowCard6,
  isFlipped6,
  setIsFlipped6,
  showCard7,
  setShowCard7,
  isFlipped7,
  setIsFlipped7,
  showCard8,
  setShowCard8,
  isFlipped8,
  setIsFlipped8,
  showCard9,
  isFlipped9,
  setIsFlipped9,
  showCard11,
  setShowCard11,
  isFlipped11,
  showCard13,
  isFlipped13,
  setIsFlipped13,
  showCard14,
  isFlipped14,
  setIsFlipped14,
  showCard16,
  isFlipped16,
  setIsFlipped16,
  showCard17,
  isFlipped17,
  setIsFlipped17,
  showCard18,
  isFlipped18,
  setIsFlipped18,
  showCard21,
  isFlipped21,
  setIsFlipped21,
  showCard22,
  setShowCard22,
  isFlipped22,
  setIsFlipped22,
  showCard23,
  setShowCard23,
  isFlipped23,
  setIsFlipped23,
  showCard26,
  setShowCard26,
  isFlipped26,
  setIsFlipped26,
  showCard31,
  isFlipped31,
  setIsFlipped31,
  showCard37,
  setShowCard37,
  isFlipped37,
  showCard38,
  setShowCard38,
  isFlipped38,
  setIsFlipped38,
  showCard39,
  setShowCard39,
  isFlipped39,
  setIsFlipped39,
  showCard40,
  setShowCard40,
  isFlipped40,
  setIsFlipped40,
  showCard41,
  setShowCard41,
  isFlipped41,
  setIsFlipped41,
  showCard42,
  setShowCard42,
  isFlipped42,
  setIsFlipped42,
  showCard43,
  setShowCard43,
  isFlipped43,
  setIsFlipped43,
  showCard44,
  setShowCard44,
  isFlipped44,
  setIsFlipped44,
  showCard45,
  isFlipped45,
  setIsFlipped45,
  showCard49,
  setShowCard49,
  isFlipped49,
  setIsFlipped49,
  showCard50,
  isFlipped50,
  showCard55,
  setShowCard55,
  isFlipped55,
  showCard56,
  isFlipped56,
  setIsFlipped56,
  showCard58,
  setShowCard58,
  isFlipped58,
  setIsFlipped58,
  showCard59,
  setShowCard59,
  showCard61,
  setShowCard61,
  isFlipped61,
  setIsFlipped61,
  showCard62,
  setShowCard62,
  isFlipped62,
  showCard63,
  setShowCard63,
  isFlipped63,
  setIsFlipped63,
  showCard64,
  setShowCard64,
  isFlipped64,
  setIsFlipped64,
  showCard67,
  isFlipped67,
  setIsFlipped67,
  showCard71,
  isFlipped71,
  setIsFlipped71,
  showCard74,
  isFlipped74,
  setIsFlipped74,
  showCard75,
  isFlipped75,
  setIsFlipped75,
  showCard76,
  isFlipped76,
  setIsFlipped76,
  showCard77,
  setShowCard77,
  isFlipped77,
  setIsFlipped77,
  showCard78,
  isFlipped78,
  setIsFlipped78,
  showCard84,
  setShowCard84,
  isFlipped84,
  setIsFlipped84,
  showCard85,
  setShowCard85,
  isFlipped85,
  setIsFlipped85,
  showCard87,
  setShowCard87,
  isFlipped87,
  setIsFlipped87,
  showCard88,
  setShowCard88,
  isFlipped88,
  showCard90,
  setShowCard90,
  isFlipped90,
  setIsFlipped90,
  showCard91,
  setShowCard91,
  isFlipped91,
  setIsFlipped91,
  showCard93,
  isFlipped93,
  showCard94,
  isFlipped94,
  showCard95,
  isFlipped95,
  showCard96,
  isFlipped96,
  showCard97,
  setShowCard97,
  isFlipped97,
  minimizedCards,
  setMinimizedCards,
  handleSafeCardClick,
  triggerMalusCard,
  openHintModal,
  handleFlip11,
  handleFlip62,
  handleFlip50,
  handleFlip88,
  handleFlip55,
  handleFlip96,
  handleFlip97,
  handleFlip37,
  lock97,
  lock56,
  lock50,
  hasCard23,
  hasCard78,
  setShowPhone,
  setShowMorseHelp,
}) {
  return (
      <div className="cards-scroll">
        <div className="cards-row">
          <Card1Start
            showCard1={showCard1}
            isFlipped1={isFlipped1}
            minimizedCards={minimizedCards}
            handleSafeCardClick={handleSafeCardClick}
            setIsFlipped1={setIsFlipped1}
            setShowCard23={setShowCard23}
            setShowCard26={setShowCard26}
            setMinimizedCards={setMinimizedCards}
          />

          <Card26Enigma
            showCard26={showCard26}
            isFlipped26={isFlipped26}
            minimizedCards={minimizedCards}
            hasCard23={hasCard23}
            handleSafeCardClick={handleSafeCardClick}
            setIsFlipped26={setIsFlipped26}
            setShowCard37={setShowCard37}
            setShowCard87={setShowCard87}
            setIsFlipped87={setIsFlipped87}
            setShowCard77={setShowCard77}
            setIsFlipped77={setIsFlipped77}
            setShowCard49={setShowCard49}
            setIsFlipped49={setIsFlipped49}
            setMinimizedCards={setMinimizedCards}
            openHintModal={openHintModal}
            setShowPhone={setShowPhone}
            triggerMalusCard={triggerMalusCard}
          />

          {/* ===== CARTE 23 ===== */}
          <GameCard
            id={23}
            visible={showCard23}
            flipped={isFlipped23}
            minimized={minimizedCards.includes(23)}
            onSafeFlip={() => handleSafeCardClick("card23", () => setIsFlipped23(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 23])}
          />
          <GameCard
            id={37}
            visible={showCard37}
            flipped={isFlipped37}
            minimized={minimizedCards.includes(37)}
            onSafeFlip={() => handleSafeCardClick("card37", handleFlip37)}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 37])}
          />

<MalusCard id={39} visible={showCard39} flipped={isFlipped39} minimizedCards={minimizedCards} />

<MalusCard id={42} visible={showCard42} flipped={isFlipped42} minimizedCards={minimizedCards} />
<MalusCard id={43} visible={showCard43} flipped={isFlipped43} minimizedCards={minimizedCards} />
          <Card97Choices
            showCard97={showCard97}
            isFlipped97={isFlipped97}
            minimizedCards={minimizedCards}
            lock97={lock97}
            handleSafeCardClick={handleSafeCardClick}
            handleFlip97={handleFlip97}
            setShowCard38={setShowCard38}
            setIsFlipped38={setIsFlipped38}
            setShowCard40={setShowCard40}
            setIsFlipped40={setIsFlipped40}
            setShowCard41={setShowCard41}
            setIsFlipped41={setIsFlipped41}
            setShowCard55={setShowCard55}
            setMinimizedCards={setMinimizedCards}
            openHintModal={openHintModal}
            triggerMalusCard={triggerMalusCard}
          />

          <MalusCard id={38} visible={showCard38} flipped={isFlipped38} minimizedCards={minimizedCards} />
          <MalusCard id={40} visible={showCard40} flipped={isFlipped40} minimizedCards={minimizedCards} />
          <MalusCard id={41} visible={showCard41} flipped={isFlipped41} minimizedCards={minimizedCards} />

          <Card55Info
            showCard55={showCard55}
            isFlipped55={isFlipped55}
            minimizedCards={minimizedCards}
            handleSafeCardClick={handleSafeCardClick}
            handleFlip55={handleFlip55}
            setShowCard22={setShowCard22}
            setMinimizedCards={setMinimizedCards}
          />

          <GameCard
            id={16}
            visible={showCard16}
            flipped={isFlipped16}
            minimized={minimizedCards.includes(16)}
            onSafeFlip={() => handleSafeCardClick("card16", () => setIsFlipped16(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 16])}
          />

          {/* ===== CARTE 9 ===== */}
          <GameCard
            id={9}
            visible={showCard9}
            flipped={isFlipped9}
            minimized={minimizedCards.includes(9)}
            onSafeFlip={() => handleSafeCardClick("card9", () => setIsFlipped9(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 9])}
          />

          {/* ===== CARTE 17 ===== */}
          <GameCard
            id={17}
            visible={showCard17}
            flipped={isFlipped17}
            minimized={minimizedCards.includes(17)}
            onSafeFlip={() => handleSafeCardClick("card17", () => setIsFlipped17(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 17])}
          />

          <GameCard
            id={76}
            visible={showCard76}
            flipped={isFlipped76}
            minimized={minimizedCards.includes(76)}
            onSafeFlip={() => handleSafeCardClick("card76", () => setIsFlipped76(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 76])}
          />

          <MalusCard id={87} visible={showCard87} flipped={isFlipped87} minimizedCards={minimizedCards} />

          <MalusCard id={77} visible={showCard77} flipped={isFlipped77} minimizedCards={minimizedCards} />

          <MalusCard id={49} visible={showCard49} flipped={isFlipped49} minimizedCards={minimizedCards} />

          <Card58DragDrop
            showCard58={showCard58}
            isFlipped58={isFlipped58}
            showCard91={showCard91}
            isFlipped91={isFlipped91}
            minimizedCards={minimizedCards}
            handleSafeCardClick={handleSafeCardClick}
            setIsFlipped58={setIsFlipped58}
            setIsFlipped91={setIsFlipped91}
            setShowCard58={setShowCard58}
            setShowCard91={setShowCard91}
            setShowCard59={setShowCard59}
            setMinimizedCards={setMinimizedCards}
          />

                    <Card13Enigma
            showCard13={showCard13}
            isFlipped13={isFlipped13}
            minimizedCards={minimizedCards}
            hasCard78={hasCard78}
            handleSafeCardClick={handleSafeCardClick}
            setIsFlipped13={setIsFlipped13}
            setShowCard11={setShowCard11}
            setShowCard6={setShowCard6}
            setIsFlipped6={setIsFlipped6}
            setShowCard7={setShowCard7}
            setIsFlipped7={setIsFlipped7}
            setShowCard8={setShowCard8}
            setIsFlipped8={setIsFlipped8}
            setShowCard90={setShowCard90}
            setIsFlipped90={setIsFlipped90}
            setMinimizedCards={setMinimizedCards}
            openHintModal={openHintModal}
            triggerMalusCard={triggerMalusCard}
          />

          <MalusCard id={6} visible={showCard6} flipped={isFlipped6} minimizedCards={minimizedCards} />

<MalusCard id={7} visible={showCard7} flipped={isFlipped7} minimizedCards={minimizedCards} />

<MalusCard id={8} visible={showCard8} flipped={isFlipped8} minimizedCards={minimizedCards} />

<MalusCard id={90} visible={showCard90} flipped={isFlipped90} minimizedCards={minimizedCards} />

          <GameCard
            id={11}
            visible={showCard11}
            flipped={isFlipped11}
            minimized={minimizedCards.includes(11)}
            onSafeFlip={() => handleSafeCardClick("card11", handleFlip11)}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 11])}
          />

          {/* CARTE 67 */}
          <GameCard
            id={67}
            visible={showCard67}
            flipped={isFlipped67}
            minimized={minimizedCards.includes(67)}
            onSafeFlip={() => handleSafeCardClick("card67", () => setIsFlipped67(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 67])}
          />

          <Card56Enigma
            showCard56={showCard56}
            isFlipped56={isFlipped56}
            minimizedCards={minimizedCards}
            lock56={lock56}
            handleSafeCardClick={handleSafeCardClick}
            setIsFlipped56={setIsFlipped56}
            setShowCard61={setShowCard61}
            setIsFlipped61={setIsFlipped61}
            setShowCard62={setShowCard62}
            setShowCard63={setShowCard63}
            setIsFlipped63={setIsFlipped63}
            setShowCard64={setShowCard64}
            setIsFlipped64={setIsFlipped64}
            setMinimizedCards={setMinimizedCards}
            openHintModal={openHintModal}
            triggerMalusCard={triggerMalusCard}
          />

          <GameCard
            id={78}
            visible={showCard78}
            flipped={isFlipped78}
            minimized={minimizedCards.includes(78)}
            onSafeFlip={() => handleSafeCardClick("card78", () => setIsFlipped78(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 78])}
          />


          <GameCard
            id={45}
            visible={showCard45}
            flipped={isFlipped45}
            minimized={minimizedCards.includes(45)}
            onSafeFlip={() => handleSafeCardClick("card45", () => setIsFlipped45(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 45])}
          />

          {/* ===== CARTE 18 ===== */}
          <GameCard
            id={18}
            visible={showCard18}
            flipped={isFlipped18}
            minimized={minimizedCards.includes(18)}
            onSafeFlip={() => handleSafeCardClick("card18", () => setIsFlipped18(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 18])}
          />
          <GameCard
            id={59}
            visible={showCard59}
            flipped
            minimized={minimizedCards.includes(59)}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 59])}
          />

          {/* ===== 71 ===== */}
          <GameCard
            id={71}
            visible={showCard71}
            flipped={isFlipped71}
            minimized={minimizedCards.includes(71)}
            onSafeFlip={() => handleSafeCardClick("card71", () => setIsFlipped71(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 71])}
          />
<MalusCard id={61} visible={showCard61} flipped={isFlipped61} minimizedCards={minimizedCards} />
          <GameCard
            id={62}
            visible={showCard62}
            flipped={isFlipped62}
            minimized={minimizedCards.includes(62)}
            onSafeFlip={() => handleSafeCardClick("card62", handleFlip62)}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 62])}
          />

<MalusCard id={63} visible={showCard63} flipped={isFlipped63} minimizedCards={minimizedCards} />
<MalusCard id={64} visible={showCard64} flipped={isFlipped64} minimizedCards={minimizedCards} />
          <GameCard
            id={74}
            visible={showCard74}
            flipped={isFlipped74}
            minimized={minimizedCards.includes(74)}
            onSafeFlip={() => handleSafeCardClick("card74", () => setIsFlipped74(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 74])}
          />

          <GameCard
            id={31}
            visible={showCard31}
            flipped={isFlipped31}
            minimized={minimizedCards.includes(31)}
            onSafeFlip={() => handleSafeCardClick("card31", () => setIsFlipped31(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 31])}
            hintId="card31"
            onHint={openHintModal}
          />

          <GameCard
            id={21}
            visible={showCard21}
            flipped={isFlipped21}
            minimized={minimizedCards.includes(21)}
            onSafeFlip={() => handleSafeCardClick("card21", () => setIsFlipped21(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 21])}
          />


          <GameCard
            id={14}
            visible={showCard14}
            flipped={isFlipped14}
            minimized={minimizedCards.includes(14)}
            onSafeFlip={() => handleSafeCardClick("card14", () => setIsFlipped14(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 14])}
          />

          <GameCard
            id={75}
            visible={showCard75}
            flipped={isFlipped75}
            minimized={minimizedCards.includes(75)}
            onSafeFlip={() => handleSafeCardClick("card75", () => setIsFlipped75(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 75])}
          />

<MalusCard id={2} visible={showCard2} flipped={isFlipped2} minimizedCards={minimizedCards} />

<MalusCard id={3} visible={showCard3} flipped={isFlipped3} minimizedCards={minimizedCards} />

          <GameCard
            id={4}
            visible={showCard4}
            flipped={isFlipped4}
            minimized={minimizedCards.includes(4)}
            onSafeFlip={() => handleSafeCardClick("card4", () => setIsFlipped4(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 4])}
          />

          <Card50FlipChain
            showCard50={showCard50}
            isFlipped50={isFlipped50}
            minimizedCards={minimizedCards}
            lock50={lock50}
            handleSafeCardClick={handleSafeCardClick}
            handleFlip50={handleFlip50}
            setShowCard88={setShowCard88}
            setShowCard85={setShowCard85}
            setIsFlipped85={setIsFlipped85}
            setShowCard84={setShowCard84}
            setIsFlipped84={setIsFlipped84}
            setShowCard44={setShowCard44}
            setIsFlipped44={setIsFlipped44}
            setMinimizedCards={setMinimizedCards}
            openHintModal={openHintModal}
            setShowMorseHelp={setShowMorseHelp}
            triggerMalusCard={triggerMalusCard}
          />

          <GameCard
            id={88}
            visible={showCard88}
            flipped={isFlipped88}
            minimized={minimizedCards.includes(88)}
            onSafeFlip={() => handleSafeCardClick("card88", handleFlip88)}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 88])}
            hintId="card88"
            onHint={openHintModal}
          />

<MalusCard id={85} visible={showCard85} flipped={isFlipped85} minimizedCards={minimizedCards} />

<MalusCard id={84} visible={showCard84} flipped={isFlipped84} minimizedCards={minimizedCards} />

<MalusCard id={44} visible={showCard44} flipped={isFlipped44} minimizedCards={minimizedCards} />

          <Card96Choices
            showCard96={showCard96}
            isFlipped96={isFlipped96}
            isFlipped9={isFlipped9}
            minimizedCards={minimizedCards}
            handleSafeCardClick={handleSafeCardClick}
            handleFlip96={handleFlip96}
            setShowCard39={setShowCard39}
            setIsFlipped39={setIsFlipped39}
            setShowCard42={setShowCard42}
            setIsFlipped42={setIsFlipped42}
            setShowCard43={setShowCard43}
            setIsFlipped43={setIsFlipped43}
            setShowCard97={setShowCard97}
            setMinimizedCards={setMinimizedCards}
            openHintModal={openHintModal}
            triggerMalusCard={triggerMalusCard}
          />

          <MalusCard id={93} visible={showCard93} flipped={isFlipped93} minimizedCards={minimizedCards} />

          {/* ===== CARTE 22 ===== */}
          <GameCard
            id={22}
            visible={showCard22}
            flipped={isFlipped22}
            minimized={minimizedCards.includes(22)}
            onSafeFlip={() => handleSafeCardClick("card22", () => setIsFlipped22(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 22])}
          />


<MalusCard id={94} visible={showCard94} flipped={isFlipped94} minimizedCards={minimizedCards} />

<MalusCard id={95} visible={showCard95} flipped={isFlipped95} minimizedCards={minimizedCards} />

<MalusCard id={5} visible={showCard5} flipped={isFlipped5} minimizedCards={minimizedCards} />
        </div>

        <MinimizedBar
          minimizedCards={minimizedCards}
          onRestore={(id) =>
            setMinimizedCards((prev) => prev.filter((c) => c !== id))
          }
        />
      </div>
  );
}

export default GameBoard;
