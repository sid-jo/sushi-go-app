import { useState, useEffect, useRef } from 'react';

interface PassIndicatorProps {
  triggerCount: number; // increment to trigger a new flash
}

export function PassIndicator({ triggerCount }: PassIndicatorProps) {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);
  const prevCount = useRef(0);

  useEffect(() => {
    if (triggerCount > 0 && triggerCount !== prevCount.current) {
      prevCount.current = triggerCount;
      setVisible(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setVisible(false), 850);
    }
  }, [triggerCount]);

  useEffect(() => () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  if (!visible) return null;

  return (
    <div className="pass-flash fixed inset-x-0 top-0 z-50 flex items-center justify-center py-5 pointer-events-none">
      <div className="bg-[#E5BE38] text-[#412009] px-8 py-4 rounded-3xl shadow-2xl border-4 border-[#CDA132]">
        <span className="text-3xl font-bold tracking-wide">
          🍣 PASS! 🍣
        </span>
      </div>
    </div>
  );
}
