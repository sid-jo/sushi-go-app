import { FOODS } from '../assets/food';

interface ConveyorBeltProps {
  speed?: number;
  reverse?: boolean;
  itemSize?: number;
  className?: string;
}

// Endless revolving sushi belt: each food rides on its plate/board/tray directly on the belt.
export function ConveyorBelt({
  speed = 35,
  reverse = false,
  itemSize = 72,
  className = '',
}: ConveyorBeltProps) {
  const loop = [...FOODS, ...FOODS, ...FOODS];
  const plateSize = Math.round(itemSize * 1.15);

  return (
    <div
      className={`conveyor-belt ${className}`}
      style={{ ['--belt-speed' as string]: `${speed}s` }}
    >
      <div className="conveyor-rail" />
      <div
        className="conveyor-track"
        style={{ animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {loop.map((f, i) => (
          <div
            key={i}
            className="conveyor-plate"
            style={{
              width: plateSize,
              height: plateSize,
              transform: `translateY(${i % 2 === 0 ? -2 : 2}px)`,
            }}
          >
            <img
              src={f.belt}
              alt={f.name}
              draggable={false}
              style={{ width: itemSize, height: itemSize, objectFit: 'contain', filter: 'drop-shadow(0 5px 4px rgba(0,0,0,0.55))' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
