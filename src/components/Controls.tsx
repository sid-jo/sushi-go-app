interface ControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export function Controls({ isRunning, onStart, onPause, onReset }: ControlsProps) {
  return (
    <div className="flex items-center gap-3 justify-center">
      {/* Play / Pause */}
      <button
        onClick={isRunning ? onPause : onStart}
        className={`flex items-center justify-center w-16 h-16 rounded-full text-white text-2xl shadow-lg transition-all duration-150 active:scale-90 ${
          isRunning
            ? 'bg-[#412009] hover:bg-[#6b4226]'
            : 'bg-[#CC1529] hover:bg-[#920502]'
        }`}
        aria-label={isRunning ? 'Pause' : 'Play'}
      >
        {isRunning ? '⏸' : '▶'}
      </button>

      {/* Reset */}
      <button
        onClick={onReset}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-[#EDE1C6] text-[#412009] text-xl shadow hover:bg-[#AE99A0]/50 active:scale-90 transition-all duration-150"
        aria-label="Reset"
      >
        ⏹
      </button>
    </div>
  );
}
