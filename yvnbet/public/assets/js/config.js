const DEST_PARTS = [
  'aHR0cHM6Ly90Lm1lLw==',
  'eXZuYmV0Ym90',
  'P3N0YXJ0PXl2bmJldA=='
];

export function resolveDestination() {
  return DEST_PARTS.map((chunk) => atob(chunk)).join('');
}

export const GAME_CONFIG = {
  slug: '20-super-hot',
  symbols: ['s06', 's00', 's01', 's02', 's03', 's04', 's05', 's07'],
  target: 's06',
  startMid: ['s07', 's04', 's00'],
  stripLength: 28,
  modalDelayMs: 1300,
  particles: 'dust',
  particleColors: ['#ffe9a8', '#fff6d8', '#ffd75a', '#ff9a6a'],
  confettiColors: ['#ffd75a', '#fff3c4', '#ff3b3b', '#ff9a1a', '#ffffff', '#c80a2a']
};
