async function updateWatchAppVersion(element) {
  try {
    const response = await fetch(element.dataset.watchAppMetadata, { cache: "no-cache" });
    if (!response.ok) return;

    const app = await response.json();
    if (app?.id === "heatsuite" && typeof app.version === "string" && app.version.trim()) {
      element.textContent = `v${app.version.trim()}`;
    }
  } catch {
    // The App Loader link still gives readers a way to check the version.
  }
}

document.querySelectorAll("[data-watch-app-metadata]").forEach(updateWatchAppVersion);
