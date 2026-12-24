const DEST_PARTS = [
  'aHR0cHM6Ly90Lm1lLw==',
  'eXZuYmV0Ym90',
  'P3N0YXJ0PXl2bmJldA=='
];

export function resolveDestination() {
  return DEST_PARTS.map((chunk) => atob(chunk)).join('');
}

export const FX_CONFIG = {
  snowColors: ['rgba(255,248,220,.85)', 'rgba(255,220,130,.75)', 'rgba(255,255,255,.7)'],
  confettiColors: ['#ffd85a', '#fff5c8', '#e63956', '#35b8f5', '#26c281', '#ffffff']
};
