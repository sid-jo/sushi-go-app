interface TimerRingProps {
  remaining: number;  // ms
  total: number;      // ms (full interval)
  isRunning: boolean;
  bellsRung: number;
  totalBells: number;
}

const RADIUS = 108;
const STROKE = 14;
const SIZE = (RADIUS + STROKE) * 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function TimerRing({ remaining, total, isRunning, bellsRung, totalBells }: TimerRingProps) {
  const progress = Math.max(0, Math.min(1, remaining / total));
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  const secondsLeft = Math.ceil(remaining / 1000);

  // Color shifts to red in the last 25% of time
  const isUrgent = progress < 0.25;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Pass counter badge */}
      <div className="flex items-center gap-2 bg-white/70 rounded-full px-4 py-1.5 shadow">
        <span className="text-sm font-semibold text-[#412009] uppercase tracking-widest">Pass</span>
        <span className="text-xl font-bold text-[#CC1529]">
          {bellsRung + 1}
        </span>
        <span className="text-[#AE99A0] font-medium">/ {totalBells}</span>
      </div>

      {/* SVG Ring */}
      <div className="relative">
        <svg
          width={SIZE}
          height={SIZE}
          style={{ transform: 'rotate(-90deg)' }}
        >
          {/* Background track */}
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="#AE99A0"
            strokeWidth={STROKE}
            opacity={0.3}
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
        </svg>

        {/* Center content */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ transform: 'rotate(0deg)' }}
        >
          {isRunning || remaining < 1000 * (total / 1000) ? (
            <>
              <span
                className="font-bold leading-none tabular-nums"
                style={{
                  fontSize: secondsLeft >= 10 ? '3.5rem' : '4.5rem',
                  color: isUrgent ? '#CC1529' : '#412009',
                  transition: 'color 0.3s',
                }}
              >
                {secondsLeft}
              </span>
              <span className="text-[#AE99A0] text-sm font-medium -mt-1">sec</span>
            </>
          ) : (
            <>
              <span className="text-5xl">🍣</span>
              <span className="text-[#412009] text-sm font-semibold mt-1">tap play</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
