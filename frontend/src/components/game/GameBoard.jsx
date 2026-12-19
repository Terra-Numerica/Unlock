import GameCard from "./GameCard";
import MalusCard from "./MalusCard";
import MinimizedBar from "./MinimizedBar";
import ImageZoomOverlay from "./ImageZoomOverlay";
import Card1Start from "./cards/Card1Start";
import Card26Enigma from "./cards/Card26Enigma";
import Card97Choices from "./cards/Card97Choices";
import Card96Choices from "./cards/Card96Choices";
import Card50FlipChain from "./cards/Card50FlipChain";
import Card56Enigma from "./cards/Card56Enigma";
import Card58DragDrop from "./cards/Card58DragDrop";
import Card13Enigma from "./cards/Card13Enigma";
import Card55Info from "./cards/Card55Info";
import { cardClassName } from "../../game/cardKinds";

function GameBoard({
  showCard1,
  setShowCard1,
  isFlipped1,
  setIsFlipped1,
  showCard2,
  setShowCard2,
  isFlipped2,
  setIsFlipped2,
  showCard3,
  setShowCard3,
  isFlipped3,
  setIsFlipped3,
  showCard4,
  setShowCard4,
  isFlipped4,
  setIsFlipped4,
  showCard5,
  setShowCard5,
  isFlipped5,
  setIsFlipped5,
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
  setShowCard9,
  isFlipped9,
  setIsFlipped9,
  showCard11,
  setShowCard11,
  isFlipped11,
  setIsFlipped11,
  showCard13,
  setShowCard13,
  isFlipped13,
  setIsFlipped13,
  showCard14,
  setShowCard14,
  isFlipped14,
  setIsFlipped14,
  showCard16,
  setShowCard16,
  isFlipped16,
  setIsFlipped16,
  showCard17,
  setShowCard17,
  isFlipped17,
  setIsFlipped17,
  showCard18,
  setShowCard18,
  isFlipped18,
  setIsFlipped18,
  showCard21,
  setShowCard21,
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
  setShowCard31,
  isFlipped31,
  setIsFlipped31,
  showCard37,
  setShowCard37,
  isFlipped37,
  setIsFlipped37,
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
  setShowCard45,
  isFlipped45,
  setIsFlipped45,
  showCard49,
  setShowCard49,
  isFlipped49,
  setIsFlipped49,
  showCard50,
  setShowCard50,
  isFlipped50,
  setIsFlipped50,
  showCard55,
  setShowCard55,
  isFlipped55,
  setIsFlipped55,
  showCard56,
  setShowCard56,
  isFlipped56,
  setIsFlipped56,
  showCard58,
  setShowCard58,
  isFlipped58,
  setIsFlipped58,
  showCard59,
  setShowCard59,
  isFlipped59,
  setIsFlipped59,
  showCard61,
  setShowCard61,
  isFlipped61,
  setIsFlipped61,
  showCard62,
  setShowCard62,
  isFlipped62,
  setIsFlipped62,
  showCard63,
  setShowCard63,
  isFlipped63,
  setIsFlipped63,
  showCard64,
  setShowCard64,
  isFlipped64,
  setIsFlipped64,
  showCard67,
  setShowCard67,
  isFlipped67,
  setIsFlipped67,
  showCard71,
  setShowCard71,
  isFlipped71,
  setIsFlipped71,
  showCard74,
  setShowCard74,
  isFlipped74,
  setIsFlipped74,
  showCard75,
  setShowCard75,
  isFlipped75,
  setIsFlipped75,
  showCard76,
  setShowCard76,
  isFlipped76,
  setIsFlipped76,
  showCard77,
  setShowCard77,
  isFlipped77,
  setIsFlipped77,
  showCard78,
  setShowCard78,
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
  setIsFlipped88,
  showCard90,
  setShowCard90,
  isFlipped90,
  setIsFlipped90,
  showCard91,
  setShowCard91,
  isFlipped91,
  setIsFlipped91,
  showCard93,
  setShowCard93,
  isFlipped93,
  setIsFlipped93,
  showCard94,
  setShowCard94,
  isFlipped94,
  setIsFlipped94,
  showCard95,
  setShowCard95,
  isFlipped95,
  setIsFlipped95,
  showCard96,
  setShowCard96,
  isFlipped96,
  setIsFlipped96,
  showCard97,
  setShowCard97,
  isFlipped97,
  setIsFlipped97,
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
  lock31,
  lock50,
  lock88,
  hasCard23,
  hasCard78,
  hasCard67,
  hasCard62,
  hasCard74,
  hasCard14,
  hasCard75,
  hasCard4,
  hasCard17,
  hasCard18,
  hasCard71,
  hasCard59,
  setShowPhone,
  setShowMorseHelp,
  showRotorZoom,
  setShowRotorZoom,
  showRotor21Zoom,
  setShowRotor21Zoom,
  showRotor11Zoom,
  setShowRotor11Zoom,
  getCardImage,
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
              className={cardClassName(37, isFlipped37)}
              data-card={37}
              onClick={
                !isFlipped37
                  ? () => handleSafeCardClick("card37", handleFlip37)
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card37-back.png")}
                    alt="Dos carte 37"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card37-front.png")}
                    alt="Face carte 37"
                  />
                  {/* Hotspots pour votre partie */}
                  {isFlipped37 && (
                    <>
                      <div
                        className="hotspot hotspot-16"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-16", () =>
                            setShowCard16(true),
                          );
                        }}
                      />
                      <div
                        className="hotspot hotspot-45"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-45", () =>
                            setShowCard45(true),
                          );
                        }}
                      />
                      <div
                        className="hotspot hotspot-76"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-76", () =>
                            setShowCard76(true),
                          );
                        }}
                      />
                    </>
                  )}
                </div>
              </div>
              {isFlipped37 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 37]); // ← ID de la carte
                  }}
                ></button>
              )}
            </div>
          )}

          {/* ===== CARTE 39 ===== */}
{showCard39 && !minimizedCards.includes(39) && (
  <div
    className={cardClassName(39, isFlipped39)}
              data-card={39}
    onClick={!isFlipped39 ? () => handleSafeCardClick('card39', () => setIsFlipped39(true)) : undefined}
  >
    <div className="card-inner">
      <div className="card-face back">
        <img src={getCardImage("card39-back.png")} alt="Dos 39" />

      </div>
      <div className="card-face front">
        <img src={getCardImage("card39-front.png")} alt="Face 39" />

      </div>
    </div>
    {isFlipped39 && (
      <button
        className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
        onClick={(e) => {
          e.stopPropagation();
          setMinimizedCards((prev) => [...prev, 39]);
        }}
      ></button>
    )}
  </div>
)}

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
              className={cardClassName(16, isFlipped16)}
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
                  <img src={getCardImage("card16-back.png")} alt="Dos 16" />
                </div>
                <div className="card-face front">
                  <img src={getCardImage("card16-front.png")} alt="Face 16" />

                  {/*  HOTSPOTS */}
                  {isFlipped16 && (
                    <>
                      <div
                        className="hotspot hotspot-58"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-58", () =>
                            setShowCard58(true),
                          );
                        }}
                      />
                      <div
                        className="hotspot hotspot-13"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-13", () =>
                            setShowCard13(true),
                          );
                        }}
                      />
                      <div
                        className="hotspot hotspot-56"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-56", () =>
                            setShowCard56(true),
                          );
                        }}
                      />
                      <div
                        className="hotspot hotspot-78"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-78", () =>
                            setShowCard78(true),
                          );
                        }}
                      />
                    </>
                  )}
                </div>
              </div>
              {isFlipped16 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 16]);
                  }}
                ></button>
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
              className={cardClassName(76, isFlipped76)}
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
                  <img
                    src={getCardImage("card76-back.png")}
                    alt="Dos carte 76"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card76-front.png")}
                    alt="Face carte 76"
                  />
                  {isFlipped76 && (
                    <>
                      {/* 74 */}
                      <div
                        className="hotspot hotspot-76-74"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-74", () =>
                            setShowCard74(true),
                          );
                        }}
                      />

                      {/* 31 */}
                      <div
                        className="hotspot hotspot-76-31"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-31", () =>
                            setShowCard31(true),
                          );
                        }}
                      />

                      {/* 21 */}
                      <div
                        className="hotspot hotspot-76-21"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-21", () =>
                            setShowCard21(true),
                          );
                        }}
                      />

                      {/* 14 */}
                      <div
                        className="hotspot hotspot-76-14"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-14", () =>
                            setShowCard14(true),
                          );
                        }}
                      />

                      {/* 75 */}
                      <div
                        className="hotspot hotspot-76-75"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-75", () =>
                            setShowCard75(true),
                          );
                        }}
                      />
                    </>
                  )}
                </div>
              </div>
              {isFlipped76 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 76]); // ← ID de la carte
                  }}
                ></button>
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

                    {/* CARTE 6 */}
          {showCard6 && !minimizedCards.includes(6) && (
            <div
              className={cardClassName(6, isFlipped6)}
              data-card={6}
              onClick={
                !isFlipped6
                  ? () =>
                      handleSafeCardClick("card6", () => setIsFlipped6(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img src={getCardImage("card6-back.png")} alt="Dos carte 6" />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card6-front.png")}
                    alt="Face carte 6"
                  />
                </div>
              </div>
              {isFlipped6 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 6]);
                  }}
                ></button>
              )}
            </div>
          )}

          {/* CARTE 7 */}
          {showCard7 && !minimizedCards.includes(7) && (
            <div
              className={cardClassName(7, isFlipped7)}
              data-card={7}
              onClick={
                !isFlipped7
                  ? () =>
                      handleSafeCardClick("card7", () => setIsFlipped7(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img src={getCardImage("card7-back.png")} alt="Dos carte 7" />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card7-front.png")}
                    alt="Face carte 7"
                  />
                </div>
              </div>
              {isFlipped7 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 7]);
                  }}
                ></button>
              )}
            </div>
          )}

          {/* CARTE 8 */}
          {showCard8 && !minimizedCards.includes(8) && (
            <div
              className={cardClassName(8, isFlipped8)}
              data-card={8}
              onClick={
                !isFlipped8
                  ? () =>
                      handleSafeCardClick("card8", () => setIsFlipped8(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img src={getCardImage("card8-back.png")} alt="Dos carte 8" />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card8-front.png")}
                    alt="Face carte 8"
                  />
                </div>
              </div>
              {isFlipped8 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 8]);
                  }}
                ></button>
              )}
            </div>
          )}

          {/* CARTE 90 */}
          {showCard90 && !minimizedCards.includes(90) && (
            <div
              className={cardClassName(90, isFlipped90)}
              data-card={90}
              onClick={
                !isFlipped90
                  ? () =>
                      handleSafeCardClick("card90", () => setIsFlipped90(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card90-back.png")}
                    alt="Dos carte 90"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card90-front.png")}
                    alt="Face carte 90"
                  />
                </div>
              </div>
              {isFlipped90 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 90]);
                  }}
                ></button>
              )}
            </div>
          )}

          {/* CARTE 11 -  */}

          {showCard11 && !minimizedCards.includes(11) && (
            <div
              className={cardClassName(11, isFlipped11)}
              data-card={11}
              onClick={
                !isFlipped11
                  ? () => handleSafeCardClick("card11", handleFlip11)
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card11-back.png")}
                    alt="Dos carte 11"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card11-front.png")}
                    alt="Face carte 11"
                  />


                  {isFlipped11 && (
                    <>
                      {/* HOTSPOT POUR LE 67 */}
                      <div
                        className="hotspot hotspot-67"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-67", () =>
                            setShowCard67(true),
                          );
                        }}
                      />

                      {/* HOTSPOT POUR LE POST-IT (ROTOR 2) */}
                      <div
                        className="hotspot hotspot-rotor11"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowRotor11Zoom(true);
                        }}
                      />
                    </>
                  )}
                </div>
              </div>
              {isFlipped11 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 11]);
                  }}
                ></button>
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

          {showRotorZoom && (
            <ImageZoomOverlay
              imageSrc={getCardImage("card-rotor3.png")}
              alt="Rotor en grand"
              onClose={() => setShowRotorZoom(false)}
            />
          )}

          {/* ===== CARTE 45 ===== */}
          {showCard45 && !minimizedCards.includes(45) && (
            <div
              className={cardClassName(45, isFlipped45)}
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
                  <img src={getCardImage("card45-back.png")} alt="Dos 45" />
                </div>
                <div className="card-face front">
                  <img src={getCardImage("card45-front.png")} alt="Face 45" />

                  {isFlipped45 && (
                    <>
                      {/* Hotspot pour carte 18 (nombre en haut à gauche) */}
                      <div
                        className="hotspot hotspot-45-18"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-18", () =>
                            setShowCard18(true),
                          );
                        }}
                      />

                      {/* Hotspot pour carte 9 (médaillon) */}
                      <div
                        className="hotspot hotspot-45-9"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-9", () =>
                            setShowCard9(true),
                          );
                        }}
                      />

                      {/* Hotspot pour carte 17 (baleine) */}
                      <div
                        className="hotspot hotspot-45-17"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-17", () =>
                            setShowCard17(true),
                          );
                        }}
                      />

                      {/* Hotspot pour carte 91 (lampe - déjà existant) */}
                      <div
                        className="hotspot hotspot-91"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-91", () =>
                            setShowCard91(true),
                          );
                        }}
                      />

                      {/* Hotspot pour carte 71 (déjà existant) */}
                      <div
                        className="hotspot hotspot-71"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSafeCardClick("reveal-71", () =>
                            setShowCard71(true),
                          );
                        }}
                      />

                      {/* Hotspot pour rotor 3 (déjà existant) */}
                      <div
                        className="hotspot hotspot-rotor3"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowRotorZoom(true);
                        }}
                      />
                    </>
                  )}
                </div>
              </div>
              {isFlipped45 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 45]);
                  }}
                ></button>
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
          {showCard59 && !minimizedCards.includes(59) && (
            <div className="card card-static">
              <div className="card-inner card-inner-static">
                <img
                  src={getCardImage("card59-front.png")}
                  alt="Carte 59"
                  className="card-static-img"
                />

                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 59]);
                  }}
                ></button>
              </div>
            </div>
          )}

          {/* ===== 71 ===== */}
          <GameCard
            id={71}
            visible={showCard71}
            flipped={isFlipped71}
            minimized={minimizedCards.includes(71)}
            onSafeFlip={() => handleSafeCardClick("card71", () => setIsFlipped71(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 71])}
          />
          {showCard61 && !minimizedCards.includes(61) && (
            <div
              className={cardClassName(61, isFlipped61)}
              data-card={61}
              onClick={
                !isFlipped61
                  ? () =>
                      handleSafeCardClick("card61", () => setIsFlipped61(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card61-back.png")}
                    alt="Dos carte 61"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card61-front.png")}
                    alt="Face carte 61"
                  />
                </div>
              </div>
              {isFlipped61 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 61]);
                  }}
                ></button>
              )}
            </div>
          )}
          {showCard62 && !minimizedCards.includes(62) && (
            <div
              className={cardClassName(62, isFlipped62)}
              data-card={62}
              onClick={
                !isFlipped62
                  ? () => handleSafeCardClick("card62", handleFlip62)
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card62-back.png")}
                    alt="Dos carte 62"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card62-front.png")}
                    alt="Face carte 62"
                  />
                </div>
              </div>
              {isFlipped62 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 62]);
                  }}
                ></button>
              )}
            </div>
          )}

          {showCard63 && !minimizedCards.includes(63) && (
            <div
              className={cardClassName(63, isFlipped63)}
              data-card={63}
              onClick={
                !isFlipped63
                  ? () =>
                      handleSafeCardClick("card63", () => setIsFlipped63(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card63-back.png")}
                    alt="Dos carte 63"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card63-front.png")}
                    alt="Face carte 63"
                  />
                </div>
              </div>
              {isFlipped63 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 63]);
                  }}
                ></button>
              )}
            </div>
          )}
          {showCard64 && !minimizedCards.includes(64) && (
            <div
              className={cardClassName(64, isFlipped64)}
              data-card={64}
              onClick={
                !isFlipped64
                  ? () =>
                      handleSafeCardClick("card64", () => setIsFlipped64(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card64-back.png")}
                    alt="Dos carte 64"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card64-front.png")}
                    alt="Face carte 64"
                  />
                </div>
              </div>
              {isFlipped64 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 64]);
                  }}
                ></button>
              )}
            </div>
          )}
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
              className={cardClassName(31, isFlipped31)}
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
                  <img
                    src={getCardImage("card31-back.png")}
                    alt="Dos carte 31"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card31-front.png")}
                    alt="Face carte 31"
                  />
                  <div className="hotspot hotspot-info">
                    <span className="tooltip">
                      Vous avez besoin de la 67 pour résoudre cette énigme
                    </span>
                  </div>
                  {isFlipped31 && (
                    <button
                      className="btn-hint-light"
                      onClick={(e) => {
                        e.stopPropagation();
                        openHintModal("card31");
                      }}
                    >
                      💡
                    </button>
                  )}
                  {/* HOTSPOTS 2 / 3 / 4 / 5 */}
                  {isFlipped31 && (
                    <>
                      <div
                        className={`hotspot hotspot-31-2 ${lock31.locked ? "locked" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (lock31.locked) return;
                          triggerMalusCard("2", setShowCard2, setIsFlipped2);
                        }}
                      >
                        {lock31.locked && (
                          <span className="tooltip">{lock31.message}</span>
                        )}
                      </div>
                      <div
                        className={`hotspot hotspot-31-3 ${lock31.locked ? "locked" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (lock31.locked) return;
                          triggerMalusCard("3", setShowCard3, setIsFlipped3);
                        }}
                      >
                        {lock31.locked && (
                          <span className="tooltip">{lock31.message}</span>
                        )}
                      </div>
                      <div
                        className={`hotspot hotspot-31-4 ${lock31.locked ? "locked" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (lock31.locked) return;
                          handleSafeCardClick("reveal-4", () =>
                            setShowCard4(true),
                          );
                        }}
                      >
                        {lock31.locked && (
                          <span className="tooltip">{lock31.message}</span>
                        )}
                      </div>
                      <div
                        className={`hotspot hotspot-31-5 ${lock31.locked ? "locked" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (lock31.locked) return;
                          triggerMalusCard("5", setShowCard5, setIsFlipped5);
                        }}
                      >
                        {lock31.locked && (
                          <span className="tooltip">{lock31.message}</span>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
              {isFlipped31 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 31]);
                  }}
                ></button>
              )}
            </div>
          )}

          {showCard21 && !minimizedCards.includes(21) && (
            <div
              className={cardClassName(21, isFlipped21)}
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
                  <img
                    src={getCardImage("card21-back.png")}
                    alt="Dos carte 21"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card21-front.png")}
                    alt="Face carte 21"
                  />

                  {/* HOTSPOT POUR LE POST-IT (ROTOR 1) */}
                  {isFlipped21 && (
                    <div
                      className="hotspot hotspot-rotor21"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowRotor21Zoom(true);
                      }}
                    />
                  )}
                </div>
              </div>
              {isFlipped21 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 21]);
                  }}
                ></button>
              )}
            </div>
          )}

          {showRotorZoom && (
            <ImageZoomOverlay
              imageSrc={getCardImage("card-rotor3.png")}
              alt="Rotor en grand"
              onClose={() => setShowRotorZoom(false)}
            />
          )}
          {showRotor21Zoom && (
            <ImageZoomOverlay
              imageSrc={getCardImage("RotorCarte21.png")}
              alt="Rotor carte 21 en grand"
              onClose={() => setShowRotor21Zoom(false)}
            />
          )}
          {showRotor11Zoom && (
            <ImageZoomOverlay
              imageSrc={getCardImage("RotorCarte11.png")}
              alt="Rotor carte 11 en grand"
              onClose={() => setShowRotor11Zoom(false)}
            />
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

          {showCard2 && !minimizedCards.includes(2) && (
            <div
              className={cardClassName(2, isFlipped2)}
              data-card={2}
              onClick={
                !isFlipped2
                  ? () =>
                      handleSafeCardClick("card2", () => setIsFlipped2(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img src={getCardImage("card2-back.png")} alt="Dos carte 2" />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card2-front.png")}
                    alt="Face carte 2"
                  />
                </div>
              </div>
              {isFlipped2 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 2]);
                  }}
                ></button>
              )}
            </div>
          )}

          {showCard3 && !minimizedCards.includes(3) && (
            <div
              className={cardClassName(3, isFlipped3)}
              data-card={3}
              onClick={
                !isFlipped3
                  ? () =>
                      handleSafeCardClick("card3", () => setIsFlipped3(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img src={getCardImage("card3-back.png")} alt="Dos carte 3" />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card3-front.png")}
                    alt="Face carte 3"
                  />
                </div>
              </div>
              {isFlipped3 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 3]);
                  }}
                ></button>
              )}
            </div>
          )}

          {showCard4 && !minimizedCards.includes(4) && (
            <div
              className={cardClassName(4, isFlipped4)}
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
                  <img src={getCardImage("card4-back.png")} alt="Dos carte 4" />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card4-front.png")}
                    alt="Face carte 4"
                  />

                  {/* HOTSPOT POUR LE 50 */}
                  {isFlipped4 && (
                    <div
                      className="hotspot hotspot-4-50"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSafeCardClick("reveal-50", () =>
                          setShowCard50(true),
                        );
                      }}
                    />
                  )}
                </div>
              </div>
              {isFlipped4 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 4]);
                  }}
                ></button>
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
              className={cardClassName(88, isFlipped88)}
              data-card={88}
              onClick={
                !isFlipped88
                  ? () => handleSafeCardClick("card88", handleFlip88)
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card88-back.png")}
                    alt="Dos carte 88"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card88-front.png")}
                    alt="Face carte 88"
                  />
                  {/* INFO-BULLE carte nécessités */}
                  <div className="hotspot hotspot-need-88">
                    <span className="tooltip">
                      Vous avez besoin de ces cartes pour résoudre l'énigme
                    </span>
                  </div>
                  {isFlipped88 && (
                    <button
                      className="btn-hint-light"
                      onClick={(e) => {
                        e.stopPropagation();
                        openHintModal("card88");
                      }}
                    >
                      💡
                    </button>
                  )}
                  {isFlipped88 && (
                    <>
                      {/* HOTSPOT POUR LE 55 */}
                      {/*
                <div
                  className={`hotspot hotspot-88-55 ${lock88.locked ? "locked" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (lock88.locked) return;
                    handleSafeCardClick('reveal-55', () => setShowCard55(true));
                  }}
                >
                  {lock88.locked && (
                    <span className="tooltip">
                      {lock88.message}
                    </span>
                  )}
                </div> 
                */}

                      {/* HOTSPOT POUR LE 96 */}
                      <div
                        className={`hotspot hotspot-88-96 ${lock88.locked ? "locked" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (lock88.locked) return;
                          handleSafeCardClick("reveal-96", () =>
                            setShowCard96(true),
                          );
                        }}
                      >
                        {lock88.locked && (
                          <span className="tooltip">{lock88.message}</span>
                        )}
                      </div>

                      {/* HOTSPOT POUR LE 93 */}
                      <div
                        className={`hotspot hotspot-88-93 ${lock88.locked ? "locked" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (lock88.locked) return;
                          triggerMalusCard("93", setShowCard93, setIsFlipped93);
                        }}
                      >
                        {lock88.locked && (
                          <span className="tooltip">{lock88.message}</span>
                        )}
                      </div>
                      {/* HOTSPOT POUR LE 94 */}
                      <div
                        className={`hotspot hotspot-88-94 ${lock88.locked ? "locked" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (lock88.locked) return;
                          triggerMalusCard("94", setShowCard94, setIsFlipped94);
                        }}
                      >
                        {lock88.locked && (
                          <span className="tooltip">{lock88.message}</span>
                        )}
                      </div>
                      {/* HOTSPOT POUR LE 95 */}
                      <div
                        className={`hotspot hotspot-88-95 ${lock88.locked ? "locked" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (lock88.locked) return;
                          triggerMalusCard("95", setShowCard95, setIsFlipped95);
                        }}
                      >
                        {lock88.locked && (
                          <span className="tooltip">{lock88.message}</span>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
              {isFlipped88 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 88]);
                  }}
                ></button>
              )}
            </div>
          )}

          {/* CARTE 85 */}
          {showCard85 && !minimizedCards.includes(85) && (
            <div
              className={cardClassName(85, isFlipped85)}
              data-card={85}
              onClick={
                !isFlipped85
                  ? () =>
                      handleSafeCardClick("card85", () => setIsFlipped85(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card85-back.png")}
                    alt="Dos carte 85"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card85-front.png")}
                    alt="Face carte 85"
                  />
                </div>
              </div>
              {isFlipped85 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 85]);
                    triggerMalusCard("85", setShowCard85, setIsFlipped85);
                  }}
                ></button>
              )}
            </div>
          )}

          {/* CARTE 84 */}
          {showCard84 && !minimizedCards.includes(84) && (
            <div
              className={cardClassName(84, isFlipped84)}
              data-card={84}
              onClick={
                !isFlipped84
                  ? () =>
                      handleSafeCardClick("card84", () => setIsFlipped84(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card84-back.png")}
                    alt="Dos carte 84"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card84-front.png")}
                    alt="Face carte 84"
                  />
                </div>
              </div>
              {isFlipped84 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 84]);
                    triggerMalusCard("84", setShowCard84, setIsFlipped84);
                  }}
                ></button>
              )}
            </div>
          )}

          {/* CARTE 44 */}
          {showCard44 && !minimizedCards.includes(44) && (
            <div
              className={cardClassName(44, isFlipped44)}
              data-card={44}
              onClick={
                !isFlipped44
                  ? () =>
                      handleSafeCardClick("card44", () => setIsFlipped44(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card44-back.png")}
                    alt="Dos carte 44"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card44-front.png")}
                    alt="Face carte 44"
                  />
                </div>
              </div>
              {isFlipped44 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 44]);
                  }}
                ></button>
              )}
            </div>
          )}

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

                    {/* CARTE 93 */}
          {showCard93 && !minimizedCards.includes(93) && (
            <div
              className={cardClassName(93, isFlipped93)}
              data-card={93}
              onClick={
                !isFlipped93
                  ? () =>
                      handleSafeCardClick("card93", () => setIsFlipped93(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card93-back.png")}
                    alt="Dos carte 93"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card93-front.png")}
                    alt="Face carte 93"
                  />
                </div>
              </div>
              {isFlipped93 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 93]);
                  }}
                ></button>
              )}
            </div>
          )}

          {/* ===== CARTE 22 ===== */}
          <GameCard
            id={22}
            visible={showCard22}
            flipped={isFlipped22}
            minimized={minimizedCards.includes(22)}
            onSafeFlip={() => handleSafeCardClick("card22", () => setIsFlipped22(true))}
            onMinimize={() => setMinimizedCards((prev) => [...prev, 22])}
          />


          {/* CARTE 94 */}
          {showCard94 && !minimizedCards.includes(94) && (
            <div
              className={cardClassName(94, isFlipped94)}
              data-card={94}
              onClick={
                !isFlipped94
                  ? () =>
                      handleSafeCardClick("card94", () => setIsFlipped94(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card94-back.png")}
                    alt="Dos carte 94"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card94-front.png")}
                    alt="Face carte 94"
                  />
                </div>
              </div>
              {isFlipped94 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 94]);
                  }}
                ></button>
              )}
            </div>
          )}

          {/* CARTE 95 */}
          {showCard95 && !minimizedCards.includes(95) && (
            <div
              className={cardClassName(95, isFlipped95)}
              data-card={95}
              onClick={
                !isFlipped95
                  ? () =>
                      handleSafeCardClick("card95", () => setIsFlipped95(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img
                    src={getCardImage("card95-back.png")}
                    alt="Dos carte 95"
                  />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card95-front.png")}
                    alt="Face carte 95"
                  />
                </div>
              </div>
              {isFlipped95 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 95]);
                  }}
                ></button>
              )}
            </div>
          )}

          {showCard5 && !minimizedCards.includes(5) && (
            <div
              className={cardClassName(5, isFlipped5)}
              data-card={5}
              onClick={
                !isFlipped5
                  ? () =>
                      handleSafeCardClick("card5", () => setIsFlipped5(true))
                  : undefined
              }
            >
              <div className="card-inner">
                <div className="card-face back">
                  <img src={getCardImage("card5-back.png")} alt="Dos carte 5" />
                </div>
                <div className="card-face front">
                  <img
                    src={getCardImage("card5-front.png")}
                    alt="Face carte 5"
                  />
                </div>
              </div>
              {isFlipped5 && (
                <button
                  className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimizedCards((prev) => [...prev, 5]);
                  }}
                ></button>
              )}
            </div>
          )}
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
