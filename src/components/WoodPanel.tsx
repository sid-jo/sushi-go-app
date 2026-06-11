import wood from '../assets/wood-panel.jpg';

interface WoodPanelProps {
  height?: number;
  className?: string;
}

// Wooden side-panel of the Sushi Go! tin — used as the bottom trim.
export function WoodPanel({ height = 56, className = '' }: WoodPanelProps) {
  return (
    <div
      className={`wood-panel ${className}`}
      style={{
        height,
        backgroundImage: `url(${wood})`,
      }}
      aria-hidden
    />
  );
}
