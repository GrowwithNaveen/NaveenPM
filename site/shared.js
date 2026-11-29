// Shared template helpers for the static pages.
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const ext = url => `href="${url}" target="_blank" rel="noopener"`;
const tags = items => items.map(item => `<span class="tag">${item}</span>`).join("");
const pageIntro = (title, summary, links) => `
  <section class="page-intro" aria-labelledby="page-title" data-enter>
    <div class="page-intro-copy">
      <h1 id="page-title">${title}</h1>
      <p class="page-intro-summary">${summary}</p>
    </div>
    <nav class="page-jump" aria-label="On this page">
      ${links.map(([id, label]) => `<a href="#${id}">${label}<span aria-hidden="true">↓</span></a>`).join("")}
    </nav>
  </section>`;
const sec = (id, title, summary, content) => `<section id="${id}"><div class="section-heading"><h2>${title}</h2>${summary ? `<p>${summary}</p>` : ""}</div>${content}</section>`;
