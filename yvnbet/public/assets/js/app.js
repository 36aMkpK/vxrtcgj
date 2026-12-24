import { GAME_CONFIG, resolveDestination } from "./config.js";
import { TRANSLATIONS } from "./i18n.js";
import { getBrandLockupMarkup, getSymbolMarkup, preloadSymbols } from "./symbols.js";
import { createConfetti, playWinFanfare } from "./fx.js";
import { createReelEngine } from "./reels.js";
import { createBonusModal } from "./modal.js";

const state = {
  lang: "hy",
  spinsLeft: GAME_CONFIG.maxSpins,
  spinning: false,
  won: false,
};

function populateFloatingFruits(container) {
  const layout = [
    { key: "watermelon", left: "3%", top: "14%", size: 128, dur: 14, delay: -2, rotA: -14, rotB: 8 },
    { key: "cherry", left: "88%", top: "14%", size: 108, dur: 11, delay: -4, rotA: 10, rotB: -12 },
    { key: "grapes", left: "83%", top: "64%", size: 132, dur: 16, delay: -1, rotA: -12, rotB: 10 },
    { key: "lemon", left: "9%", top: "74%", size: 102, dur: 13, delay: -6, rotA: -20, rotB: 5 },
    { key: "star", left: "46%", top: "6%", size: 78, dur: 10, delay: -3, rotA: -8, rotB: 18 },
    { key: "plum", left: "91%", top: "42%", size: 96, dur: 15, delay: -7, rotA: 12, rotB: -14 },
  ];

  container.innerHTML = "";
  layout.forEach((item) => {
    const el = document.createElement("div");
    el.className = "float-item";
    el.style.left = item.left;
    el.style.top = item.top;
    el.style.width = `${item.size}px`;
    el.style.height = `${item.size}px`;
    el.style.setProperty("--dur", `${item.dur}s`);
    el.style.setProperty("--delay", `${item.delay}s`);
    el.style.setProperty("--rot-a", `${item.rotA}deg`);
    el.style.setProperty("--rot-b", `${item.rotB}deg`);
    el.innerHTML = getSymbolMarkup(item.key);
    container.appendChild(el);
  });
}

function applyLanguage(lang) {
  state.lang = TRANSLATIONS[lang] ? lang : "hy";
  const t = TRANSLATIONS[state.lang];
  document.documentElement.lang = state.lang;
  document.title = t.pageTitle;

  document.getElementById("slotBannerText").textContent = t.slotBanner;
  const heroTitle = document.getElementById("heroTitle");
  heroTitle.children[0].textContent = t.heroLine1;
  heroTitle.children[1].textContent = t.heroLine2;

  const spinText = document.getElementById("spinBtnText");
  spinText.textContent = state.spinning ? t.spinningBtn : t.spinBtn;

  document.getElementById("spinsLeftText").innerHTML = t.spinsLeft(state.spinsLeft);
  document.getElementById("disclaimerText").textContent = t.disclaimer;
  document.getElementById("modalHeadline").textContent = t.modalHeadline;
  document.getElementById("modalSub").textContent = t.modalSub;
  document.getElementById("modalRewardNum").textContent = t.modalRewardNum;
  document.getElementById("modalRewardLabel").textContent = t.modalRewardLabel;
  document.getElementById("modalExtraText").textContent = t.modalExtra;
  document.getElementById("step1Text").textContent = t.step1;
  document.getElementById("step2Text").textContent = t.step2;
  document.getElementById("step3Text").textContent = t.step3;
  document.getElementById("modalTerms").textContent = t.modalTerms;

  document.querySelectorAll("[data-i18n='claimCta']").forEach((el) => {
    el.textContent = t.claimCta;
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === state.lang);
  });
}

function redirectToTelegram() {
  const target = resolveDestination();
  if (target && target !== "#") {
    window.open(target, "_blank", "noopener,noreferrer");
  }
}

function init() {
  preloadSymbols();
  populateFloatingFruits(document.getElementById("floatingFruits"));
  document.getElementById("brandArt").innerHTML = getBrandLockupMarkup();
  document.getElementById("modalBadgeIcon").innerHTML = getSymbolMarkup("seven");

  const confetti = createConfetti(document.getElementById("confettiCanvas"));
  const reels = createReelEngine(document.getElementById("reelsGrid"));
  const modal = createBonusModal(
    document.getElementById("bonusModal"),
    document.getElementById("modalCloseBtn"),
  );

  const spinBtn = document.getElementById("spinBtn");
  const slotCabinet = document.getElementById("slotCabinet");
  const winLine = document.getElementById("winLine");
  const winBadge = document.getElementById("winBadge");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll("[data-bonus-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      redirectToTelegram();
    });
  });

  spinBtn.addEventListener("click", async () => {
    if (state.spinning) return;
    if (state.spinsLeft <= 0) {
      if (state.won) modal.open();
      return;
    }

    state.spinning = true;
    state.spinsLeft -= 1;
    spinBtn.disabled = true;
    spinBtn.classList.add("is-spinning");
    applyLanguage(state.lang);

    await reels.spin();

    state.spinning = false;
    state.won = true;
    spinBtn.classList.remove("is-spinning");
    slotCabinet.classList.add("is-win");
    winLine.classList.add("is-active");
    winBadge.classList.add("is-visible");
    applyLanguage(state.lang);

    playWinFanfare();
    confetti.burst(150);

    window.setTimeout(() => {
      modal.open();
    }, GAME_CONFIG.modalDelayMs);
  });

  applyLanguage("hy");
}

init();
