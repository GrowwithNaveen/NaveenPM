const caseList = items => `<ul class="l">${items.map(item => `<li>${item}</li>`).join("")}</ul>`;

function renderZomatoCase(project) {
  const { org, title, short, tags: projectTags, timeline, story, role, product, flow, results, learning, sourceNote } = project;
  return `
    <p class="back-link"><a href="projects.html">← All projects</a></p>
    <header class="case-hero">
      <div class="case-hero-copy">
        <p class="eyebrow">${org}</p>
        <h1>${title}</h1>
        <p>${short}</p>
        <div class="case-tags">${tags(projectTags)}</div>
      </div>
    </header>
    <div class="case-layout">
      <aside class="case-aside">
        <span class="eyebrow">At a glance</span>
        <p>${org}</p>
        <p><b>Timeline</b><br>${timeline}</p>
        <p>${projectTags.join(" · ")}</p>
        <a class="text-link" href="projects.html">More projects →</a>
      </aside>
      <div class="case-content case-independent-content">
        <section>
          <span class="eyebrow">01 / Context</span><h2>The problem & evidence</h2><p>${story}</p>
        </section>
        <section>
          <span class="eyebrow">02 / Contribution</span><h2>My role & decisions</h2>${caseList(role)}
        </section>
        <section>
          <span class="eyebrow">03 / Product</span><h2>What we built</h2><p>${product}</p>
          <div class="case-flow" aria-label="Product flow">${flow.map((step, i) => `${i ? '<span aria-hidden="true">→</span>' : ""}<b>${step}</b>`).join("")}</div>
        </section>
        <section class="outcome-panel">
          <span class="eyebrow">04 / Outcome</span><h2>Results</h2>${caseList(results)}
        </section>
        <section>
          <span class="eyebrow">05 / Learning</span><h2>What I’d improve next</h2><p>${learning}</p>
        </section>
      </div>
    </div>
    <p class="case-source-note">${sourceNote}</p>${casePresentation(project)}`;
}

function originalProjectPage(project, study) {
  const { title, tags: sourceTags, sections } = study;
  const indexOpen = window.matchMedia("(min-width: 761px)").matches ? "open" : "";
  return `
    <p class="back-link"><a href="projects.html">← All projects</a></p>
    <header class="case-hero case-source-hero">
      <p class="eyebrow">${project.org}</p>
      <h1>${title}</h1>
      <div class="case-tags">${tags(sourceTags)}</div>
    </header>
    <div class="case-layout">
      <aside class="case-aside case-source-aside">
        <details class="case-source-index" ${indexOpen}>
          <summary class="eyebrow">On this page</summary>
          <nav aria-label="Case study sections">
            ${sections.map(section => `
              <a href="#${section.id}">${section.title}</a>
              ${(section.subsections ?? []).map(entry => `
                <a class="case-source-index-subsection" href="#${entry.id}">${entry.title}</a>`).join("")}`
            ).join("")}
          </nav>
        </details>
      </aside>
      <div class="case-content case-source-content case-independent-content">
        ${sections.map(section => `
          <section id="${section.id}">
            <h2>${section.title}</h2>
            ${section.html}
          </section>`).join("")}
      </div>
    </div>`;
}
const projectPages = {
"zomato-order-decline":renderZomatoCase,
"supplycopia-srm":srmProjectPage,
"supplycopia-master-data":masterDataProjectPage,
"supplycopia-procurement-analytics":ragProjectPage,
"tooljet-enterprise-pricing":toolJetProjectPage,
"openweaver-component-search":openWeaverProjectPage,
"fitus-gtm":project=>originalProjectPage(project, fitusCase),
"think-thyself":project=>originalProjectPage(project, thinkThyselfCase),
"vehicle-service-booking":project=>originalProjectPage(project, vehicleBookingCase),
"used-books-marketplace":project=>originalProjectPage(project, usedBooksCase)
};

function renderPage() {
  const id = new URLSearchParams(location.search).get("id");
  const project = [...D.projects, ...D.independentProjects].find(entry => entry.id === id);
  if (!project) {
    document.title = "Naveen - Project not found";
    return `<p class="back-link"><a href="projects.html">← All projects</a></p><section class="case-content"><span class="eyebrow">Project not found</span><h1>This case study isn’t available.</h1><p>Choose another project from the work page.</p></section>`;
  }
  document.title = "Naveen - " + project.title;
  return projectPages[project.id](project);
}

function initProjectPage() {
  const preview = $(".case-presentation");
  if (preview) initCasePresentation(preview);
}
