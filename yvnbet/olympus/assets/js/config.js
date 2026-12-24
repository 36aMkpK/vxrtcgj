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
  slug: 'gates-of-olympus',
  symbols: ['s06', 's00', 's01', 's02', 's03', 's04', 's05', 's07'],
  target: 's06',
  startMid: ['s00', 's04', 's01'],
  stripLength: 28,
  modalDelayMs: 1300,
  particleColors: ['#e0faff', '#7cecff', '#ffd75a', '#c9a6ff'],
  confettiColors: ['#ffd75a', '#fff3c4', '#4dd8ff', '#a86bff', '#ffffff', '#ff5a9e']
};
