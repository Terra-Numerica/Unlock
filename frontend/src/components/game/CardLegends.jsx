import { getLegends } from "../../game/cardsMeta";
import { useGame } from "../../game/GameContext";

const percent = (fraction) => `${fraction * 100}%`;

/**
 * Captions of a card, in the language of the player. To be rendered in a positioned box which is exactly
 * the size of the picture: positions and character size then follow the picture at any display size.
 */
function CardLegends({ cardId }) {
  const { lang } = useGame();
  const legends = getLegends(cardId, lang);
  if (legends.length === 0) return null;

  return (
    <div className="card-legends">
      {legends.map((legend, index) => (
        <p
          key={index}
          className={legend.monospace ? "card-legend card-legend--mono" : "card-legend"}
          style={{
            left: percent(legend.x),
            top: percent(legend.y),
            width: percent(legend.width),
            fontSize: `${legend.size * 100}cqw`,
            color: legend.color,
            fontWeight: legend.bold ? 700 : 400,
            textAlign: legend.align,
          }}
        >
          {legend.text}
        </p>
      ))}
    </div>
  );
}

export default CardLegends;
