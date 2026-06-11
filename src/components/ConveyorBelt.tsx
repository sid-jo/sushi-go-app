import { FOODS } from '../assets/food';

interface ConveyorBeltProps {
  speed?: number;
  reverse?: boolean;
  itemSize?: number;
  className?: string;
}

// Endless revolving sushi belt with extracted food items (no card backgrounds).
// Each food rides on a little colored "plate" so it reads as a kaiten-zushi belt.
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
              background: `radial-gradient(circle at 50% 45%, #fff 0 55%, ${f.accent} 55% 100%)`,
              transform: `translateY(${i % 2 === 0 ? -2 : 2}px)`,
            }}
          >
            <img
              src={f.img}
              alt={f.name}
              draggable={false}
              style={{ width: itemSize, height: itemSize, objectFit: 'contain' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
