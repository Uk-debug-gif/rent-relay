/* Utileo theme switcher: remembers the visitor's light/dark choice */
(() => {
  const button = document.getElementById("themeToggle");
  if (!button) return;
  const root = document.documentElement;
  const readTheme = () => root.dataset.theme === "dark" ? "dark" : "light";
  const paintButton = () => {
    const dark = readTheme() === "dark";
    button.setAttribute("aria-pressed", String(dark));
    button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    button.innerHTML = dark
      ? '<span aria-hidden="true">☀</span><span class="theme-toggle-label">Light mode</span>'
      : '<span aria-hidden="true">☾</span><span class="theme-toggle-label">Dark mode</span>';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? "#171916" : "#e6b91e";
  };
  button.addEventListener("click", () => {
    const next = readTheme() === "dark" ? "light" : "dark";
    if (next === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;
    try { localStorage.setItem("utileo-theme", next); } catch (e) { /* Theme still works for this visit. */ }
    paintButton();
  });
  paintButton();
})();
