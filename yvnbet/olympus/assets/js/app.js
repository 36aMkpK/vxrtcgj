import { GAME_CONFIG, TOKEN_CONFIG, resolveDestination } from './config.js';
import { createI18n } from './i18n.js';
import { startAmbientDust, createConfetti, createLightning } from './fx.js';
import { createWinModal } from './modal.js';
import { initGrid } from './grid.js';

const reduce = Boolean(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const params = (() => {
  try { return new URLSearchParams(location.search); }
  catch { return { get: () => null, has: () => false }; }
})();

const TOKEN_STORE = 'olympus_access_token';
function isTokenAuthorized() {
  if (!TOKEN_CONFIG.enabled) return true;
  const incoming = (params.get(TOKEN_CONFIG.param) || '').trim();
  let saved = '';
  try { saved = sessionStorage.getItem(TOKEN_STORE) || ''; } catch {}
  const candidate = incoming || saved;
  if (candidate && TOKEN_CONFIG.validTokens.includes(candidate)) {
    try { sessionStorage.setItem(TOKEN_STORE, candidate); } catch {}
    return true;
  }
  return false;
}

let initialLang = 'hy';
try {
  initialLang = (params.get('lang') || sessionStorage.getItem('olympus_lang')) === 'ru' ? 'ru' : 'hy';
} catch {}

const i18n = createI18n(initialLang);
i18n.apply(initialLang);

const gateEl = document.getElementById('tokenGate');
if (!isTokenAuthorized()) {
  if (gateEl) gateEl.hidden = false;
  document.body.classList.add('is-locked');
} else {
  if (gateEl) gateEl.hidden = true;
  document.body.classList.remove('is-locked');

  const speed = params.has('fast') ? 0.04 : 1;
  const ms = (x) => Math.max(0, Math.round(x * speed));
  const WON_KEY = `lpv4_won_${GAME_CONFIG.slug}`;

  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
    del: (k) => { try { localStorage.removeItem(k); } catch {} }
  };

  if (params.has('reset') || params.has('autoplay')) store.del(WON_KEY);

  document.querySelectorAll('.lang button').forEach((btn) => {
    btn.addEventListener('click', () => i18n.apply(btn.getAttribute('data-lang')));
  });

  function bindCtas() {
    const dest = resolveDestination();
    document.querySelectorAll('[data-cta]').forEach((el) => el.setAttribute('href', dest));
  }
  bindCtas();
  window.addEventListener('pageshow', bindCtas);

  startAmbientDust(document.getElementById('fx'), GAME_CONFIG.particleColors, reduce);
  const lightning = createLightning(document.getElementById('lightning'), reduce);
  const confetti = createConfetti(document.getElementById('confetti'), GAME_CONFIG.confettiColors, reduce);
  const modal = createWinModal(document.getElementById('win'), document.querySelector('.sticky'), confetti);
  const flashEl = document.getElementById('olFlash');
  const frameEl = document.getElementById('machine');

  function triggerFlashAndShake() {
    if (reduce) return;
    if (flashEl) {
      flashEl.classList.remove('hit');
      void flashEl.offsetWidth;
      flashEl.classList.add('hit');
    }
    if (frameEl) {
      frameEl.classList.remove('is-strike');
      void frameEl.offsetWidth;
      frameEl.classList.add('is-strike');
    }
  }

  function strikeScatters(scatterEls) {
    scatterEls.forEach((cell, idx) => {
      setTimeout(() => {
        const rect = cell.getBoundingClientRect();
        const tx = rect.left + rect.width / 2;
        const ty = rect.top + rect.height / 2;
        lightning.strike(tx, ty);
        if (idx === scatterEls.length - 1) {
          lightning.strike(tx, ty, tx + 90, -10);
        }
        triggerFlashAndShake();
        confetti.burst(tx, ty, idx === scatterEls.length - 1 ? 80 : 35, idx === scatterEls.length - 1 ? 11 : 8);
      }, ms(idx * 220));
    });
  }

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

  const game = initGrid({
    gridEl: document.getElementById('grid'),
    btn: document.getElementById('spinBtn'),
    config: GAME_CONFIG,
    ms,
    onWin: (scatterEls) => {
      store.set(WON_KEY, '1');
      document.body.classList.add('won');
      strikeScatters(scatterEls);
      if (!params.has('nomodal')) {
        setTimeout(() => modal.open(), ms(1500));
      }
    }
  });

  if (params.has('autoplay')) {
    setTimeout(() => game.spin(), ms(450));
  }
}
