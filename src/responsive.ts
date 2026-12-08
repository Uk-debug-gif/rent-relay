// Typed source for responsive.js. Keep the runtime file in sync.
type ResponsiveWindow = Window & { visualViewport?: VisualViewport };
const appWindow = window as ResponsiveWindow;
const root = document.documentElement;
const body = document.body;
const nav = document.getElementById("mainNav");
const menuButton = document.getElementById("menuBtn");
const compactQuery = window.matchMedia("(max-width: 760px)");
const coarseQuery = window.matchMedia("(hover: none), (pointer: coarse)");
function syncViewport(): void {
  const height = appWindow.visualViewport?.height ?? window.innerHeight;
  root.style.setProperty("--app-height", `${Math.round(height)}px`);
}
function syncResponsiveMode(): void {
  body.classList.toggle("is-compact", compactQuery.matches);
  body.classList.toggle("has-coarse-pointer", coarseQuery.matches);
  syncViewport();
}
function closeNavigation(): void {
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
document.addEventListener("click", (event: MouseEvent) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (nav?.classList.contains("open") && !target.closest("#mainNav, #menuBtn")) closeNavigation();
  if (target.closest("#mainNav a")) closeNavigation();
});
document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Escape") closeNavigation();
});
window.addEventListener("hashchange", closeNavigation);
document.addEventListener("error", (event: Event) => {
  const target = event.target;
  if (target instanceof HTMLImageElement) target.classList.add("image-failed");
}, true);
