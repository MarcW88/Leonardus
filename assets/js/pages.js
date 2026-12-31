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

/* ---------- Formulaire contact (mailto, site statique) ---------- */
function initMailtoForm(form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendForm(e.target, "[Caric'Art] " + e.target.subject.value, "merci.html");
  });
}

/* ---------- Envoi via FormSubmit, mailto en secours ---------- */
function sendForm(form, subject, redirect, extra, mutate) {
  const data = new FormData(form);
  if (mutate) mutate(data, form);
  data.append("_subject", subject);
  data.append("_template", "table");
  data.append("_captcha", "false");
  data.append("_replyto", form.email.value);
  data.append("_autoresponse", "Merci pour votre demande ! Je l ai bien recue et je vous reponds personnellement sous 48 h. — Marc Williame, Caric'Art · www.caricart.be");
  if (extra) data.append("Estimation", extra);
  const btn = form.querySelector('button[type="submit"]');
  if (btn) btn.disabled = true;
  fetch("https://formsubmit.co/ajax/marc.williame@hotmail.com", { method: "POST", body: data })
    .then((r) => { if (r.ok) location.href = redirect; else throw 0; })
    .catch(() => {
      const f = form;
      const body =
        "Nom : " + f.elements["name"].value + "\n" +
        "E-mail : " + f.email.value + "\n\n" +
        (extra ? extra + "\n\n" : "") +
        f.message.value;
      const a = document.createElement("a");
      a.href = "mailto:marc.williame@hotmail.com" + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => { location.href = redirect; }, 250);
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
    price += parseInt(
      form.format.selectedOptions[0].dataset.price || 0, 10
    );
    price += parseInt(
      form.taille.selectedOptions[0].dataset.price || 0, 10
    );
    devis.textContent = price + " €";
    return price;
  }

  form.addEventListener("change", estimate);
  estimate();

  // Aperçu des photos sélectionnées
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
    sendForm(e.target, "[Caric'Art] Demande de caricature personnalisée", "merci.html",
      "Estimation : " + estimate() + " EUR", (data, f) => {
        const lab = {"personnes":"Nombre de personnes","style":"Style","format":"Format","taille":"Taille","message":"Votre projet","photos":"Photos jointes","name":"Nom","email":"E-mail","adresse":"Adresse","ville":"Ville"};
        ["personnes","style","format","taille"].forEach((k) => {
          data.delete(k); data.append(lab[k], f[k].selectedOptions[0].text);
        });
        const files = data.getAll("photos").filter((x) => x && x.size);
        data.delete("photos");
        files.forEach((file) => data.append(lab.photos, file, file.name));
        ["message","name","email","adresse","ville"].forEach((k) => {
          const v = data.get(k); data.delete(k); if (v) data.append(lab[k], v);
        });
      });
  });
}
