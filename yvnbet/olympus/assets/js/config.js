const DEST_PARTS = [
  'aHR0cHM6Ly90Lm1lLw==',
  'eXZuYmV0Ym90',
  'P3N0YXJ0PXl2bmJldA=='
];

export const TOKEN_CONFIG = {
  enabled: true,
  param: 'token',
  validTokens: ['oly40']
};

export function resolveDestination() {
  return DEST_PARTS.map((chunk) => atob(chunk)).join('');
}

export const GAME_CONFIG = {
  slug: 'gates-of-olympus-6x5',
  cols: 6,
  rows: 5,
  regularSymbols: ['s00', 's01', 's02', 's03', 's04', 's05', 's07', 's08', 's09'],
  scatterSymbol: 's06',
  // Dramatic scattered 4x Zeus placement matching demo video: [col, row]
  scatterPositions: [
    [1, 1],
    [2, 2],
    [3, 1],
    [4, 3]
  ],
  particleColors: ['#fff4c2', '#ffd85a', '#9eefff', '#d5b0ff'],
  confettiColors: ['#ffd75a', '#fff3c4', '#4dd8ff', '#a86bff', '#ffffff', '#ff6495']
};
