(() => {
  "use strict";

  const site = document.getElementById("di-yan-academic");
  const nav = site.querySelector(".dy-nav");
  const links = [...nav.querySelectorAll("[data-page-link]")];
  const pages = new Set(links.map(link => link.dataset.pageLink));
  const languageButtons = site.querySelectorAll("[data-language]");
  const sections = [...site.querySelectorAll("[data-on]")].map(element => ({
    element,
    pages: element.dataset.on.split(" ")
  }));
  const translations = [...site.querySelectorAll("[data-zh]")].map(element => ({
    element,
    en: element.textContent,
    zh: element.dataset.zh
  }));

  const cvDetails = site.querySelector(".dy-original");
  const cvLinks = [...cvDetails.querySelectorAll("[data-cv-language]")];
  const cvDocument = document.getElementById("cv-document");

  function routeHash(page, language) {
    return "#" + (language === "zh" ? "zh/" : "") + page;
  }

  function readRoute() {
    const [first, second] = window.location.hash.slice(1).split("/");
    const language = first === "zh" ? "zh" : "en";
    const requested = first === "zh" ? second : first;
    return { page: pages.has(requested) ? requested : "home", language };
  }

  function updatePdfPreview() {
    if (!cvDetails.open || site.dataset.page !== "cv") return;
    const link = cvLinks.find(link => !link.hidden);
    const file = link.getAttribute("href");
    if (cvDocument.getAttribute("src") !== file) cvDocument.setAttribute("src", file);
  }

  function render() {
    const { page, language } = readRoute();
    const previousPage = site.dataset.page;
    const chinese = language === "zh";
    site.dataset.page = page;
    site.lang = chinese ? "zh-CN" : "en";
    document.documentElement.lang = site.lang;

    for (const entry of translations) entry.element.textContent = entry[language];
    for (const section of sections) section.element.hidden = !section.pages.includes(page);
    for (const link of links) {
      link.setAttribute("href", routeHash(link.dataset.pageLink, language));
      if (link.dataset.pageLink === page) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    for (const button of languageButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    }
    for (const link of cvLinks) link.hidden = link.dataset.cvLanguage !== language;

    const name = chinese ? "闫迪" : "Di Yan";
    site.querySelector(".dy-portrait").alt = name;
    site.querySelector(".dy-profile").setAttribute("aria-label", name);
    nav.setAttribute("aria-label", chinese ? "主导航" : "Main navigation");
    site.querySelector("#dy-research").setAttribute("aria-label", chinese ? "已发表论文" : "Publications");
    cvDocument.title = chinese ? "闫迪的中文简历" : "Di Yan’s English CV";
    const activePage = nav.querySelector('[aria-current="page"]').textContent;
    const field = chinese ? "金融经济学" : "Financial Economics";
    document.title = page === "home" ? name + " · " + field : activePage + " · " + name;
    updatePdfPreview();
    if (previousPage !== page) window.scrollTo(0, 0);
  }

  for (const button of languageButtons) {
    button.addEventListener("click", () => {
      const { page, language } = readRoute();
      if (button.dataset.language !== language) {
        window.location.hash = routeHash(page, button.dataset.language);
      }
    });
  }
  cvDetails.addEventListener("toggle", updatePdfPreview);
  window.addEventListener("hashchange", render);
  render();
})();
