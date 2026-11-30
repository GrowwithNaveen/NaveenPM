const page = document.body.dataset.page;
const links = D.links;
const themeStorageKey = "naveen-portfolio-theme";
const browserTheme = window.matchMedia("(prefers-color-scheme: dark)");
const preferredTheme = () => browserTheme.matches ? "noir" : "light";

let manualTheme = null;
try {
  const stored = localStorage.getItem(themeStorageKey);
  if (stored === "light" || stored === "noir") manualTheme = stored;
} catch {}
document.documentElement.dataset.theme = manualTheme ?? preferredTheme();

const mainLinks = [["Work", "projects.html"], ["Blog", links.articles]];
const personalLinks = [["Tenets", "tenets.html"], ["Audiophile", "audiophile.html"]];
const currentPageUrl = page + ".html";
const pageTitle = page === "home" ? "Home" : [...mainLinks, ...personalLinks].find(([, url]) => url === currentPageUrl)?.[0];
if (pageTitle) document.title = "Naveen - " + pageTitle;

const brandMark = `
  <svg aria-hidden="true" focusable="false" width="30" height="30" viewBox="0 0 32 32">
    <path fill="currentColor" d="M4 8.5 15 15V2L28 9.5v14L17 17v13L4 22.5Z"/>
  </svg>`;

const contactPanel = `
<section class="home-section home-split home-contact" id="contact" aria-labelledby="contact-title">
  <h2 id="contact-title">Let’s connect</h2>
  <div>
    <p>Open to collaborations, conversations, and good music recommendations.</p>
    <div class="home-actions">
      <a class="btn contact-linkedin" href="${links.linkedin}">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
      <a class="text-link home-cta" href="${links.email}">Email me <span aria-hidden="true">↗</span></a>
    </div>
  </div>
</section>
`;

const content = page === "home" ? $("#home-content").innerHTML : renderPage();
$("#app").innerHTML = `
  <a class="btn site-skip" href="#main-content">Skip to content</a>
  <header>
    <div class="w">
      <a class="logo header-brand" href="index.html" aria-label="Naveen, Home">
        ${brandMark}
        <span>Naveen</span>
      </a>
      <button class="bt" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav id="nav">
        ${mainLinks.map(([label, url]) => {
          const active = url === currentPageUrl || (page === "project" && url === "projects.html");
          const external = url.startsWith("https://") ? 'target="_blank" rel="noopener"' : "";
          return `<a href="${url}" ${external} ${active ? 'class="on"' : ""}>${label}</a>`;
        }).join("")}
        <details class="nav-dropdown">
          <summary class="${personalLinks.some(([, url]) => url === currentPageUrl) ? "active" : ""}">Personal</summary>
          <div class="dropdown-menu">
            ${personalLinks.map(([label, url]) => `<a href="${url}" ${url === currentPageUrl ? 'class="on"' : ""}>${label}</a>`).join("")}
          </div>
        </details>
        <details class="connect-dropdown">
          <summary>Let’s connect</summary>
          <div class="dropdown-menu"><a ${ext(links.linkedin)}>LinkedIn ↗</a><a href="${links.email}">Email me ↗</a></div>
        </details>
        <button class="theme-toggle" type="button" aria-pressed="false"><span class="theme-glyph" aria-hidden="true">☾</span><span class="theme-name">Noir</span></button>
      </nav>
    </div>
  </header>
  <main id="main-content" class="w" tabindex="-1">${content}${contactPanel}</main>
  <footer>
    <div class="w"><a class="logo" href="index.html" aria-label="Home">${brandMark}</a><p>© 2026 Imagined by me. Built by Codex. Sprinkled with 💜.</p><a class="btn alt" href="#top">Back to top ↑</a></div>
  </footer>`;

const menuButton = $(".bt");
menuButton.addEventListener("click", () => {
  const open = $("#nav").classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
if (page === "project") initProjectPage();
if (page === "home") {
  const portrait = $(".portrait-button");
  const dialog = $("#portrait-dialog");
  dialog.append($(".portrait-diagram", portrait).cloneNode(true));
  portrait.addEventListener("click", () => dialog.showModal());
}

document.addEventListener("click", event => {
  for (const menu of $$("nav details[open]")) {
    if (!menu.contains(event.target)) menu.open = false;
  }
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const openMenus = $$("nav details[open]");
  const focusedMenu = document.activeElement?.closest("nav details[open]");
  const menu = focusedMenu || openMenus.at(-1);
  if (!menu) return;
  menu.open = false;
  menu.querySelector("summary").focus();
});

const themeButton = $(".theme-toggle");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const noir = theme === "noir";
  themeButton.setAttribute("aria-pressed", String(noir));
  themeButton.setAttribute("aria-label", noir ? "Switch to Light mode" : "Switch to Spider-Noir mode");
  themeButton.title = noir ? "Return to daylight" : "A little Spider-Noir after dark";
  $(".theme-glyph", themeButton).textContent = noir ? "☀️" : "🕷️";
  $(".theme-name", themeButton).textContent = noir ? "Light" : "Noir";

  for (const image of $$(".theme-image")) {
    const src = noir ? image.dataset.imageDark : image.dataset.imageLight;
    if (src && image.getAttribute("src") !== src) image.src = src;
  }
}

applyTheme(document.documentElement.dataset.theme);
browserTheme.addEventListener("change", () => {
  if (manualTheme === null) applyTheme(preferredTheme());
});
themeButton.addEventListener("click", () => {
  manualTheme = document.documentElement.dataset.theme === "noir" ? "light" : "noir";
  try { localStorage.setItem(themeStorageKey, manualTheme); } catch {}
  applyTheme(manualTheme);
});
