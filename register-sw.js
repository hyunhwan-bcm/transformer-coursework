// Looks for a new version at the start and every time the page comes back into view (a home-screen app is rarely reloaded).
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").then((r) => {
  addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") r.update().catch(() => {}); });
});
