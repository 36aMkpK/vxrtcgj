import { GAME_CONFIG, TOKEN_CONFIG, resolveDestination } from './config.js';
import { createI18n } from './i18n.js';
import { startAmbientDust, createConfetti, createLightning } from './fx.js';
import { createWinModal } from './modal.js';
import { initReels } from './reels.js';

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
  const WON_KEY = `lpv3_won_${GAME_CONFIG.slug}`;

  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
    del: (k) => { try { localStorage.removeItem(k); } catch {} }
  };

  if (params.has('reset') || params.has('autoplay')) store.del(WON_KEY);
  if (params.has('instant')) document.body.classList.add('instant');

  document.querySelectorAll('.lang button').forEach((btn) => {
    btn.addEventListener('click', () => i18n.apply(btn.getAttribute('data-lang')));
  });

  function bindCtas() {
    const dest = resolveDestination();
    document.querySelectorAll('[data-cta]').forEach((el) => {
      el.setAttribute('href', dest);
    });
  }
  bindCtas();
  window.addEventListener('pageshow', bindCtas);

  startAmbientDust(document.getElementById('fx'), GAME_CONFIG.particleColors, reduce);
  const lightning = createLightning(document.getElementById('lightning'), reduce);
  const confetti = createConfetti(document.getElementById('confetti'), GAME_CONFIG.confettiColors, reduce);
  const modal = createWinModal(document.getElementById('win'), document.querySelector('.sticky'), confetti);
  const flashEl = document.getElementById('olFlash');
  const machineEl = document.getElementById('machine');

  function triggerFlashAndShake() {
    if (reduce) return;
    if (flashEl) {
      flashEl.classList.remove('hit');
      void flashEl.offsetWidth;
      flashEl.classList.add('hit');
    }
    if (machineEl) {
      machineEl.classList.remove('is-strike');
      void machineEl.offsetWidth;
      machineEl.classList.add('is-strike');
    }
  }

  function strikeAllThreeZeus() {
    const cells = Array.from(machineEl.querySelectorAll('.reel')).map(
      (reel) => reel.querySelectorAll('.cell')[2]
    );
    cells.forEach((cell, idx) => {
      if (!cell) return;
      setTimeout(() => {
        const rect = cell.getBoundingClientRect();
        const tx = rect.left + rect.width / 2;
        const ty = rect.top + rect.height / 2;
        lightning.strike(tx, ty);
        if (idx === 2) {
          lightning.strike(tx, ty, tx + 90, -10);
        }
        triggerFlashAndShake();
        confetti.burst(tx, ty, idx === 2 ? 75 : 35, idx === 2 ? 11 : 8);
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

  const game = initReels({
    machine: machineEl,
    btn: document.getElementById('spinBtn'),
    config: GAME_CONFIG,
    reduce,
    ms,
    onWin: () => {
      store.set(WON_KEY, '1');
      document.body.classList.add('won');
      strikeAllThreeZeus();
      if (!params.has('nomodal')) {
        setTimeout(() => modal.open(), ms(1550));
      }
    }
  });

  if (params.has('autoplay')) {
    setTimeout(() => game.spin(), ms(500));
  }
}
