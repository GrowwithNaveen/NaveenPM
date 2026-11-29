function projectImage(project) {
  const src = document.documentElement.dataset.theme === "noir" ? project.imageDark : project.imageLight;
  return `<img class="project-image theme-image" src="${src}" data-image-light="${project.imageLight}" data-image-dark="${project.imageDark}" alt="${project.imageAlt}" loading="lazy" decoding="async">`;
}

const projCard = project => `
  <article class="box card project-card">
    ${projectImage(project)}
    <span class="eyebrow">${project.org}</span>
    <h3><a class="project-card-title" href="project.html?id=${project.id}">${project.title}</a></h3>
    <p>${project.short}</p>
    <div class="project-tags">${tags(project.tags)}</div>
    <div class="project-card-actions">
      <span class="project-read-label" aria-hidden="true">Read case study <span>↗</span></span>
      ${project.winnerUrl ? `
        <span class="winner-tag">🏆 Winner</span>
        <a class="winner-button" href="${project.winnerUrl}" target="_blank" rel="noopener noreferrer">View LinkedIn post ↗</a>
      ` : ""}
    </div>
  </article>`;

function upskillSection(id, title) {
  return sec(id, title, "I keep learning as technology and user needs evolve.", `
    <div class="g g2 upskill-grid">
      ${D.upskill.map(course => `
        <article class="box upskill-card">
          <div class="upskill-heading"><h3>${course.provider}</h3><span>${course.dates}</span></div>
          ${course.programs.map(program => `
            <div class="upskill-program">
              <span class="eyebrow">${program.area}</span>
              <div class="tool-list">${program.items.map(item => `<span>${item}</span>`).join("")}</div>
            </div>`).join("")}
        </article>`).join("")}
    </div>`);
}

function renderPage() {
  const professional = ["professional-work", "Professional case studies"];
  const independent = ["independent-work", "Independent work"];
  const courses = ["upskill", "Courses & certifications"];
  const links = [professional];
  const hasIndependentWork = Boolean(D.independentProjects?.length);
  if (hasIndependentWork) links.push(independent);
  links.push(courses);

  return pageIntro(
    "Selected work",
    `${D.projects.length} case studies from products I helped ship, covering the decisions I made and what changed for users and the business.`,
    links
  ) + sec(...professional, "", `<div class="g g2">${D.projects.map(projCard).join("")}</div>`)
    + (hasIndependentWork ? sec(...independent, "Concepts and exercises from my early days in product management.",
      `<div class="g g2">${D.independentProjects.map(projCard).join("")}</div>`) : "")
    + upskillSection(...courses);
}
