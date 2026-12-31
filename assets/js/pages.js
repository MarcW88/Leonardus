/* ============================================================
   Caric'Art — script des pages secondaires (aucun popup/lightbox)
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initStatusBanner();
  initYear();

  const gallery = document.querySelector("[data-gallery]");
  if (gallery) initGallery(gallery);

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
function initGallery(container) {
  const mode = container.dataset.gallery || "all";
  let items = WORKS;
  if (mode === "forsale") {
    items = items.filter((w) => w.forSale);
  } else if (mode !== "all") {
    items = items.filter((w) => w.category === mode);
  }

  const filterBar = document.querySelector("[data-filters]");
  if (filterBar && mode === "all") {
    const cats = [...new Set(items.map((w) => w.category))];
    filterBar.innerHTML =
      `<button class="filter-btn active" data-cat="all">Tout voir</button>` +
      cats
        .map(
          (c) =>
            `<button class="filter-btn" data-cat="${c}">${CATEGORIES[c] || c}</button>`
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
      const shown = cat === "all" ? items : items.filter((w) => w.category === cat);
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
