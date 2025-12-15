const LOOK_PAGES = [
  "ryan-roche.html",
  "chloe.html",
  "issey-miyake.html",
  "khaite.html",
  "luisa-spagnoli.html",
  "max-mara.html",
  "gucci.html",
];

function setupShuffle() {
  const button = document.querySelector(".shuffle-button");
  const output = document.querySelector(".shuffle-output");
  if (!button || !output) return;

  button.addEventListener("click", () => {
    const target =
      LOOK_PAGES[Math.floor(Math.random() * LOOK_PAGES.length)];
    output.textContent = "jumping to a random look…";
    window.setTimeout(() => {
      window.location.href = target;
    }, 420);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupShuffle();
});


