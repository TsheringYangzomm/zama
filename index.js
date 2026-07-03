const siteHeader = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const menuLinks = document.querySelectorAll(".site-nav a, .header-actions a");

function setMenuState(isOpen) {
  if (!siteHeader || !navToggle) return;

  siteHeader.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

if (siteHeader && navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
  });

  menuLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });
}
