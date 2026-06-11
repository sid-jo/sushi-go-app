// Sushi Go! color palette — derived from colors.md and visual card assets
export const colors = {
  red:    '#CC1529',  // bright card red — primary actions
  redDark:'#920502',  // box dark red
  yellow: '#E5BE38',  // nigiri/maki yellow — PASS indicator
  teal:   '#ADE1DF',  // light teal — timer ring fill
  tealDark:'#3CBBB1', // deeper teal — ring stroke
  pink:   '#FCD0C9',  // soft pink — pudding card
  purple: '#C9A2E3',  // lavender card
  blue:   '#6292E2',  // blue card
  cream:  '#EDE1C6',  // box cream — page background
  brown:  '#412009',  // dark brown — primary text
  gold:   '#CDA132',  // gold accent
  mauve:  '#AE99A0',  // muted secondary
} as const;

export const cardsPerPlayer: Record<number, number> = {
  2: 10,
  3: 9,
  4: 8,
  5: 7,
};
