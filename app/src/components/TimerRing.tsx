import { CARDS } from '../assets/cards';

interface TimerRingProps {
  remaining: number;  // ms
  total: number;      // ms (full interval)
  isRunning: boolean;
  bellsRung: number;
  totalBells: number;
}

const RADIUS = 108;
const STROKE = 16;
const SIZE = (RADIUS + STROKE) * 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function TimerRing({ remaining, total, isRunning, bellsRung, totalBells }: TimerRingProps) {
  const progress = Math.max(0, Math.min(1, remaining / total));
  const dashOffset = CIRCUMFERENCE * (1 - progress);
  const secondsLeft = Math.ceil(remaining / 1000);
  const isUrgent = progress < 0.25;

  // Pick a card to feature for this pass — cycle through the deck
  const featured = CARDS[bellsRung % CARDS.length];

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Pass counter chip */}
      <div className="sushi-chip text-sm flex items-center gap-2" style={{ background: '#412009' }}>
        <span>Pass</span>
        <span className="text-xl" style={{ color: '#E5BE38' }}>
          {bellsRung + 1}
        </span>
        <span style={{ color: '#AE99A0' }}>/ {totalBells}</span>
      </div>

      {/* SVG Ring with featured card in center */}
      <div className="relative">
        {/* Plate shadow */}
        <div
          className="absolute rounded-full"
          style={{
            inset: STROKE,
            background: 'radial-gradient(circle, #fff 60%, #EDE1C6 100%)',
            boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.15), 0 10px 30px rgba(0,0,0,0.2)',
          }}
        />

        <svg
          width={SIZE}
          height={SIZE}
          style={{ transform: 'rotate(-90deg)', position: 'relative', zIndex: 1 }}
        >
          {/* Outer plate ring (decorative) */}
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS + STROKE / 2 - 1}
            fill="none"
            stroke="#412009"
            strokeWidth={2}
            opacity={0.4}
          />
          {/* Background track — chopstick-brown */}
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="#AE99A0"
            strokeWidth={STROKE}
            opacity={0.35}
          />
          {/* Progress arc */}
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke={isUrgent ? '#CC1529' : '#3CBBB1'}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            style={{ transition: isRunning ? 'stroke 0.3s' : 'none' }}
          />
          {/* Tick marks for each pass */}
          {Array.from({ length: totalBells }).map((_, i) => {
            const angle = (i / totalBells) * 2 * Math.PI;
            const r1 = RADIUS + STROKE / 2 + 4;
            const r2 = RADIUS + STROKE / 2 + 12;
            const cx = SIZE / 2;
            const cy = SIZE / 2;
            return (
              <line
                key={i}
                x1={cx + Math.cos(angle) * r1}
                y1={cy + Math.sin(angle) * r1}
                x2={cx + Math.cos(angle) * r2}
                y2={cy + Math.sin(angle) * r2}
                stroke={i < bellsRung ? '#CC1529' : '#412009'}
                strokeWidth={3}
                strokeLinecap="round"
                opacity={i < bellsRung ? 1 : 0.4}
              />
            );
          })}
        </svg>

        {/* Center content — the featured card */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ zIndex: 2 }}
        >
          <div
            key={bellsRung}
            className="card-pop relative"
            style={{ width: 110, height: 148 }}
          >
            <img
              src={featured.img}
              alt={featured.name}
              className="w-full h-full object-cover rounded-xl border-[3px] border-white"
              style={{ boxShadow: '0 8px 20px rgba(0,0,0,0.35)' }}
              draggable={false}
            />
            {/* Countdown badge over card */}
            <div
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center justify-center rounded-full font-bold tabular-nums"
              style={{
                width: 56,
                height: 56,
                background: isUrgent ? '#CC1529' : '#412009',
                color: '#fff',
                border: '3px solid #fff',
                boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                fontSize: secondsLeft >= 10 ? '1.5rem' : '1.85rem',
                transition: 'background-color 0.3s',
              }}
            >
              {secondsLeft}
            </div>
          </div>
        </div>
      </div>

      {/* Card name caption */}
      <div className="text-center mt-4">
        <span className="sushi-chip text-xs" style={{ background: featured.accent, color: '#412009' }}>
          {featured.name}
        </span>
      </div>

      {!isRunning && bellsRung === 0 && (
        <p className="text-xs font-semibold mt-1" style={{ color: '#920502' }}>
          ▶ Tap play to start the belt
        </p>
      )}
    </div>
  );
}
