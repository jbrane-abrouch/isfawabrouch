/* =========================================================
   main.js — en-tête, pied de page, langues, circuits,
   galerie, formulaire WhatsApp
   ========================================================= */

const ICONES = {
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.9 1.9 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2C18.1 1.3 15.2.1 12 .1 5.5.1.2 5.4.2 11.9c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.7c1.7.9 3.7 1.4 5.6 1.4 6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.4-8.3z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 8H6v4h3v12h5V12h3.6l.4-4h-4V6.3c0-1 .2-1.3 1.1-1.3H18V0h-3.8C10.6 0 9 1.6 9 4.6V8z"/></svg>',
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h20v16H2V4zm10 7L4 6v12h16V6l-8 5z"/></svg>',
  montagne: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 27 12 9l5 8 3-5 10 15z" fill="#c2703d"/><path d="m12 9 3 5-3 1-2-2z" fill="#faf7f2"/><circle cx="24" cy="7" r="3" fill="#3f86b8"/></svg>',
};

/* ---------- Langue ---------- */
let langue = localStorage.getItem("langue") ||
  ((navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en");
if (!TEXTES[langue]) langue = "fr";

const t = (cle) => (TEXTES[langue] && TEXTES[langue][cle]) || TEXTES.fr[cle] || cle;

function lienWhatsApp(message) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message || t("wa.message.general"))}`;
}

function appliquerLangue() {
  document.documentElement.lang = langue;
  document.title = document.body.dataset.titre ? `${t(document.body.dataset.titre)} — ${SITE.nom}` : t("meta.titre");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll(".lang-switch button").forEach((b) => b.classList.toggle("actif", b.dataset.lang === langue));
  document.querySelectorAll("[data-wa]").forEach((a) => { a.href = lienWhatsApp(); });
  document.dispatchEvent(new Event("langue"));
}

/* ---------- En-tête et pied de page (communs à toutes les pages) ---------- */
function construireCadre() {
  const page = document.body.dataset.page;
  const liens = [
    ["index.html", "nav.accueil", "accueil"],
    ["circuits.html", "nav.circuits", "circuits"],
    ["galerie.html", "nav.galerie", "galerie"],
    ["a-propos.html", "nav.apropos", "apropos"],
    ["contact.html", "nav.contact", "contact"],
  ];
  const nav = liens.map(([href, cle, id]) =>
    `<a href="${href}" data-i18n="${cle}" class="${id === page ? "actif" : ""}"></a>`).join("");

  const reseaux = [
    `<a href="${lienWhatsApp()}" data-wa target="_blank" rel="noopener" aria-label="WhatsApp">${ICONES.whatsapp}</a>`,
    SITE.instagram && `<a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONES.instagram}</a>`,
    SITE.facebook && `<a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICONES.facebook}</a>`,
  ].filter(Boolean).join("");

  document.body.insertAdjacentHTML("afterbegin", `
    <header class="header">
      <div class="container">
        <a class="logo" href="index.html">${ICONES.montagne}Isfaw <span>Abrouch</span></a>
        <nav class="nav" id="nav">${nav}</nav>
        <div class="header-actions">
          <div class="lang-switch" role="group" aria-label="Langue / Language">
            <button data-lang="fr">FR</button><button data-lang="en">EN</button>
          </div>
          <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span></button>
        </div>
      </div>
    </header>`);

  document.body.insertAdjacentHTML("beforeend", `
    <div class="motif"></div>
    <footer class="footer">
      <div class="container">
        <div class="grille">
          <div>
            <a class="logo" href="index.html" style="color:#fff">${ICONES.montagne}Isfaw <span>Abrouch</span></a>
            <p style="margin-top:.7rem" data-i18n="footer.texte"></p>
            <div class="reseaux">${reseaux}</div>
          </div>
          <div>
            <h4 data-i18n="footer.liens"></h4>
            <ul>${liens.map(([href, cle]) => `<li><a href="${href}" data-i18n="${cle}"></a></li>`).join("")}</ul>
          </div>
          <div>
            <h4 data-i18n="footer.contact"></h4>
            <ul>
              <li><a href="${lienWhatsApp()}" data-wa target="_blank" rel="noopener">${SITE.telephoneAffiche}</a></li>
              ${SITE.instagram ? `<li><a href="${SITE.instagram}" target="_blank" rel="noopener">${SITE.instagramNom}</a></li>` : ""}
              ${SITE.email ? `<li><a href="mailto:${SITE.email}">${SITE.email}</a></li>` : ""}
            </ul>
          </div>
        </div>
        <p class="copyright">© ${new Date().getFullYear()} ${SITE.nom} — <span data-i18n="footer.droits"></span></p>
      </div>
    </footer>
    <a class="wa-flottant" href="${lienWhatsApp()}" data-wa target="_blank" rel="noopener" aria-label="WhatsApp">${ICONES.whatsapp}</a>`);

  const burger = document.getElementById("burger");
  const menu = document.getElementById("nav");
  burger.addEventListener("click", () => {
    const ouvert = menu.classList.toggle("ouvert");
    burger.classList.toggle("ouvert", ouvert);
    burger.setAttribute("aria-expanded", ouvert);
  });

  document.querySelectorAll(".lang-switch button").forEach((b) =>
    b.addEventListener("click", () => {
      langue = b.dataset.lang;
      localStorage.setItem("langue", langue);
      appliquerLangue();
    }));
}

/* ---------- Image de remplacement si une photo manque ---------- */
document.addEventListener("error", (e) => {
  const img = e.target;
  if (img.tagName === "IMG" && !img.dataset.remplace) {
    img.dataset.remplace = "1";
    img.src = "images/placeholder.svg";
  }
}, true);

/* ---------- Circuits ---------- */
const difficultePoints = (n) =>
  `<span class="difficulte" aria-hidden="true">${[1, 2, 3].map((i) => `<i class="${i <= n ? "plein" : ""}"></i>`).join("")}</span>`;

function carteCircuit(c) {
  const d = c[langue] || c.fr;
  return `
    <article class="carte apparait visible">
      <div class="image">
        <img src="${c.image}" alt="${d.titre}" loading="lazy">
        <span class="badge">${c.jours} ${t("jours")}</span>
      </div>
      <div class="corps">
        <span class="region-nom">${d.region}</span>
        <h3>${d.titre}</h3>
        <p class="resume">${d.resume}</p>
        <div class="infos">
          <span>${difficultePoints(c.difficulte)} ${t("diff." + c.difficulte)}</span>
          <span>⛰ ${c.altitude.toLocaleString(langue)} m</span>
        </div>
        <div class="actions">
          <a class="btn btn-contour" href="circuits.html#${c.id}" data-detail="${c.id}">${t("btn.details")}</a>
          <a class="btn btn-whatsapp" target="_blank" rel="noopener" href="${lienWhatsApp(t("wa.message.circuit") + d.titre)}">${t("btn.reserver")}</a>
        </div>
      </div>
    </article>`;
}

function initCircuits() {
  const liste = document.getElementById("liste-circuits");
  const vedette = document.getElementById("circuits-vedette");
  let filtre = "tous";

  function afficher() {
    if (liste) {
      const choix = CIRCUITS.filter((c) => filtre === "tous" || c.categorie === filtre);
      liste.innerHTML = choix.map(carteCircuit).join("");
    }
    if (vedette) {
      vedette.innerHTML = CIRCUITS_ACCUEIL
        .map((id) => CIRCUITS.find((c) => c.id === id)).filter(Boolean)
        .map(carteCircuit).join("");
    }
  }

  document.querySelectorAll(".filtres button").forEach((b) =>
    b.addEventListener("click", () => {
      filtre = b.dataset.filtre;
      document.querySelectorAll(".filtres button").forEach((x) => x.classList.toggle("actif", x === b));
      afficher();
    }));

  document.addEventListener("langue", afficher);

  // Fenêtre de détail (seulement sur la page circuits)
  const modal = document.getElementById("modal");
  if (!modal) return;

  function ouvrir(id) {
    const c = CIRCUITS.find((x) => x.id === id);
    if (!c) return;
    const d = c[langue] || c.fr;
    modal.querySelector(".modal-boite").innerHTML = `
      <button class="fermer" aria-label="Fermer">×</button>
      <img src="${c.image}" alt="${d.titre}">
      <div class="modal-contenu">
        <span class="region-nom" style="font-family:var(--titre);color:var(--cedre);font-weight:600;text-transform:uppercase;font-size:.8rem">${d.region}</span>
        <h2>${d.titre}</h2>
        <p>${d.resume}</p>
        <div class="infos">
          <span><strong>${t("detail.duree")} :</strong> ${c.jours} ${t("jours")}</span>
          <span><strong>${t("detail.difficulte")} :</strong> ${difficultePoints(c.difficulte)} ${t("diff." + c.difficulte)}</span>
          <span><strong>${t("detail.altitude")} :</strong> ${c.altitude.toLocaleString(langue)} m</span>
          <span><strong>${t("detail.saison")} :</strong> ${d.saison}</span>
        </div>
        <h3>${t("detail.programme")}</h3>
        <ol class="programme">
          ${d.programme.map((p, i) => `<li><strong>${t("jour")} ${i + 1}</strong> — ${p}</li>`).join("")}
        </ol>
        <h3>${t("detail.inclus")}</h3>
        <ul class="liste-coche">${t("detail.inclus.liste").split("|").map((x) => `<li>${x}</li>`).join("")}</ul>
        <p style="margin:1.2rem 0;color:var(--gris)"><em>${t("detail.prix")}</em></p>
        <a class="btn btn-whatsapp" style="width:100%" target="_blank" rel="noopener"
           href="${lienWhatsApp(t("wa.message.circuit") + d.titre)}">${ICONES.whatsapp} ${t("btn.reserver")}</a>
      </div>`;
    modal.classList.add("ouvert");
    modal.dataset.id = id;
    document.body.style.overflow = "hidden";
    modal.querySelector(".fermer").addEventListener("click", fermer);
  }

  function fermer() {
    modal.classList.remove("ouvert");
    delete modal.dataset.id;
    document.body.style.overflow = "";
    history.replaceState(null, "", location.pathname);
  }

  modal.addEventListener("click", (e) => { if (e.target === modal) fermer(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("ouvert")) fermer(); });
  document.addEventListener("click", (e) => {
    const lien = e.target.closest("[data-detail]");
    if (!lien) return;
    e.preventDefault();
    history.replaceState(null, "", "#" + lien.dataset.detail);
    ouvrir(lien.dataset.detail);
  });
  document.addEventListener("langue", () => { if (modal.dataset.id) ouvrir(modal.dataset.id); });

  if (location.hash) ouvrir(location.hash.slice(1));
}

/* ---------- Galerie + lightbox ---------- */
function initGalerie() {
  const grille = document.getElementById("galerie");
  if (!grille) return;
  grille.innerHTML = GALERIE.map((src, i) =>
    `<button data-index="${i}" aria-label="Photo ${i + 1}"><img src="${src}" alt="Photo ${i + 1}" loading="lazy"></button>`).join("");

  const lb = document.getElementById("lightbox");
  const img = lb.querySelector("img");
  let index = 0;
  const montrer = (i) => {
    index = (i + GALERIE.length) % GALERIE.length;
    img.dataset.remplace = "";
    img.src = GALERIE[index];
  };

  grille.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    montrer(+b.dataset.index);
    lb.classList.add("ouvert");
  });
  lb.querySelector(".lb-fermer").addEventListener("click", () => lb.classList.remove("ouvert"));
  lb.querySelector(".lb-prec").addEventListener("click", () => montrer(index - 1));
  lb.querySelector(".lb-suiv").addEventListener("click", () => montrer(index + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("ouvert"); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("ouvert")) return;
    if (e.key === "Escape") lb.classList.remove("ouvert");
    if (e.key === "ArrowLeft") montrer(index - 1);
    if (e.key === "ArrowRight") montrer(index + 1);
  });

  // Glisser le doigt sur mobile
  let debutX = null;
  lb.addEventListener("touchstart", (e) => { debutX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (debutX === null) return;
    const dx = e.changedTouches[0].clientX - debutX;
    if (Math.abs(dx) > 50) montrer(index + (dx < 0 ? 1 : -1));
    debutX = null;
  });
}

/* ---------- Formulaire de contact → WhatsApp ---------- */
function initFormulaire() {
  const form = document.getElementById("form-contact");
  if (!form) return;
  const select = form.querySelector("#f-circuit");

  function remplirChoix() {
    const valeur = select.value;
    select.innerHTML = `<option value="">${t("form.circuit.autre")}</option>` +
      CIRCUITS.map((c) => `<option value="${c.id}">${(c[langue] || c.fr).titre}</option>`).join("");
    select.value = valeur;
  }
  remplirChoix();
  document.addEventListener("langue", remplirChoix);

  const params = new URLSearchParams(location.search);
  if (params.get("circuit")) select.value = params.get("circuit");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const circuit = CIRCUITS.find((c) => c.id === f.get("circuit"));
    const lignes = [
      circuit ? t("wa.message.circuit") + (circuit[langue] || circuit.fr).titre : t("wa.message.general"),
      "",
      `${t("form.msg.nom")} : ${f.get("nom")}`,
      f.get("date") && `${t("form.msg.date")} : ${f.get("date")}`,
      f.get("personnes") && `${t("form.msg.personnes")} : ${f.get("personnes")}`,
      f.get("message") && `\n${f.get("message")}`,
    ].filter((x, i) => i === 1 || x);
    window.open(lienWhatsApp(lignes.join("\n")), "_blank", "noopener");
  });
}

/* ---------- Liens sociaux de la page contact ---------- */
function initCanaux() {
  const zone = document.getElementById("canaux");
  if (!zone) return;
  const canal = (href, couleur, icone, titre, sous) => `
    <a class="canal" href="${href}" target="_blank" rel="noopener">
      <span class="rond" style="background:${couleur}">${icone}</span>
      <span><strong data-i18n="${titre}"></strong><small>${sous}</small></span>
    </a>`;
  zone.innerHTML = [
    canal(lienWhatsApp(), "#25d366", ICONES.whatsapp, "contact.wa", SITE.telephoneAffiche),
    SITE.instagram && canal(SITE.instagram, "linear-gradient(45deg,#f09433,#dc2743,#bc1888)", ICONES.instagram, "contact.insta", SITE.instagramNom),
    SITE.facebook && canal(SITE.facebook, "#1877f2", ICONES.facebook, "contact.fb", "Facebook"),
    SITE.email && canal("mailto:" + SITE.email, "#6e3b22", ICONES.email, "contact.email", SITE.email),
  ].filter(Boolean).join("");
  zone.querySelector(".canal").setAttribute("data-wa", "");
}

/* ---------- Apparition au défilement ---------- */
function initApparition() {
  const obs = new IntersectionObserver((entrees) => entrees.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".apparait:not(.visible)").forEach((el) => obs.observe(el));
}

/* ---------- Démarrage ---------- */
construireCadre();
initCanaux();
initCircuits();
initGalerie();
initFormulaire();
appliquerLangue();
initApparition();
