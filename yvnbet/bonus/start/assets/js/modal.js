export function createWinModal(winEl, stickyEl, confetti) {
  function showSticky() {
    if (!stickyEl) return;
    stickyEl.classList.add('on');
    document.body.classList.add('has-sticky');
  }

  function open() {
    if (!winEl) return;
    winEl.classList.add('show');
    winEl.setAttribute('aria-hidden', 'false');
    const card = winEl.querySelector('.win-card').getBoundingClientRect();
    confetti.burst(card.left + card.width / 2, card.top + 30, 110, 11);
    setTimeout(() => confetti.rain(50), 350);
  }

  function close() {
    if (!winEl) return;
    winEl.classList.remove('show');
    winEl.setAttribute('aria-hidden', 'true');
    showSticky();
  }

  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', close);
  });

  if (winEl) {
    winEl.addEventListener('click', (e) => {
      if (e.target === winEl) close();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && winEl && winEl.classList.contains('show')) {
      close();
    }
  });

  return { open, close, showSticky };
}
