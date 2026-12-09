// The first version of the site linked directly to sections on the homepage.
function followMovedSection() {
  const destinations = {
    "#contact": "/pages/contact.html",
    "#contactForm": "/pages/contact.html#contactForm",
    "#watch": "/pages/content.html#watch"
  };
  const destination = destinations[window.location.hash];
  if (destination) window.location.replace(destination);
}
followMovedSection();
window.addEventListener("hashchange", followMovedSection);
