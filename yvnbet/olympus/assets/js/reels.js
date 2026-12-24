function afterTransition(el, dur, fn) {
  let fired = false;
  function go() {
    if (fired) return;
    fired = true;
    el.removeEventListener('transitionend', onEnd);
    fn();
  }
  function onEnd(e) {
    if (e.target === el) go();
  }
  el.addEventListener('transitionend', onEnd);
  setTimeout(go, dur + 400);
}

export function initReels({ machine, btn, config, reduce, ms, onWin }) {
  const SYMS = config.symbols;
  const TARGET = config.target;
  const FILL = SYMS.filter((s) => s !== TARGET);
  const START_MID = config.startMid;
  const N = config.stripLength;
  const reels = Array.from(machine.querySelectorAll('.reel'));
  let busy = false;

  const pick = (arr) => arr[(Math.random() * arr.length) | 0];
  const cell = (sym) => `<div class="cell" data-s="${sym}"><i class="sym ${sym}"></i></div>`;
  const pct = (i) => `translateY(${(-(i / N) * 100).toFixed(4)}%)`;

  reels.forEach((reel, i) => {
    const list = [];
    for (let k = 0; k < N; k++) list.push(pick(k % 5 === 0 ? SYMS : FILL));
    list[0] = pick(FILL);
    list[1] = pick(FILL);
    list[2] = TARGET;
    list[3] = pick(FILL);
    list[N - 3] = pick(FILL);
    list[N - 2] = START_MID[i];
    list[N - 1] = pick(FILL);

    const strip = reel.querySelector('.strip');
    strip.style.setProperty('--n', N);
    strip.innerHTML = list.map(cell).join('');
    strip.style.transform = pct(N - 3);
  });

  const tag = machine.querySelector('.wintag .sym');
  if (tag) tag.className = `sym ${TARGET}`;

  function stopAll() {
    machine.classList.add('is-win');
    reels.forEach((reel) => {
      const midCell = reel.querySelectorAll('.cell')[2];
      if (midCell) midCell.classList.add('hit');
    });
    const pl = machine.querySelector('.payline').getBoundingClientRect();
    onWin({ x: pl.left + pl.width / 2, y: pl.top + pl.height / 2 });
  }

  function spin() {
    if (busy) return;
    busy = true;
    btn.disabled = true;
    reels.forEach((reel, i) => {
      const strip = reel.querySelector('.strip');
      const dur = ms(reduce ? 300 : 1700 + i * 550);
      strip.style.transition = `transform ${dur}ms cubic-bezier(.2,.75,.3,1.05)`;
      void strip.offsetHeight;
      strip.style.transform = pct(1);
      reel.classList.add('blur');
      setTimeout(() => reel.classList.remove('blur'), Math.max(0, dur - 260));
      if (i === reels.length - 1) afterTransition(strip, dur, stopAll);
    });
  }

  btn.addEventListener('click', spin);
  return { spin };
}
