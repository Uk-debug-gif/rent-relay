// Runtime companion to src/responsive.ts (TypeScript source).
const appWindow = window;
const root = document.documentElement;
const body = document.body;
const nav = document.getElementById("mainNav");
const menuButton = document.getElementById("menuBtn");
const compactQuery = window.matchMedia("(max-width: 760px)");
const coarseQuery = window.matchMedia("(hover: none), (pointer: coarse)");

function syncViewport() {
  const height = appWindow.visualViewport?.height ?? window.innerHeight;
  root.style.setProperty("--app-height", `${Math.round(height)}px`);
}

function syncResponsiveMode() {
  body.classList.toggle("is-compact", compactQuery.matches);
  body.classList.toggle("has-coarse-pointer", coarseQuery.matches);
  syncViewport();
}

function closeNavigation() {
  if (!nav || !menuButton) return;
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

document.documentElement.classList.add("js-enhanced");
syncResponsiveMode();
compactQuery.addEventListener?.("change", syncResponsiveMode);
coarseQuery.addEventListener?.("change", syncResponsiveMode);
window.addEventListener("resize", syncViewport, { passive: true });
appWindow.visualViewport?.addEventListener("resize", syncViewport, { passive: true });
appWindow.visualViewport?.addEventListener("scroll", syncViewport, { passive: true });

document.addEventListener("click", event => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (nav?.classList.contains("open") && !target.closest("#mainNav, #menuBtn")) closeNavigation();
  if (target.closest("#mainNav a")) closeNavigation();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeNavigation();
});

window.addEventListener("hashchange", closeNavigation);

document.addEventListener("error", event => {
  const target = event.target;
  if (target instanceof HTMLImageElement) target.classList.add("image-failed");
}, true);
