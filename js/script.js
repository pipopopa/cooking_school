const menuButton = document.querySelector(".menu-button");
const drawer = document.querySelector(".drawer");
const drawerOverlay = document.querySelector(".drawer-overlay");
const drawerLinks = document.querySelectorAll(".drawer a");
const header = document.querySelector(".header");
const backToTop = document.querySelector(".back-to-top");

function setMenu(open) {
  menuButton.classList.toggle("is-open", open);
  drawer.classList.toggle("is-open", open);
  drawerOverlay.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  drawer.setAttribute("aria-hidden", String(!open));
  menuButton.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
}

menuButton.addEventListener("click", () => setMenu(!drawer.classList.contains("is-open")));
drawerOverlay.addEventListener("click", () => setMenu(false));
drawerLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });

document.querySelectorAll(".accordion__button").forEach((button) => {
  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    document.querySelectorAll(".accordion__button").forEach((otherButton) => {
      otherButton.setAttribute("aria-expanded", "false");
      otherButton.nextElementSibling.style.maxHeight = null;
    });
    if (!isOpen) {
      button.setAttribute("aria-expanded", "true");
      const panel = button.nextElementSibling;
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});

function updateScrollUI() {
  header.classList.toggle("is-scrolled", window.scrollY > 80);
  backToTop.classList.toggle("is-visible", window.scrollY > 500);
}
window.addEventListener("scroll", updateScrollUI, { passive:true });
updateScrollUI();
