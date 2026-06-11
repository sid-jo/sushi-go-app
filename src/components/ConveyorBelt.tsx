import { CARDS } from '../assets/cards';

interface ConveyorBeltProps {
  speed?: number;     // seconds for one full loop
  reverse?: boolean;
  cardSize?: number;  // px
  className?: string;
  tilt?: number;      // deg tilt of each card
}

// Endless revolving sushi belt. Cards are tripled so the marquee loops seamlessly.
export function ConveyorBelt({
  speed = 35,
  reverse = false,
  cardSize = 88,
  className = '',
  tilt = -4,
}: ConveyorBeltProps) {
  const loop = [...CARDS, ...CARDS, ...CARDS];

  return (
    <div
      className={`conveyor-belt ${className}`}
      style={{ ['--belt-speed' as string]: `${speed}s` }}
    >
      {/* The wooden belt rails */}
      <div className="conveyor-rail" />
      <div
        className="conveyor-track"
        style={{ animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {loop.map((c, i) => (
          <div
            key={i}
            className="conveyor-card"
            style={{
              width: cardSize,
              height: cardSize * 1.35,
              transform: `rotate(${(i % 2 === 0 ? tilt : -tilt) * 0.6}deg)`,
            }}
          >
            <img src={c.img} alt={c.name} draggable={false} />
          </div>
        ))}
      </div>
    </div>
  );
}
