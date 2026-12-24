import { GAME_CONFIG } from "./config.js";
import { SYMBOL_KEYS, getSymbolSvg } from "./symbols.js";
import { playTick } from "./fx.js";

function randomKey(exclude = null) {
  let pick = SYMBOL_KEYS[Math.floor(Math.random() * SYMBOL_KEYS.length)];
  if (exclude && pick === exclude) {
    pick = SYMBOL_KEYS[(SYMBOL_KEYS.indexOf(pick) + 1) % SYMBOL_KEYS.length];
  }
  return pick;
}

function buildCell(key, isWinner = false) {
  const cell = document.createElement("div");
  cell.className = isWinner ? "reel-cell is-winner" : "reel-cell";
  cell.innerHTML = getSymbolSvg(key);
  return cell;
}

export function createReelEngine(gridEl) {
  const strips = [...gridEl.querySelectorAll(".reel-strip")];
  const viewports = strips.map((strip) => strip.closest(".reel-viewport"));

  function cellHeight() {
    const first = strips[0]?.querySelector(".reel-cell");
    return first ? first.getBoundingClientRect().height : 112;
  }

  function renderInitial() {
    strips.forEach((strip, colIdx) => {
      strip.style.transition = "none";
      strip.style.transform = "translateY(0)";
      strip.innerHTML = "";
      for (let row = 0; row < 3; row += 1) {
        const key = GAME_CONFIG.initialGrid[row][colIdx];
        strip.appendChild(buildCell(key, false));
      }
    });
  }

  function spin() {
    const totalPerReel = [14, 18, 22];
    const h = cellHeight();

    return new Promise((resolve) => {
      let finished = 0;

      strips.forEach((strip, colIdx) => {
        const fillerCount = totalPerReel[colIdx];
        const finalTop = GAME_CONFIG.finalGrid[0][colIdx];
        const finalMid = GAME_CONFIG.finalGrid[1][colIdx];
        const finalBot = GAME_CONFIG.finalGrid[2][colIdx];

        const seq = [];
        for (let row = 0; row < 3; row += 1) {
          seq.push(GAME_CONFIG.initialGrid[row][colIdx]);
        }
        for (let i = 0; i < fillerCount; i += 1) {
          seq.push(randomKey(i === fillerCount - 1 ? "seven" : null));
        }
        seq.push(finalTop, finalMid, finalBot);

        strip.style.transition = "none";
        strip.style.transform = "translateY(0)";
        strip.innerHTML = "";
        seq.forEach((key) => strip.appendChild(buildCell(key, false)));

        const targetOffset = (seq.length - 3) * h;
        const duration = GAME_CONFIG.spinDurationsMs[colIdx];

        // Force layout before starting smooth deceleration
        void strip.offsetHeight;
        viewports[colIdx].classList.add("is-spinning");

        requestAnimationFrame(() => {
          strip.style.transition = `transform ${duration}ms cubic-bezier(0.14, 0.84, 0.22, 1)`;
          strip.style.transform = `translateY(-${targetOffset}px)`;
        });

        window.setTimeout(() => {
          viewports[colIdx].classList.remove("is-spinning");
          playTick(240 + colIdx * 95);

          // Highlight the middle winning cell (row index 1 of final 3)
          const cells = strip.querySelectorAll(".reel-cell");
          const winCell = cells[cells.length - 2];
          if (winCell) winCell.classList.add("is-winner");

          finished += 1;
          if (finished === strips.length) {
            resolve();
          }
        }, duration + 40);
      });
    });
  }

  renderInitial();
  return { spin, renderInitial };
}
