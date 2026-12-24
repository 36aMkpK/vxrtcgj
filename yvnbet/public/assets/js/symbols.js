// Glossy 3D Amusnet / 20 Super Hot style slot symbols (transparent WebP assets)
export const SYMBOL_KEYS = [
  "seven",
  "watermelon",
  "cherry",
  "star",
  "grapes",
  "plum",
  "orange",
  "lemon",
];

const LABELS = {
  seven: "7",
  watermelon: "Watermelon",
  cherry: "Cherry",
  star: "Star",
  grapes: "Grapes",
  plum: "Plum",
  orange: "Orange",
  lemon: "Lemon",
};

export function symbolSrc(key) {
  return `./assets/img/${SYMBOL_KEYS.includes(key) ? key : "seven"}.webp`;
}

export function preloadSymbols() {
  SYMBOL_KEYS.forEach((key) => {
    const img = new Image();
    img.src = symbolSrc(key);
  });
}

export function getSymbolMarkup(key) {
  const safeKey = SYMBOL_KEYS.includes(key) ? key : "seven";
  return `<img src="${symbolSrc(safeKey)}" alt="${LABELS[safeKey]}" draggable="false" decoding="async" />`;
}

export function getBrandLockupMarkup() {
  return `
    <div class="brand-cluster">
      <img class="bc-fruit bc-lemon" src="./assets/img/lemon.webp" alt="" draggable="false" />
      <img class="bc-fruit bc-star" src="./assets/img/star.webp" alt="" draggable="false" />
      <img class="bc-fruit bc-grapes" src="./assets/img/grapes.webp" alt="" draggable="false" />
      <img class="bc-fruit bc-cherry" src="./assets/img/cherry.webp" alt="" draggable="false" />
      <img class="bc-fruit bc-seven" src="./assets/img/seven.webp" alt="7" draggable="false" />
    </div>
  `;
}
