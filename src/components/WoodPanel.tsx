import wood from '../assets/images/wood-panel-vertical.jpg';

// Wooden side-panel of the Sushi Go! tin: the left/right trim around the playfield,
// like the bamboo sides of the tin.
export function WoodPanel({ thickness = 36, className = '' }: { thickness?: number; className?: string }) {
  return (
    <div
      className={`wood-panel wood-panel--v ${className}`}
      style={{ backgroundImage: `url(${wood})`, width: thickness, alignSelf: 'stretch' }}
      aria-hidden
    />
  );
}
