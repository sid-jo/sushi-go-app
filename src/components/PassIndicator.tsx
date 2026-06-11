import { useState, useEffect, useRef } from 'react';

interface PassIndicatorProps {
  triggerCount: number;
}

// Swipes a big "PASS!" pill across the screen every time the bell rings.
// No card art — that would mislead players about which card to actually pass.
export function PassIndicator({ triggerCount }: PassIndicatorProps) {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);
  const prevCount = useRef(0);

  useEffect(() => {
    if (triggerCount > 0 && triggerCount !== prevCount.current) {
      prevCount.current = triggerCount;
      setVisible(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setVisible(false), 900);
    }
  }, [triggerCount]);

  useEffect(() => () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none overflow-hidden">
      <div
        key={triggerCount}
        className="pass-fly sushi-chip flex items-center gap-3"
        style={{
          fontSize: '2.75rem',
          padding: '18px 44px',
          background: '#E5BE38',
          color: '#412009',
          border: '5px solid #412009',
          boxShadow: '0 8px 0 #412009, 0 16px 32px rgba(0,0,0,0.35)',
          letterSpacing: '0.12em',
        }}
      >
        <span aria-hidden>🛎️</span>
        <span>PASS!</span>
        <span aria-hidden>🛎️</span>
      </div>
    </div>
  );
}
