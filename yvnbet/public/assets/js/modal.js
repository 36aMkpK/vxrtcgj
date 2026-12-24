export function createBonusModal(backdropEl, closeBtn) {
  function open() {
    backdropEl.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function close() {
    backdropEl.hidden = true;
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", close);
  backdropEl.addEventListener("click", (event) => {
    if (event.target === backdropEl) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !backdropEl.hidden) close();
  });

  return { open, close };
}
