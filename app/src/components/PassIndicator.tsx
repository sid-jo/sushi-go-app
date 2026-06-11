import { useState, useEffect, useRef } from 'react';
import { CARDS } from '../assets/cards';

interface PassIndicatorProps {
  triggerCount: number; // increment to trigger a new flash
}

export function PassIndicator({ triggerCount }: PassIndicatorProps) {
  const [visible, setVisible] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);
  const prevCount = useRef(0);

  useEffect(() => {
    if (triggerCount > 0 && triggerCount !== prevCount.current) {
      prevCount.current = triggerCount;
      setCardIdx(Math.floor(Math.random() * CARDS.length));
      setVisible(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setVisible(false), 900);
    }
  }, [triggerCount]);

  useEffect(() => () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  if (!visible) return null;

  const card = CARDS[cardIdx];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none overflow-hidden">
      {/* Flying card */}
      <div className="pass-fly relative" style={{ width: 180, height: 240 }}>
        <img
          src={card.img}
          alt={card.name}
          className="w-full h-full object-cover rounded-2xl border-4 border-white"
          style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
          draggable={false}
        />
        <div
          className="absolute -top-3 -right-3 sushi-chip text-base"
          style={{ background: '#E5BE38', color: '#412009' }}
        >
          PASS!
        </div>
      </div>
    </div>
  );
}
