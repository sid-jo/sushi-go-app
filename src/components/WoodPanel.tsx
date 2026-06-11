import wood from '../assets/wood-panel.jpg';

interface WoodPanelProps {
  /** width when vertical (px) or height when horizontal (px) */
  thickness?: number;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

// Wooden side-panel of the Sushi Go! tin. Defaults to vertical (used as the
// left/right trim around the playfield, like the bamboo sides of the tin).
export function WoodPanel({
  thickness = 36,
  orientation = 'vertical',
  className = '',
}: WoodPanelProps) {
  const isVertical = orientation === 'vertical';
  return (
    <div
      className={`wood-panel ${isVertical ? 'wood-panel--v' : 'wood-panel--h'} ${className}`}
      style={{
        backgroundImage: `url(${wood})`,
        ...(isVertical
          ? { width: thickness, height: '100%' }
          : { height: thickness, width: '100%' }),
      }}
      aria-hidden
    />
  );
}
