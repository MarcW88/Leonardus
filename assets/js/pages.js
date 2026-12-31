/* ============================================================
   Caric'Art — script des pages secondaires (aucun popup/lightbox)
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initStatusBanner();
  initYear();

  const gallery = document.querySelector("[data-gallery]");
  if (gallery) initGallery(gallery);

  initInstagramEmbeds();

  const form = document.getElementById("contact-form-mail");
  if (form) initMailtoForm(form);
});

/* ---------- Bandeau statut des commandes ---------- */
function initStatusBanner() {
  const el = document.getElementById("status-banner");
  if (!el || typeof SITE_CONFIG === "undefined") return;
  const open = SITE_CONFIG.commandesOuvertes;
  el.className = "status-banner " + (open ? "open" : "closed");
  el.innerHTML = open
    ? `${SITE_CONFIG.texteOuvert} <a href="commandes.html">En savoir plus →</a>`
    : SITE_CONFIG.texteFerme;
}

/* ---------- Année ---------- */
function initYear() {
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------- Galerie ---------- */
function inSeries(w, s) {
  return w.series === s || (w.also || []).includes(s);
}

function initGallery(container) {
  const mode = container.dataset.gallery || "all";
  let items = WORKS;
  if (mode === "forsale") {
    items = items.filter((w) => w.forSale);
  } else if (mode === "personnalites") {
    items = items.filter(
      (w) => w.series === "celebrite" || w.series === "earthsworld"
    );
  } else if (mode in SERIES) {
    items = items.filter((w) => inSeries(w, mode));
  } else if (mode !== "all") {
    // catégorie éditoriale : dessins finis uniquement (pas les croquis)
    items = items.filter(
      (w) =>
        w.category === mode &&
        (w.series === "celebrite" || w.series === "earthsworld")
    );
  }

  const filterBar = document.querySelector("[data-filters]");
  if (filterBar && mode === "all") {
    const seriesList = [...new Set(items.map((w) => w.series))];
    filterBar.innerHTML =
      `<button class="filter-btn active" data-cat="all">Tout voir</button>` +
      seriesList
        .map(
          (s) =>
            `<button class="filter-btn" data-cat="${s}">${SERIES[s] || s}</button>`
        )
        .join("");

    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filterBar
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.cat;
      const shown = cat === "all" ? items : items.filter((w) => inSeries(w, cat));
      renderWorks(container, shown);
    });
  }

  if (!items.length) {
    container.innerHTML =
      '<p class="note" style="grid-column:1/-1">Les œuvres de cette section seront dévoilées prochainement.</p>';
    return;
  }
  renderWorks(container, items);
}

function renderWorks(container, items) {
  container.innerHTML = items
    .map(
      (w) => `
      <article class="work-card">
        <div class="frame">
          <img src="${w.file}" alt="${w.title} — ${CATEGORIES[w.category] || "caricature"}" loading="lazy">
        </div>
        <div class="work-meta">
          <div class="work-cat">${CATEGORIES[w.category] || w.category}${w.year ? " · " + w.year : ""}</div>
          <div class="work-title">${w.title}</div>
          ${w.medium ? `<div class="note">${w.medium}</div>` : ""}
          ${w.forSale ? `<span class="work-badge">À vendre${w.price ? " · " + w.price : ""}</span>`
                      : ""}
        </div>
      </article>`
    )
    .join("");
}

/* ---------- Vidéos (Instagram + locales) ---------- */
/* Se règle dans assets/js/config.js (SITE_CONFIG.videos).
   Aucun popup : embeds officiels Instagram et <video> HTML5. */
function initInstagramEmbeds() {
  document.querySelectorAll("[data-videos]").forEach((grid) => {
    const key = grid.dataset.videos;
    const v = (SITE_CONFIG.videos && SITE_CONFIG.videos[key]) || {};
    const posts = (v.instagram || []).filter(Boolean);
    const locals = (v.local || []).filter(Boolean);

    if (!posts.length && !locals.length) {
      grid.innerHTML =
        `<div class="photo-space" style="grid-column:1/-1">
           <strong>Vidéos à venir</strong>
           <p>Les vidéos de l'atelier et des expositions seront intégrées ici.</p>
           <a class="textlink" href="${SITE_CONFIG.instagram}" target="_blank" rel="noopener">Voir @caricart sur Instagram ↗</a>
         </div>`;
      return;
    }

    grid.innerHTML =
      locals
        .map(
          (v) => `
        <div class="insta-card">
          <video src="${v.file}" controls playsinline preload="metadata"></video>
          ${v.title ? `<p class="image-caption">${v.title}</p>` : ""}
        </div>`
        )
        .join("") +
      posts
        .map(
          (url) => `
        <div class="insta-card">
          <blockquote class="instagram-media" data-instgrm-permalink="${url}" data-instgrm-version="14">
            <a href="${url}" target="_blank" rel="noopener">Voir sur Instagram</a>
          </blockquote>
        </div>`
        )
        .join("");

    if (posts.length) {
      const s = document.createElement("script");
      s.src = "https://www.instagram.com/embed.js";
      s.async = true;
      s.onload = () => window.instgrm && window.instgrm.Embeds.process();
      document.body.appendChild(s);
    }
  });
}

/* ---------- Formulaire contact (mailto, site statique) ---------- */
function initMailtoForm(form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const body =
      `Nom : ${f.name.value}\n` +
      `E-mail : ${f.email.value}\n\n` +
      f.message.value;
    location.href =
      "mailto:" + SITE_CONFIG.email +
      "?subject=" + encodeURIComponent("[Caric'Art] " + f.subject.value) +
      "&body=" + encodeURIComponent(body);
  });
}
