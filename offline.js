/* Utileo offline support + lightweight opening motion */
(() => {
  const root = document.documentElement;
  const intro = document.getElementById("ut-boot");
  const status = document.getElementById("ut-network-status");

  const updateNetwork = (event) => {
    const offline = !navigator.onLine;
    root.classList.toggle("is-offline", offline);
    if (status) {
      const shouldShow = offline || event?.type === "online";
      status.hidden = !shouldShow;
      if (shouldShow) {
        status.textContent = offline
          ? "You're offline · showing the saved Utileo experience"
          : "You're back online";
        status.classList.toggle("is-offline", offline);
        if (!offline) window.setTimeout(() => { status.hidden = true; }, 2600);
      }
    }
  };

  window.addEventListener("online", updateNetwork);
  window.addEventListener("offline", updateNetwork);
  updateNetwork();

  if (intro) {
    const finishIntro = () => {
      intro.classList.add("ut-boot--done");
      window.setTimeout(() => intro.remove(), 420);
    };
    window.setTimeout(finishIntro, 1050);
    intro.addEventListener("click", finishIntro, { once: true });
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) finishIntro();
    }, { once: true });
  }

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        /* The site still works online if offline caching is unavailable. */
      });
    }, { once: true });
  }
})();
