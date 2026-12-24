export function initGrid({ gridEl, btn, config, ms, onWin }) {
  const { cols, rows, regularSymbols, scatterSymbol, scatterPositions } = config;
  let busy = false;

  const pick = (arr) => arr[(Math.random() * arr.length) | 0];
  const isScatterTarget = (c, r) => scatterPositions.some(([sc, sr]) => sc === c && sr === r);

  function buildCell(sym, isScatter) {
    const cell = document.createElement('div');
    cell.className = isScatter ? 'ol-cell is-scatter' : 'ol-cell';
    if (isScatter) {
      cell.innerHTML = `<div class="sc-wrap"><img src="./assets/img/${sym}.webp" alt="" draggable="false"><span class="sc-badge">SCATTER</span></div>`;
    } else {
      cell.innerHTML = `<img src="./assets/img/${sym}.webp" alt="" draggable="false">`;
    }
    return cell;
  }

  function renderInitial() {
    gridEl.innerHTML = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Show one tempting scatter symbol on start board
        const showTease = (c === 1 && r === 2);
        const sym = showTease ? scatterSymbol : pick(regularSymbols);
        gridEl.appendChild(buildCell(sym, showTease));
      }
    }
  }

  function renderWinningDrop() {
    gridEl.innerHTML = '';
    const scatterEls = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const sc = isScatterTarget(c, r);
        const sym = sc ? scatterSymbol : pick(regularSymbols);
        const cell = buildCell(sym, sc);
        cell.classList.add('drop-in');
        // Staggered column-by-column cascade drop from bottom to top like real Gates of Olympus
        const delay = c * 110 + (rows - 1 - r) * 55;
        cell.style.animationDelay = `${ms(delay)}ms`;
        gridEl.appendChild(cell);
        if (sc) scatterEls.push(cell);
      }
    }
    return scatterEls;
  }

  function spin() {
    if (busy) return;
    busy = true;
    btn.disabled = true;

    const currentCells = Array.from(gridEl.querySelectorAll('.ol-cell'));
    currentCells.forEach((cell, idx) => {
      const c = idx % cols;
      const r = Math.floor(idx / cols);
      cell.classList.remove('drop-in', 'hit');
      cell.classList.add('drop-out');
      cell.style.animationDelay = `${ms(c * 45 + (rows - 1 - r) * 20)}ms`;
    });

    setTimeout(() => {
      const scatterEls = renderWinningDrop();
      const totalDropMs = ms(cols * 110 + rows * 55 + 540);
      setTimeout(() => {
        scatterEls.forEach((el) => el.classList.add('hit'));
        onWin(scatterEls);
      }, totalDropMs);
    }, ms(580));
  }

  renderInitial();
  btn.addEventListener('click', spin);
  return { spin };
}
