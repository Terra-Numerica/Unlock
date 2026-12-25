import Card from "./Card";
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
  isFlipped9,
  setShowCard11,
  showCard13,
  isFlipped13,
  setIsFlipped13,
  setShowCard22,
  setShowCard23,
  showCard26,
  setShowCard26,
  isFlipped26,
  setIsFlipped26,
  setShowCard37,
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
  setShowCard59,
  showCard61,
  setShowCard61,
  isFlipped61,
  setIsFlipped61,
  setShowCard62,
  showCard63,
  setShowCard63,
  isFlipped63,
  setIsFlipped63,
  showCard64,
  setShowCard64,
  isFlipped64,
  setIsFlipped64,
  showCard77,
  setShowCard77,
  isFlipped77,
  setIsFlipped77,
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
  setShowCard88,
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
  handleFlip50,
  handleFlip55,
  handleFlip96,
  handleFlip97,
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
          <Card id={23} />
          <Card id={37} />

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

          <Card id={16} />

          {/* ===== CARTE 9 ===== */}
          <Card id={9} />

          {/* ===== CARTE 17 ===== */}
          <Card id={17} />

          <Card id={76} />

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

          <Card id={11} />

          {/* CARTE 67 */}
          <Card id={67} />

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

          <Card id={78} />


          <Card id={45} />

          {/* ===== CARTE 18 ===== */}
          <Card id={18} />
          <Card id={59} />

          {/* ===== 71 ===== */}
          <Card id={71} />
<MalusCard id={61} visible={showCard61} flipped={isFlipped61} minimizedCards={minimizedCards} />
          <Card id={62} />

<MalusCard id={63} visible={showCard63} flipped={isFlipped63} minimizedCards={minimizedCards} />
<MalusCard id={64} visible={showCard64} flipped={isFlipped64} minimizedCards={minimizedCards} />
          <Card id={74} />

          <Card id={31} />

          <Card id={21} />


          <Card id={14} />

          <Card id={75} />

<MalusCard id={2} visible={showCard2} flipped={isFlipped2} minimizedCards={minimizedCards} />

<MalusCard id={3} visible={showCard3} flipped={isFlipped3} minimizedCards={minimizedCards} />

          <Card id={4} />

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

          <Card id={88} />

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
          <Card id={22} />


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
