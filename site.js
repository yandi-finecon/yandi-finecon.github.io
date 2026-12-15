(() => {
  "use strict";

  const header = document.querySelector(".dy-header");

  // Opening a local directory in a browser shows its files instead of index.html.
  if (location.protocol === "file:") {
    for (const link of header.querySelectorAll('a[href$="/"]')) {
      link.setAttribute("href", link.getAttribute("href") + "index.html");
    }
  }

  // Keep bookmarks from the previous single-page site working.
  function followLegacyLink() {
    const route = location.hash.match(/^#(zh(?:\/|$))?(home|research|teaching|cv)?$/);
    if (!route || location.hash === "") return;
    const language = route[1] ? "zh" : "en";
    const page = route[2] || "home";
    const languageLink = header.querySelector(`[data-language="${language}"]`);
    const pageLink = header.querySelector(`[data-page-link="${page}"]`);
    const destination = new URL(pageLink.getAttribute("href"), languageLink.href);
    destination.search = location.search;
    location.replace(destination.href);
  }

  followLegacyLink();
  window.addEventListener("hashchange", followLegacyLink);

  const cv = document.querySelector(".dy-original");
  if (cv) {
    const preview = cv.querySelector("iframe");
    function loadPreview() {
      if (cv.open && !preview.hasAttribute("src")) {
        preview.src = cv.querySelector("a").href;
      }
    }
    cv.addEventListener("toggle", loadPreview);
    loadPreview();
  }
})();
