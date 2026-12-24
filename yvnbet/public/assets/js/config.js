// Centralized runtime config (keeps destination out of HTML markup)
const _parts = [
  "aHR0cHM6Ly90Lm1lLw==",
  "eXZuYmV0Ym90",
  "P3N0YXJ0PXl2bmJldA==",
];

export function resolveDestination() {
  try {
    return _parts.map((chunk) => atob(chunk)).join("");
  } catch {
    return "#";
  }
}

export const GAME_CONFIG = {
  maxSpins: 1,
  modalDelayMs: 700,
  spinDurationsMs: [1650, 2150, 2650],
  initialGrid: [
    ["orange", "watermelon", "lemon"],
    ["star", "watermelon", "cherry"],
    ["plum", "star", "orange"],
  ],
  finalGrid: [
    ["cherry", "star", "watermelon"],
    ["seven", "seven", "seven"],
    ["plum", "cherry", "grapes"],
  ],
};
