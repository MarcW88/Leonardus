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

  const order = document.getElementById("order-form");
  if (order) initOrderForm(order);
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
  // regrouper : verticales d'abord, horizontales ensemble à la fin
  const sorted = [...items].sort((a, b) => (a.wide ? 1 : 0) - (b.wide ? 1 : 0));
  container.innerHTML = sorted
    .map(
      (w) => `
      <article class="work-card${w.wide ? " wide" : ""}">
        <a class="frame" href="${w.file}" target="_blank" rel="noopener" title="Cliquer pour agrandir — ${w.title}">
          <img src="${w.file}" alt="${w.title} — ${CATEGORIES[w.category] || "caricature"}" loading="lazy">
        </a>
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
        .map((url) => {
          const id = (url.match(/\/(?:reel|p|reels)\/([^/?]+)/) || [])[1];
          return id
            ? `
        <div class="insta-card">
          <iframe src="https://www.instagram.com/reel/${id}/embed" allowfullscreen scrolling="no" frameborder="0" title="Vidéo Instagram"></iframe>
          <p class="image-caption"><a href="${url}" target="_blank" rel="noopener">Voir sur Instagram ↗</a></p>
        </div>`
            : "";
        })
        .join("");
  });
}

/* ---------- Formulaires : envoi via la fonction serverless ---------- */
const MAIL_API = "https://caricart.vercel.app/api/send";

function fileToB64(file) {
  return new Promise((ok, ko) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result).split(",")[1]);
    r.onerror = ko;
    r.readAsDataURL(file);
  });
}

function sendForm(form, subject, redirect, extra, labels) {
  const fields = {};
  for (const el of form.elements) {
    if (!el.name || el.type === "file" || el.type === "submit" || el.type === "button") continue;
    fields[(labels && labels[el.name]) || el.name] =
      el.tagName === "SELECT" ? el.selectedOptions[0].text : el.value;
  }
  if (extra) fields["Estimation"] = extra;
  const btn = form.querySelector('button[type="submit"]');
  if (btn) btn.disabled = true;
  const fileInput = form.querySelector('input[type="file"]');
  (async () => {
    const atts = [];
    if (fileInput && fileInput.files.length) {
      let total = 0, skipped = 0;
      for (const f of [...fileInput.files].slice(0, 6)) {
        total += f.size;
        if (total > 3500000) { skipped++; continue; }
        atts.push({ name: f.name, b64: await fileToB64(f) });
      }
      fields[(labels && labels.photos) || "Photos"] =
        atts.length + " photo(s) jointe(s) à ce message" + (skipped ? " — photo(s) jointe(s) — les autres par e-mail si besoin" : "");
    }
    const r = await fetch(MAIL_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject: "[Caric'Art] " + subject,
        lang: document.documentElement.lang,
        fields, attachments: atts,
      }),
    });
    if (!r.ok) throw 0;
    location.href = redirect;
  })().catch(() => {
    const body = Object.entries(fields).map(([k, v]) => k + " : " + v).join("\n");
    const a = document.createElement("a");
    a.href = "mailto:marc.williame@hotmail.com" + "?subject=" +
      encodeURIComponent("[Caric'Art] " + subject) + "&body=" + encodeURIComponent(body);
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => { location.href = redirect; }, 250);
  });
}

/* ---------- Formulaire contact ---------- */
function initMailtoForm(form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendForm(e.target, e.target.subject.value, "merci.html", null, {"name":"Nom","email":"E-mail","subject":"Votre demande","message":"Votre message","personnes":"Nombre de personnes","style":"Style","format":"Format","taille":"Taille","adresse":"Adresse","ville":"Ville","photos":"Photos"});
  });
}

/* ---------- Formulaire de commande + estimation ---------- */
const PRIX_BASE = 90, PRIX_PERSONNE = 60, PRIX_COULEUR = 30;

function initOrderForm(form) {
  const devis = document.getElementById("devis");

  function estimate() {
    const p = parseInt(form.personnes.value, 10) || 1;
    let price = PRIX_BASE + PRIX_PERSONNE * (p - 1);
    if (form.style.value === "couleur") price += PRIX_COULEUR;
    price += parseInt(form.format.selectedOptions[0].dataset.price || 0, 10);
    price += parseInt(form.taille.selectedOptions[0].dataset.price || 0, 10);
    devis.textContent = price + " €";
    return price;
  }

  form.addEventListener("change", estimate);
  estimate();

  const fileInput = form.querySelector('input[type="file"]');
  const preview = document.getElementById("photo-preview");
  if (fileInput && preview) {
    fileInput.addEventListener("change", () => {
      preview.innerHTML = "";
      [...fileInput.files].slice(0, 8).forEach((f) => {
        const img = document.createElement("img");
        img.src = URL.createObjectURL(f);
        img.alt = f.name;
        preview.appendChild(img);
      });
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendForm(e.target, "Demande de caricature personnalisée", "merci.html",
      estimate() + " EUR", {"name":"Nom","email":"E-mail","subject":"Votre demande","message":"Votre message","personnes":"Nombre de personnes","style":"Style","format":"Format","taille":"Taille","adresse":"Adresse","ville":"Ville","photos":"Photos"});
  });
}
