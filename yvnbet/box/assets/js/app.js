import { resolveDestination, FX_CONFIG } from './config.js';
import { createI18n } from './i18n.js';
import { initSnow, launchConfetti } from './fx.js';

const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ms = (n) => (reduce ? Math.min(n, 80) : n);

let savedLang = 'hy';
try {
  const s = sessionStorage.getItem('nybox_lang');
  if (s === 'ru' || s === 'hy') savedLang = s;
} catch {}

const i18n = createI18n(savedLang);
i18n.apply(savedLang);

document.querySelectorAll('.lang button').forEach((btn) => {
  btn.addEventListener('click', () => i18n.apply(btn.getAttribute('data-lang')));
});

// Centralized Telegram CTA redirect
const dest = resolveDestination();
document.querySelectorAll('[data-cta]').forEach((a) => {
  a.setAttribute('href', dest);
});

// Ambient snowfall
initSnow(document.getElementById('snow'), FX_CONFIG.snowColors);

// Grounded photorealistic box opening sequence
const arena = document.getElementById('boxesArena');
const flashEl = document.getElementById('nyFlash');
const confettiEl = document.getElementById('confetti');
const winModal = document.getElementById('win');
let opened = false;

function showModal() {
  winModal.classList.add('show');
  winModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  winModal.classList.remove('show');
  winModal.setAttribute('aria-hidden', 'true');
}

winModal.addEventListener('click', (e) => {
  if (e.target === winModal || e.target.closest('[data-close]')) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && winModal.classList.contains('show')) closeModal();
});

document.querySelectorAll('.podium-slot').forEach((slot) => {
  const btn = slot.querySelector('.gift-card');
  btn.addEventListener('click', () => {
    if (opened) return;
    opened = true;

    arena.classList.add('has-choice');
    slot.classList.add('is-chosen');
    document.querySelectorAll('.gift-card').forEach((b) => { b.disabled = true; });

    // Step 1: Grounded anticipation wiggle
    btn.classList.add('is-shaking');

    // Step 2: Crossfade burst into photorealistic glowing open box + shockwave + confetti
    setTimeout(() => {
      btn.classList.remove('is-shaking');
      btn.classList.add('is-open');

      if (flashEl) {
        flashEl.classList.remove('hit');
        void flashEl.offsetWidth;
        flashEl.classList.add('hit');
      }

      const rect = btn.getBoundingClientRect();
      launchConfetti(
        confettiEl,
        rect.left + rect.width / 2,
        rect.top + rect.height * 0.38,
        FX_CONFIG.confettiColors
      );

      // Step 3: Reveal prize modal
      setTimeout(showModal, ms(820));
    }, ms(540));
  });
});
