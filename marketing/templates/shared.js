// window.MARKETING ({ screens, copy }) is injected per version by generate.mjs
document.addEventListener("DOMContentLoaded", () => {
  const { screens, copy } = window.MARKETING;
  for (const img of document.querySelectorAll("[data-screen]")) img.src = `${screens}/${img.dataset.screen}.png`;
  for (const el of document.querySelectorAll("[data-copy]")) el.innerHTML = copy[el.dataset.copy] ?? "";
});
