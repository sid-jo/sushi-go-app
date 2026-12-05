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

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Pass counter chip */}
      <div className="sushi-chip text-sm flex items-center gap-2" style={{ background: '#412009' }}>
        <span>Pass</span>
        <span className="text-xl" style={{ color: '#E5BE38' }}>
          {Math.min(bellsRung + 1, totalBells)}
        </span>
        <span style={{ color: '#AE99A0' }}>/ {totalBells}</span>
      </div>

      {/* SVG Ring with countdown number in center */}
      <div className="relative">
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
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS + STROKE / 2 - 1}
            fill="none"
            stroke="#412009"
            strokeWidth={2}
            opacity={0.4}
          />
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="#AE99A0"
            strokeWidth={STROKE}
            opacity={0.35}
          />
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

        {/* Center content — big countdown number */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ zIndex: 2 }}
        >
          <div
            className="font-bold tabular-nums leading-none"
            style={{
              fontSize: '5.5rem',
              color: isUrgent ? '#CC1529' : '#412009',
              textShadow: '0 3px 0 rgba(0,0,0,0.1)',
              transition: 'color 0.3s',
            }}
          >
            {secondsLeft}
          </div>
          <div
            className="text-xs font-bold uppercase tracking-widest mt-1"
            style={{ color: '#920502', opacity: 0.7 }}
          >
            seconds
          </div>
        </div>
      </div>

      {!isRunning && bellsRung === 0 && (
        <p className="text-xs font-semibold mt-1" style={{ color: '#920502' }}>
          ▶ Tap play to start the belt
        </p>
      )}
    </div>
  );
}
