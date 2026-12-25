import CardZoomButton from "./CardZoomButton";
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
import { cardClassName, cardOrder } from "../../game/cardKinds";
import CardMarkers from "./CardMarkers";
import CardNeeds from "./CardNeeds";
import { getCardFront } from "../../utils/cardImages";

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
          {/* ===== 37 ===== */}
          {showCard37 && !minimizedCards.includes(37) && (
            <div
              className={cardClassName(37, isFlipped37)} style={{ order: cardOrder(37) }}
              data-card={37}
              onClick={
                !isFlipped37
                  ? () => handleSafeCardClick("card37", handleFlip37)
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <span className="card-no">37</span>
                </div>
                <div className="card-face front">
                  <img
                    src={getCardFront(37)}
                    alt="Face carte 37"
                  />
                  {/* Hotspots pour votre partie */}
                  {isFlipped37 && (
                    <>
                      <CardMarkers cardId={37} />


                    </>
                  )}
                </div>
              </div>
              {isFlipped37 && (
                <>
<CardZoomButton cardId={37} />
<button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 37]); // ← ID de la carte
                  }}
                ></button>
</>
              )}
            </div>
          )}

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

                    {showCard16 && !minimizedCards.includes(16) && (
            <div
              className={cardClassName(16, isFlipped16)} style={{ order: cardOrder(16) }}
              data-card={16}
              onClick={
                !isFlipped16
                  ? () =>
                      handleSafeCardClick("card16", () => setIsFlipped16(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <span className="card-no">16</span>
                </div>
                <div className="card-face front">
                  <img src={getCardFront(16)} alt="Face 16" />

                  {/*  HOTSPOTS */}
                  {isFlipped16 && (
                    <>
                      <CardMarkers cardId={16} />



                    </>
                  )}
                </div>
              </div>
              {isFlipped16 && (
                <>
<CardZoomButton cardId={16} />
<button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 16]);
                  }}
                ></button>
</>
              )}
            </div>
          )}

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

          {showCard76 && !minimizedCards.includes(76) && (
            <div
              className={cardClassName(76, isFlipped76)} style={{ order: cardOrder(76) }}
              data-card={76}
              onClick={
                !isFlipped76
                  ? () =>
                      handleSafeCardClick("card76", () => setIsFlipped76(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <span className="card-no">76</span>
                </div>
                <div className="card-face front">
                  <img
                    src={getCardFront(76)}
                    alt="Face carte 76"
                  />
                  {isFlipped76 && (
                    <>
                      <CardMarkers cardId={76} />








                    </>
                  )}
                </div>
              </div>
              {isFlipped76 && (
                <>
<CardZoomButton cardId={76} />
<button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 76]); // ← ID de la carte
                  }}
                ></button>
</>
              )}
            </div>
          )}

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

          {/* CARTE 11 -  */}

          {showCard11 && !minimizedCards.includes(11) && (
            <div
              className={cardClassName(11, isFlipped11)} style={{ order: cardOrder(11) }}
              data-card={11}
              onClick={
                !isFlipped11
                  ? () => handleSafeCardClick("card11", handleFlip11)
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <span className="card-no">11</span>
                </div>
                <div className="card-face front">
                  <img
                    src={getCardFront(11)}
                    alt="Face carte 11"
                  />


                  {isFlipped11 && (
                    <>
                      <CardMarkers cardId={11} />
                    </>
                  )}
                </div>
              </div>
              {isFlipped11 && (
                <>
<CardZoomButton cardId={11} />
<button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 11]);
                  }}
                ></button>
</>
              )}
            </div>
          )}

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


          {/* ===== CARTE 45 ===== */}
          {showCard45 && !minimizedCards.includes(45) && (
            <div
              className={cardClassName(45, isFlipped45)} style={{ order: cardOrder(45) }}
              data-card={45}
              onClick={
                !isFlipped45
                  ? () =>
                      handleSafeCardClick("card45", () => setIsFlipped45(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <span className="card-no">45</span>
                </div>
                <div className="card-face front">
                  <img src={getCardFront(45)} alt="Face 45" />

                  {isFlipped45 && (
                    <>
                      <CardMarkers cardId={45} />
                    </>
                  )}
                </div>
              </div>
              {isFlipped45 && (
                <>
<CardZoomButton cardId={45} />
<button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 45]);
                  }}
                ></button>
</>
              )}
            </div>
          )}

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
          {showCard62 && !minimizedCards.includes(62) && (
            <div
              className={cardClassName(62, isFlipped62)} style={{ order: cardOrder(62) }}
              data-card={62}
              onClick={
                !isFlipped62
                  ? () => handleSafeCardClick("card62", handleFlip62)
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <span className="card-no">62</span>
                </div>
                <div className="card-face front">
                  <img
                    src={getCardFront(62)}
                    alt="Face carte 62"
                  />
                </div>
              </div>
              {isFlipped62 && (
                <>
<CardZoomButton cardId={62} />
<button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 62]);
                  }}
                ></button>
</>
              )}
            </div>
          )}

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

          {showCard31 && !minimizedCards.includes(31) && (
            <div
              className={cardClassName(31, isFlipped31)} style={{ order: cardOrder(31) }}
              data-card={31}
              onClick={
                !isFlipped31
                  ? () =>
                      handleSafeCardClick("card31", () => setIsFlipped31(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <span className="card-no">31</span>
                </div>
                <div className="card-face front">
                  <img
                    src={getCardFront(31)}
                    alt="Face carte 31"
                  />
                  <CardNeeds cardId={31} />
                  {isFlipped31 && (
                    <button
                      className="btn-hint-light"
 title="Voir un indice"
 aria-label="Voir un indice"
 onClick={(e) => {
                        e.stopPropagation();
                        openHintModal("card31");
                      }}
 ></button>
                  )}
                  {/* HOTSPOTS 2 / 3 / 4 / 5 */}
                  {isFlipped31 && (
                    <>
                      <CardMarkers cardId={31} />



                    </>
                  )}
                </div>
              </div>
              {isFlipped31 && (
                <>
<CardZoomButton cardId={31} />
<button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 31]);
                  }}
                ></button>
</>
              )}
            </div>
          )}

          {showCard21 && !minimizedCards.includes(21) && (
            <div
              className={cardClassName(21, isFlipped21)} style={{ order: cardOrder(21) }}
              data-card={21}
              onClick={
                !isFlipped21
                  ? () =>
                      handleSafeCardClick("card21", () => setIsFlipped21(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <span className="card-no">21</span>
                </div>
                <div className="card-face front">
                  <img
                    src={getCardFront(21)}
                    alt="Face carte 21"
                  />

                  {/* HOTSPOT POUR LE POST-IT (ROTOR 1) */}
                  {isFlipped21 && <CardMarkers cardId={21} />}
                </div>
              </div>
              {isFlipped21 && (
                <>
<CardZoomButton cardId={21} />
<button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 21]);
                  }}
                ></button>
</>
              )}
            </div>
          )}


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

          {showCard4 && !minimizedCards.includes(4) && (
            <div
              className={cardClassName(4, isFlipped4)} style={{ order: cardOrder(4) }}
              data-card={4}
              onClick={
                !isFlipped4
                  ? () =>
                      handleSafeCardClick("card4", () => setIsFlipped4(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <span className="card-no">4</span>
                </div>
                <div className="card-face front">
                  <img src={getCardFront(4)} alt="Face carte 4" />

                  {isFlipped4 && <CardMarkers cardId={4} />}
                </div>
              </div>
              {isFlipped4 && (
                <>
<CardZoomButton cardId={4} />
<button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 4]);
                  }}
                ></button>
</>
              )}
            </div>
          )}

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

                    {/* CARTE 88 */}
          {showCard88 && !minimizedCards.includes(88) && (
            <div
              className={cardClassName(88, isFlipped88)} style={{ order: cardOrder(88) }}
              data-card={88}
              onClick={
                !isFlipped88
                  ? () => handleSafeCardClick("card88", handleFlip88)
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <span className="card-no">88</span>
                </div>
                <div className="card-face front">
                  <img
                    src={getCardFront(88)}
                    alt="Face carte 88"
                  />
                  {/* INFO-BULLE carte nécessités */}
                  <CardNeeds cardId={88} />
                  {isFlipped88 && (
                    <button
                      className="btn-hint-light"
 title="Voir un indice"
 aria-label="Voir un indice"
 onClick={(e) => {
                        e.stopPropagation();
                        openHintModal("card88");
                      }}
 ></button>
                  )}
                  {isFlipped88 && (
                    <>
                      <CardMarkers cardId={88} />




                    </>
                  )}
                </div>
              </div>
              {isFlipped88 && (
                <>
<CardZoomButton cardId={88} />
<button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 88]);
                  }}
                ></button>
</>
              )}
            </div>
          )}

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
