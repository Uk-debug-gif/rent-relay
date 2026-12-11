/* Install Utileo as a Progressive Web App when the browser supports it */
(() => {
  const button = document.getElementById("installApp");
  if (!button) return;
  let installPrompt = null;
  const isStandalone = () =>
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const hide = () => { button.hidden = true; };
  const show = () => { button.hidden = false; };

  if (isStandalone()) hide();
  else show();

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    show();
    button.dataset.installReady = "true";
  });

  button.addEventListener("click", async () => {
    if (isStandalone()) {
      hide();
      return;
    }
    if (!installPrompt) {
      const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const message = isIOS
        ? "To install Utileo on iPhone/iPad: open this page in Safari, tap Share, then choose 'Add to Home Screen'."
        : "To install Utileo, open your browser menu (⋮) and choose 'Install app' or 'Add to Home screen'. If the option is missing, open this site in Chrome or Edge over HTTPS and visit once while online.";
      window.alert(message);
      return;
    }
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    delete button.dataset.installReady;
  });

  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    hide();
    button.dataset.installed = "true";
  });
})();
