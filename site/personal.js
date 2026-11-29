const cardColors = ["blue", "pink", "tan", "lav"];

const cover = ([title, author], index) => `<div><div class="cover ${cardColors[index % cardColors.length]}">${title}</div><small>${author}</small></div>`;

function renderTenets() {
  const groups = D.tenetGroups.map(title => [
    `tenet-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`, title
  ]);
  return pageIntro(
    "Tenets",
    "I use these principles to make decisions and revisit them when experience evolves my mind.",
    groups
  ) + groups.map(([id, title]) => sec(id, title, "", `
    <div class="tenet-list">
      ${D.pillars.filter(p => p.group === title).map(p => `
        <article class="tenet">
          <h3>${p.t}</h3>
          <p>${p.d}</p>
        </article>`).join("")}
    </div>`
  )).join("") + `
    <aside class="tenet-question box tan">
      <span class="eyebrow">The 80/20 rule</span>
      <p>${D.tenetQuestion}</p>
    </aside>`;
}

function renderAudiophile() {
  const listening = ["listening", "Listening preferences"];
  const artists = ["artists", "Artists I return to"];
  const rigs = ["current-rigs", "Current rigs"];
  const gear = ["gear", "Gear I’ve tried"];
  const music = ["music", "Music tracks"];
  return pageIntro("Audiophile", D.audio.intro, [listening, artists, rigs, gear, music])
    + sec(...listening, "", `<p class="listening-notes">${D.audio.sound}</p>`)
    + sec(...artists, "", `
      <ul class="audio-chips" role="list">${D.audio.artists.map(artist => `<li>${artist}</li>`).join("")}</ul>`)
    + sec(...rigs, "Listening preference · Desktop &gt; Headphones &gt; IEMs", `
      <div class="audio-rigs">
        ${D.audio.rigs.map((rig, i) => `
          <article class="box rig-card ${cardColors[i % cardColors.length]}">
            <div class="rig-heading"><span class="rig-icon" aria-hidden="true">${rig.icon}</span><h3>${rig.title}</h3></div>
            <div class="rig-chain">${rig.chain.map(([label, detail]) => `
              <div class="rig-step"><span class="eyebrow">${label}</span><p>${detail}</p></div>`).join("")}</div>
            ${rig.note ? `<p class="rig-note">${rig.note}</p>` : ""}
            ${rig.toTry?.length ? `<p class="rig-note audio-audition-note">
              I’d like to try the ${rig.toTry.join(" and ")}.
              If you have either pair, feel free to <a href="#contact">get in touch</a>.
            </p>` : ""}
          </article>`).join("")}
      </div>`)
    + sec(...gear, "", `
      <div class="audio-gear-grid">
        ${D.audio.gear.map(group => `
          <article class="box gear-card">
            <h3>${group.title}</h3>
            <div class="gear-list">${group.items.map(([name, status]) => `
              <span class="gear-item${status ? " has-status" : ""}">${name}${status ? `<small>${status}</small>` : ""}</span>`).join("")}</div>
          </article>`).join("")}
      </div>`)
    + sec(...music, "", `<p>${D.audio.musicNote}</p>`);
}

function renderBookshelf() {
  return `<div class="box hd blue"><div><small>My library</small><h1>Bookshelf</h1><p>Books I’m reading and writing about.</p></div></div>` +
`<section><h2>Currently reading</h2><br><div class="g shelf">${D.shelf.reading.map(cover).join("")}</div></section>${D.shelf.fav.length?`<section><h2>Favorites</h2><br><div class="g shelf">${D.shelf.fav.map(cover).join("")}</div></section>`:""}<div class="box cta tan"><p>See what I’m writing about.</p><div class="row"><a class="btn" ${ext(D.links.articles)}>Read on LinkedIn ↗</a></div></div>`;
}
 
const renderPage = {
  tenets: renderTenets,
  audiophile: renderAudiophile,
  bookshelf: renderBookshelf
}[document.body.dataset.page];
