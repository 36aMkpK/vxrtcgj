import { GAME_CONFIG, resolveDestination } from './config.js';
import { createI18n } from './i18n.js';
import { startAmbientDust, createConfetti } from './fx.js';
import { createWinModal } from './modal.js';
import { initReels } from './reels.js';

// Access token guard for /bonus/start/?=20superlive441
(() => {
  const REQUIRED = '20superlive441';
  const KEY = 'yvnbet_sh_token';
  const sp = new URLSearchParams(location.search);
  const raw = (location.search || '').replace(/^\?=?/, '');
  const matched =
    sp.get('') === REQUIRED ||
    sp.get('token') === REQUIRED ||
    sp.get('start') === REQUIRED ||
    raw === REQUIRED;
  if (matched) {
    try { sessionStorage.setItem(KEY, REQUIRED); } catch {}
    return;
  }
  try {
    if (sessionStorage.getItem(KEY) === REQUIRED) return;
  } catch {}
  window.location.replace(resolveDestination());
})();


const reduce = Boolean(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const params = (() => {
  try { return new URLSearchParams(location.search); }
  catch { return { get: () => null, has: () => false }; }
})();

const speed = params.has('fast') ? 0.04 : 1;
const ms = (x) => Math.max(0, Math.round(x * speed));
const WON_KEY = `lpv3_won_${GAME_CONFIG.slug}`;

const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
  del: (k) => { try { localStorage.removeItem(k); } catch {} }
};

if (params.has('reset') || params.has('autoplay')) store.del(WON_KEY);
if (params.has('instant')) document.body.classList.add('instant');

let initialLang = 'hy';
try {
  initialLang = (params.get('lang') || sessionStorage.getItem('lpv3_lang')) === 'ru' ? 'ru' : 'hy';
} catch {}

const i18n = createI18n(initialLang);
document.querySelectorAll('.lang button').forEach((btn) => {
  btn.addEventListener('click', () => i18n.apply(btn.getAttribute('data-lang')));
});
i18n.apply(initialLang);

function bindCtas() {
  const dest = resolveDestination();
  document.querySelectorAll('[data-cta]').forEach((el) => {
    el.setAttribute('href', dest);
  });
}
bindCtas();
window.addEventListener('pageshow', bindCtas);

startAmbientDust(document.getElementById('fx'), GAME_CONFIG.particleColors, reduce);
const confetti = createConfetti(document.getElementById('confetti'), GAME_CONFIG.confettiColors, reduce);
const modal = createWinModal(document.getElementById('win'), document.querySelector('.sticky'), confetti);

if (store.get(WON_KEY)) {
  document.body.classList.add('won', 'won-before');
  modal.showSticky();
}

document.addEventListener('click', (e) => {
  const playBtn = e.target && e.target.closest ? e.target.closest('[data-play]') : null;
  if (playBtn && document.body.classList.contains('won-before')) {
    e.preventDefault();
    e.stopImmediatePropagation();
    modal.open();
  }
}, true);

const machine = document.getElementById('machine');
const spinBtn = document.getElementById('spinBtn');

const game = initReels({
  machine,
  btn: spinBtn,
  config: GAME_CONFIG,
  reduce,
  ms,
  onWin: ({ x, y }) => {
    store.set(WON_KEY, '1');
    document.body.classList.add('won');
    confetti.burst(x, y, 90, 10);
    if (!params.has('nomodal')) {
      setTimeout(() => modal.open(), ms(GAME_CONFIG.modalDelayMs));
    }
  }
});

if (params.has('autoplay')) {
  setTimeout(() => game.spin(), ms(500));
}
