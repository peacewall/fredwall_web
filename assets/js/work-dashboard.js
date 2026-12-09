// Sidebar toggle on mobile + ring progress animation

const profileToggle = document.getElementById("profile-toggle");
const sidebar = document.getElementById("sidebar");

if (profileToggle && sidebar) {
  profileToggle.hidden = false;
  profileToggle.addEventListener("click", () => {
    const expanded = profileToggle.getAttribute("aria-expanded") === "true";
    profileToggle.setAttribute("aria-expanded", String(!expanded));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && profileToggle.getClientRects().length &&
        profileToggle.getAttribute("aria-expanded") === "true" &&
        (event.target === profileToggle || sidebar.contains(event.target))) {
      profileToggle.setAttribute("aria-expanded", "false");
      profileToggle.focus();
    }
  });

  // The skills section used to sit in the main column. Keep its bookmark usable on mobile.
  const revealSkills = () => {
    if (location.hash === "#skills") profileToggle.setAttribute("aria-expanded", "true");
  };
  revealSkills();
  window.addEventListener("hashchange", revealSkills);
}

const rings = Array.from(document.querySelectorAll(".ring"));
const drawRings = () => {
  for (const ring of rings) {
    const pct = Number(ring.getAttribute("data-pct") || 0);
    const fg = ring.querySelector(".ring__fg");
    if (fg) fg.style.strokeDasharray = `${Math.max(0, Math.min(100, pct))} 100`;
  }
};

if (!rings.length) {
  // Nothing to animate.
} else if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  drawRings();
} else {
  const ringSection = rings[0].closest(".sidebar__section") || rings[0];
  const ringObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      drawRings();
      observer.disconnect();
    });
  }, { threshold: 0.35 });

  ringObserver.observe(ringSection);
}
