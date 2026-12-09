// The figures in the HTML also work offline and without JavaScript.
const compactViews = new Intl.NumberFormat("en-US", {
  notation: "compact", maximumFractionDigits: 1, roundingMode: "trunc"
});
const whole = new Intl.NumberFormat("en-US");
async function updateAudience() {
  try {
    const response = await fetch("/assets/data/stats.json", { cache: "no-cache" });
    if (!response.ok) return;
    const stats = await response.json();
    for (const field of document.querySelectorAll("[data-stat]")) {
      const value = field.dataset.stat.split(".").reduce((group, key) => group?.[key], stats);
      if (!Number.isFinite(value) || value <= 0) continue;
      if (field.dataset.format === "milestone") field.textContent = whole.format(value) + "+";
      else if (field.dataset.format === "estimate") field.textContent = "≈" + compactViews.format(value);
      else field.textContent = compactViews.format(value);
    }
  } catch {
    // The published figures are already visible in the page.
  }
}
updateAudience();

const films = document.querySelectorAll(".film video");
for (const film of films) {
  const playButton = film.parentElement.querySelector(".film__play");
  film.controls = false;
  playButton.hidden = false;
  playButton.addEventListener("click", async () => {
    film.controls = true;
    playButton.hidden = true;
    film.focus();
    try {
      await film.play();
    } catch {
      // The native controls remain available for another playback attempt.
    }
  });
  film.addEventListener("play", () => {
    for (const other of films) if (other !== film && !other.paused) other.pause();
  });
}
