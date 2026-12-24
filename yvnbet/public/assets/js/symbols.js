// Glossy 3D-styled casino vector symbols (zero external image dependencies)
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

const SVGS = {
  seven: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g7red" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ff6b7c"/>
        <stop offset="35%" stop-color="#e5092f"/>
        <stop offset="75%" stop-color="#a8001d"/>
        <stop offset="100%" stop-color="#690011"/>
      </linearGradient>
      <linearGradient id="g7gold" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#fff6b8"/>
        <stop offset="50%" stop-color="#f7b924"/>
        <stop offset="100%" stop-color="#9e5a00"/>
      </linearGradient>
      <linearGradient id="g7gloss" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <path d="M22 18 H98 L93 38 L58 104 H31 L67 39 H22 Z" fill="#4b000d" transform="translate(3 5)"/>
    <path d="M22 18 H98 L93 38 L58 104 H31 L67 39 H22 Z" fill="url(#g7red)" stroke="url(#g7gold)" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M28 24 H90 L87 34 H28 Z" fill="url(#g7gloss)"/>
    <path d="M70 43 L42 96 L48 96 L76 43 Z" fill="#ff9ea8" opacity="0.4"/>
  </svg>`,

  watermelon: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gwRind" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#3cd147"/>
        <stop offset="100%" stop-color="#0f6b21"/>
      </linearGradient>
      <linearGradient id="gwFlesh" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ff6b7a"/>
        <stop offset="55%" stop-color="#eb1d3b"/>
        <stop offset="100%" stop-color="#9e0824"/>
      </linearGradient>
    </defs>
    <g transform="rotate(-24 60 60)">
      <path d="M12 52 A48 48 0 0 0 108 52 Z" fill="url(#gwRind)" stroke="#094213" stroke-width="2.5"/>
      <path d="M20 52 A40 40 0 0 0 100 52 Z" fill="#e9ffdc"/>
      <path d="M24 52 A36 36 0 0 0 96 52 Z" fill="url(#gwFlesh)"/>
      <ellipse cx="44" cy="65" rx="3.2" ry="5" fill="#2a0a10" transform="rotate(-20 44 65)"/>
      <ellipse cx="60" cy="70" rx="3.2" ry="5" fill="#2a0a10"/>
      <ellipse cx="76" cy="65" rx="3.2" ry="5" fill="#2a0a10" transform="rotate(20 76 65)"/>
      <ellipse cx="52" cy="79" rx="2.6" ry="4.2" fill="#2a0a10"/>
      <ellipse cx="68" cy="79" rx="2.6" ry="4.2" fill="#2a0a10"/>
      <path d="M28 54 H92 L88 60 H32 Z" fill="#fff" opacity="0.26"/>
    </g>
  </svg>`,

  cherry: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="gcBall" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#ff7888"/>
        <stop offset="40%" stop-color="#d80828"/>
        <stop offset="100%" stop-color="#5d0010"/>
      </radialGradient>
      <linearGradient id="gcLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#7ef24d"/>
        <stop offset="100%" stop-color="#19781e"/>
      </linearGradient>
    </defs>
    <path d="M58 18 C52 40 38 56 36 68" fill="none" stroke="#53a826" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 18 C69 40 80 56 82 68" fill="none" stroke="#3c8419" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 22 C74 12 94 14 98 28 C82 36 68 34 60 22 Z" fill="url(#gcLeaf)" stroke="#125516" stroke-width="2"/>
    <circle cx="38" cy="78" r="24" fill="url(#gcBall)" stroke="#4c000b" stroke-width="2"/>
    <circle cx="80" cy="80" r="23" fill="url(#gcBall)" stroke="#4c000b" stroke-width="2"/>
    <ellipse cx="30" cy="69" rx="7" ry="4.2" fill="#fff" opacity="0.65" transform="rotate(-32 30 69)"/>
    <ellipse cx="72" cy="71" rx="6.5" ry="4" fill="#fff" opacity="0.6" transform="rotate(-32 72 71)"/>
  </svg>`,

  star: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gsMain" x1="20%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stop-color="#fff8b8"/>
        <stop offset="40%" stop-color="#ffd02b"/>
        <stop offset="85%" stop-color="#e18c06"/>
        <stop offset="100%" stop-color="#9e4d00"/>
      </linearGradient>
    </defs>
    <polygon points="60,10 74,42 109,46 82,70 90,105 60,86 30,105 38,70 11,46 46,42" fill="#6b3000" transform="translate(0 4)"/>
    <polygon points="60,10 74,42 109,46 82,70 90,105 60,86 30,105 38,70 11,46 46,42" fill="url(#gsMain)" stroke="#fff09d" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="60,18 68,45 96,48 60,60" fill="#ffffff" opacity="0.34"/>
  </svg>`,

  grapes: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="ggOrb" cx="35%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#9ec3ff"/>
        <stop offset="35%" stop-color="#485cd9"/>
        <stop offset="80%" stop-color="#221e78"/>
        <stop offset="100%" stop-color="#110e42"/>
      </radialGradient>
    </defs>
    <path d="M58 14 C60 22 60 28 60 32" stroke="#6d431e" stroke-width="6" stroke-linecap="round"/>
    <path d="M60 24 C74 12 92 14 96 28 C82 36 68 32 60 24 Z" fill="#46bd36" stroke="#186017" stroke-width="2"/>
    <g stroke="#141046" stroke-width="1.5">
      <circle cx="44" cy="44" r="14" fill="url(#ggOrb)"/>
      <circle cx="62" cy="42" r="14" fill="url(#ggOrb)"/>
      <circle cx="78" cy="46" r="14" fill="url(#ggOrb)"/>
      <circle cx="38" cy="64" r="14" fill="url(#ggOrb)"/>
      <circle cx="57" cy="62" r="14" fill="url(#ggOrb)"/>
      <circle cx="76" cy="66" r="14" fill="url(#ggOrb)"/>
      <circle cx="48" cy="82" r="14" fill="url(#ggOrb)"/>
      <circle cx="68" cy="84" r="14" fill="url(#ggOrb)"/>
      <circle cx="58" cy="99" r="13" fill="url(#ggOrb)"/>
    </g>
    <circle cx="40" cy="39" r="4" fill="#fff" opacity="0.58"/>
    <circle cx="58" cy="37" r="4" fill="#fff" opacity="0.58"/>
    <circle cx="53" cy="57" r="4" fill="#fff" opacity="0.52"/>
    <circle cx="44" cy="77" r="3.6" fill="#fff" opacity="0.48"/>
  </svg>`,

  plum: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="gpBody" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#c48cff"/>
        <stop offset="35%" stop-color="#6c23a8"/>
        <stop offset="80%" stop-color="#3a0a69"/>
        <stop offset="100%" stop-color="#1c0238"/>
      </radialGradient>
    </defs>
    <path d="M60 22 C62 12 68 8 72 8" fill="none" stroke="#6c401c" stroke-width="5" stroke-linecap="round"/>
    <path d="M63 18 C76 8 92 12 94 26 C80 30 70 28 63 18 Z" fill="#4ec739" stroke="#1b6114" stroke-width="2"/>
    <ellipse cx="60" cy="66" rx="34" ry="40" fill="url(#gpBody)" stroke="#230344" stroke-width="2.5"/>
    <path d="M60 30 C48 54 48 80 60 102" fill="none" stroke="#280547" stroke-width="3" opacity="0.45"/>
    <ellipse cx="44" cy="49" rx="9" ry="16" fill="#fff" opacity="0.34" transform="rotate(18 44 49)"/>
  </svg>`,

  orange: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="goBody" cx="34%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#ffe18d"/>
        <stop offset="35%" stop-color="#ff9914"/>
        <stop offset="82%" stop-color="#d95900"/>
        <stop offset="100%" stop-color="#872a00"/>
      </radialGradient>
    </defs>
    <path d="M60 22 C62 12 70 8 74 10" stroke="#5d3818" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M62 20 C78 10 96 14 96 28 C82 34 68 30 62 20 Z" fill="#52cb38" stroke="#196612" stroke-width="2"/>
    <circle cx="60" cy="66" r="41" fill="url(#goBody)" stroke="#7c2800" stroke-width="2.5"/>
    <ellipse cx="44" cy="48" rx="12" ry="8" fill="#fff" opacity="0.42" transform="rotate(-32 44 48)"/>
    <circle cx="72" cy="78" r="2.2" fill="#8f3200" opacity="0.35"/>
    <circle cx="62" cy="88" r="2" fill="#8f3200" opacity="0.3"/>
    <circle cx="80" cy="66" r="2.2" fill="#8f3200" opacity="0.32"/>
  </svg>`,

  lemon: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="glBody" cx="34%" cy="32%" r="72%">
        <stop offset="0%" stop-color="#ffffc2"/>
        <stop offset="38%" stop-color="#ffe224"/>
        <stop offset="82%" stop-color="#d1a000"/>
        <stop offset="100%" stop-color="#8d6200"/>
      </radialGradient>
    </defs>
    <g transform="rotate(-28 60 60)">
      <path d="M16 60 C24 30 96 30 104 60 C110 60 110 64 104 64 C96 92 24 92 16 64 C10 64 10 60 16 60 Z" fill="url(#glBody)" stroke="#8b6200" stroke-width="2.5"/>
      <ellipse cx="48" cy="47" rx="16" ry="6.5" fill="#ffffff" opacity="0.52"/>
    </g>
  </svg>`,
};

export function getSymbolSvg(key) {
  return SVGS[key] || SVGS.seven;
}

export function getBrandLockupSvg() {
  return `<svg viewBox="0 0 280 155" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(8 54) scale(0.55) rotate(-18 60 60)">${SVGS.lemon.replace(/<\/?svg[^>]*>/g, "")}</g>
    <g transform="translate(46 28) scale(0.68) rotate(-10 60 60)">${SVGS.star.replace(/<\/?svg[^>]*>/g, "")}</g>
    <g transform="translate(152 44) scale(0.76) rotate(12 60 60)">${SVGS.grapes.replace(/<\/?svg[^>]*>/g, "")}</g>
    <g transform="translate(198 62) scale(0.58) rotate(18 60 60)">${SVGS.cherry.replace(/<\/?svg[^>]*>/g, "")}</g>
    <g transform="translate(68 2) scale(1.18)">${SVGS.seven.replace(/<\/?svg[^>]*>/g, "")}</g>
  </svg>`;
}
