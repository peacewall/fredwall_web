const form = document.getElementById("contactForm");
const statusEl = document.getElementById("contactStatus");
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;
  submitButton.disabled = true;
  form.setAttribute("aria-busy", "true");
  statusEl.textContent = "Sending…";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });
    if (response.ok) {
      form.reset();
      statusEl.textContent = "Message sent. I’ll get back to you soon.";
    } else {
      statusEl.textContent = "Your message couldn’t be sent. Please try again or email h@fredwalls.no.";
    }
  } catch {
    statusEl.textContent = "Connection interrupted. Please try again or email h@fredwalls.no.";
  } finally {
    submitButton.disabled = false;
    form.removeAttribute("aria-busy");
  }
});
