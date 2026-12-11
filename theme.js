/* Utileo theme switcher: Light, Dark and animated Aurora */
(() => {
  const button = document.getElementById("themeToggle");
  if (!button) return;
  const root = document.documentElement;
  const themes = ["light", "dark", "aurora"];
  const labels = { light: "Light", dark: "Dark", aurora: "Aurora" };
  const icons = { light: "☼", dark: "☾", aurora: "✦" };
  const getTheme = () => themes.includes(root.dataset.theme) ? root.dataset.theme : "light";
  const paint = () => {
    const theme = getTheme();
    button.dataset.currentTheme = theme;
    button.setAttribute("aria-pressed", String(theme !== "light"));
    button.setAttribute("aria-label", "Current theme: " + labels[theme] + ". Click to switch theme.");
    button.title = "Theme: " + labels[theme] + " · Click to change";
    button.innerHTML = '<span class="theme-toggle-icon" aria-hidden="true">' + icons[theme] + '</span><span class="theme-toggle-label">' + labels[theme] + '</span>';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#171916" : theme === "aurora" ? "#e9eaff" : "#fffdf5";
  };
  button.addEventListener("click", () => {
    const current = getTheme();
    const next = themes[(themes.indexOf(current) + 1) % themes.length];
    if (next === "light") delete root.dataset.theme;
    else root.dataset.theme = next;
    try { localStorage.setItem("utileo-theme", next); } catch (e) { /* Keeps working for this visit. */ }
    paint();
  });
  paint();
})();
