/* ==========================================================
   Technologie 3° — script commun à toutes les pages
   (en-tête, menu, pied de page, thème clair/sombre, outils)
   ========================================================== */

/* ✎ Réglages généraux du site : modifiez ces valeurs */
window.SITE = {
  titre: "TechnoC203",
  sousTitre: "Technologie - 3°",
  enseignant: "R. ALBA",
  etablissement: "Collège Jean Jaurès - Aire sur la Lys",
  anneeScolaire: "2026-2027",
  ent: "https://enthdf.fr",          // ENT des élèves (messagerie pour rendre le travail)
  // dépôt GitHub du site : utilisé par le bouton « Publier en ligne » de la page enseignant
  github: { owner: "ralba62", repo: "technoc203", branch: "main" },
  // mesure d'audience anonyme, sans cookie (goatcounter.com) : code du compte, ou "" pour la désactiver
  goatcounter: "technoc203",
};

/* ---------- Compteur de visites (anonyme, sans cookie) ----------
   Une requête par page vue vers GoatCounter : adresse de la page, titre, site d'origine, largeur d'écran.
   Rien n'est enregistré sur l'appareil. Pas de comptage en local, ni sur la page enseignant,
   ni sur un appareil où la page enseignant a été ouverte (pour ne pas compter le professeur). */
(function compterVisite(){
  const code = window.SITE.goatcounter;
  if (!code || !/github\.io$/.test(location.hostname) || /prof\.html$/.test(location.pathname)) return;
  try { if (localStorage.getItem("stats-off")) return; } catch(e){}
  const c = new URLSearchParams(location.search).get("c");       // chapitre.html?c=chap1 : seul paramètre gardé
  const chemin = location.pathname.replace(/^\/technoc203/, "") + (c ? "?c=" + c : "");
  const ref = document.referrer && !document.referrer.includes(location.host) ? document.referrer : "";
  const q = new URLSearchParams({ p: chemin, t: document.title, r: ref, s: String(screen.width), rnd: Math.random().toString(36).slice(2) });
  const envoyer = () => { new Image().src = `https://${code}.goatcounter.com/count?${q}`; };
  const plusTard = () => setTimeout(envoyer, 800);   // laisse la page écrire son vrai titre (ex. « Chapitre 1 : … »)
  if (document.readyState === "complete") plusTard(); else addEventListener("load", plusTard);
})();

const NAV = [
  { href: "index.html",      label: "Accueil" },
  { href: "chapitre.html",   label: "Chapitres" },
  { href: "cahier.html",     label: "Mon cahier" },
  { href: "glossaire.html",  label: "Glossaire" },
  { href: "dnb.html",        label: "DNB" },
  { href: "logiciels.html",  label: "Logiciels" },
  { href: "concours.html",   label: "Blaise Robotics" },
];

/* ---------- Thème (appliqué au plus tôt pour éviter le flash) ---------- */
(function initTheme(){
  let t = null;
  try { t = localStorage.getItem("theme"); } catch(e){}
  if (!t) t = "dark"; // le site est pensé en sombre ; le bouton permet de passer en clair
  document.documentElement.dataset.theme = t;
  // lecture facilitée : police "" (normale) | "lisible" (Atkinson Hyperlegible) | "verdana" | "arial" ; taille du texte en %
  let l = "", z = ""; try { l = localStorage.getItem("lecture") || ""; z = localStorage.getItem("taille") || ""; } catch(e){}
  if (l === "dys"){ l = ""; try { localStorage.removeItem("lecture"); } catch(e){} }   // ancienne police retirée
  if (l) document.documentElement.dataset.lecture = l;
  if (+z && +z !== 100) document.documentElement.style.setProperty("--taille", +z / 100);
  // contraste renforcé (élèves malvoyants) : "fort" ou rien
  let k = ""; try { k = localStorage.getItem("contraste") || ""; } catch(e){}
  if (k === "fort") document.documentElement.dataset.contraste = "fort";
})();

/* ---------- Outils partagés ---------- */
window.U = {
  esc(s){ return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); },
  /* minuscules sans accents, pour la recherche */
  norm(s){ return String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); },
  /* surligne q dans un texte déjà échappé */
  highlight(text, q){
    const safe = U.esc(text);
    if (!q) return safe;
    const nt = U.norm(safe), nq = U.norm(q);
    let out = "", i = 0, k;
    while ((k = nt.indexOf(nq, i)) !== -1){
      out += safe.slice(i, k) + "<mark>" + safe.slice(k, k + nq.length) + "</mark>";
      i = k + nq.length;
    }
    return out + safe.slice(i);
  },
  $(sel, root = document){ return root.querySelector(sel); },
  $$(sel, root = document){ return [...root.querySelectorAll(sel)]; },
  /* lien externe ou "bientôt" si l'URL est vide */
  linkBtn(url, label = "Ouvrir", cls = "btn small"){
    if (!url) return `<span class="tag soon">Lien à venir</span>`;
    const ext = /^https?:/.test(url);
    return `<a class="${cls}" href="${U.esc(url)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${U.esc(label)}${ext ? " ↗" : ""}</a>`;
  },
  frDate(iso){
    if (!iso) return "";
    const d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString("fr-FR", { day:"numeric", month:"short", year:"numeric" });
  },
};

/* Icônes vectorielles (trait, 24×24) — utilisables dans les données via leur nom */
const I = (d) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
window.ICONS = {
  sun: I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: I('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
  menu: I('<path d="M4 6h16M4 12h16M4 18h16"/>'),
  arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  chip: I('<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'),
  grid: I('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 17.5h7M17.5 14v7"/>'),
  book: I('<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/><path d="m10 8-2 2 2 2M13 8l2 2-2 2"/>'),
  text: I('<path d="M3 18 8 6l5 12M5 14h6"/><path d="M15 11.5a2.5 2.5 0 0 1 5 0V18M20 14h-3a2 2 0 0 0 0 4h3"/>'),
  target: I('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'),
  terminal: I('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>'),
  robot: I('<rect x="4.5" y="8" width="15" height="11" rx="3"/><path d="M12 4.5V8M2.5 12.5v2M21.5 12.5v2M9 16h6"/><circle cx="12" cy="3.5" r="1"/><path d="M9 12.5h.01M15 12.5h.01" stroke-width="3"/>'),
  trophy: I('<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8M9 18h6"/>'),
  lock: I('<rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 15v2"/>'),
  doc: I('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'),
  play: I('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>'),
  link: I('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
  code: I('<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'),
  cube: I('<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/>'),
  image: I('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>'),
  network: I('<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5 6.5 17M12 11.5l5.5 5.5"/>'),
  wrench: I('<path d="M14.5 6.5a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 1 5-5l-2.5 2.5.5 2 2 .5z"/>'),
  flag: I('<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>'),
  maze: I('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 3v9h5M16 8v8h-5M8 16v5"/>'),
  zap: I('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
  mic: I('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  signal: I('<path d="M4.5 9.5a11 11 0 0 1 15 0M7.5 13a6.5 6.5 0 0 1 9 0"/><circle cx="12" cy="17" r="1.3"/>'),
  // pictogramme « étoiles » couramment utilisé pour signaler l'IA
  ia: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 2.5c.4 3.9 2.6 6.1 6.5 6.5-3.9.4-6.1 2.6-6.5 6.5-.4-3.9-2.6-6.1-6.5-6.5 3.9-.4 6.1-2.6 6.5-6.5z"/><path d="M18 13c.25 2.3 1.45 3.5 3.75 3.75-2.3.25-3.5 1.45-3.75 3.75-.25-2.3-1.45-3.5-3.75-3.75 2.3-.25 3.5-1.45 3.75-3.75z"/><path d="M18.5 2c.15 1.3.85 2 2.15 2.15-1.3.15-2 .85-2.15 2.15-.15-1.3-.85-2-2.15-2.15 1.3-.15 2-.85 2.15-2.15z"/></svg>`,
  leaf: I('<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>'),
};
/* logo officiel d'un logiciel (image du site de l'éditeur) ; si l'image ne charge pas,
   on affiche l'icône de secours du site à la place */
U.logo = (url, fallback = "terminal") => `<span class="logo-box${url ? "" : " no-logo"}">${url ? `<img src="${U.esc(url)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('no-logo');this.remove()">` : ""}${ICONS[fallback] || ICONS.terminal}</span>`;
/* renvoie l'icône si le nom existe, sinon le texte tel quel (emoji…) */
U.icon = name => ICONS[name] || U.esc(name || "");
/* icône d'un chapitre : son logo s'il en a un (ex. Blaise Robotics), sinon son icône */
U.chapIcone = ch => ch.logo ? `<div class="card-icon card-logo"><img src="${U.esc(ch.logo)}" alt="" loading="lazy"></div>` : `<div class="card-icon">${U.icon(ch.icone)}</div>`;

/* ---------- En-tête et pied de page ---------- */
function buildChrome(){
  const here = location.pathname.split("/").pop() || "index.html";
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="bar">
      <a class="brand" href="index.html" aria-label="${U.esc(SITE.titre)} — ${U.esc(SITE.sousTitre)}"><span class="brand-logo">${ICONS.chip}</span><span class="brand-txt"><span class="brand-name">Techno<b>C203</b></span><span class="brand-sub">${U.esc(SITE.sousTitre)}</span></span></a>
      <button class="icon-btn menu-btn" aria-label="Ouvrir le menu" aria-expanded="false">${ICONS.menu}</button>
      <nav class="nav" aria-label="Navigation principale">
        ${NAV.map(n => `<a href="${n.href}"${n.href === here ? ' aria-current="page"' : ""}>${n.label}</a>`).join("")}
        <a class="nav-recherche" href="recherche.html"${here === "recherche.html" ? ' aria-current="page"' : ""}>Rechercher</a>
      </nav>
      <a class="icon-btn recherche-btn" href="recherche.html" aria-label="Rechercher sur le site" title="Rechercher sur le site"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></a>
      <div class="lecture-box">
        <button class="icon-btn lecture-btn" type="button" aria-label="Lecture facilitée" aria-haspopup="true" aria-expanded="false" title="Lecture facilitée"><span aria-hidden="true">Aa</span></button>
        <div class="lecture-menu" hidden role="menu">
          <p>Police</p>
          <button type="button" role="menuitemradio" data-lecture="">Normale</button>
          <button type="button" role="menuitemradio" data-lecture="lisible" class="f-lisible">Très lisible (Atkinson)</button>
          <button type="button" role="menuitemradio" data-lecture="verdana" class="f-verdana">Verdana</button>
          <button type="button" role="menuitemradio" data-lecture="arial" class="f-arial">Arial</button>
          <p>Taille du texte</p>
          <div class="taille-row"><button type="button" class="taille-btn" data-taille="-10" aria-label="Réduire le texte">A−</button>
            <span class="taille-val" aria-live="polite">100 %</span>
            <button type="button" class="taille-btn" data-taille="10" aria-label="Agrandir le texte">A+</button></div>
          <button type="button" class="taille-reset" data-taille="0">Taille normale</button>
          <p>Couleurs</p>
          <button type="button" role="menuitemcheckbox" class="contraste-btn">Contraste renforcé</button>
        </div>
      </div>
      <button class="icon-btn theme-btn" aria-label="Changer de thème"></button>
    </div>`;
  document.body.prepend(header);
  (function lecture(){
    const box = header.querySelector(".lecture-box"), btn = box.querySelector(".lecture-btn"), menu = box.querySelector(".lecture-menu");
    const taille = () => { let z = 100; try { z = +localStorage.getItem("taille") || 100; } catch(e){} return z; };
    const maj = () => { const v = document.documentElement.dataset.lecture || "", z = taille();
      menu.querySelectorAll("[data-lecture]").forEach(b => b.setAttribute("aria-checked", b.dataset.lecture === v));
      menu.querySelector(".taille-val").textContent = z + " %";
      menu.querySelector('[data-taille="-10"]').disabled = z <= 80; menu.querySelector('[data-taille="10"]').disabled = z >= 160;
      const fort = document.documentElement.dataset.contraste === "fort";
      menu.querySelector(".contraste-btn").setAttribute("aria-checked", fort);
      btn.classList.toggle("actif", !!v || z !== 100 || fort); };
    const ouvrir = o => { menu.hidden = !o; btn.setAttribute("aria-expanded", o); };
    btn.onclick = e => { e.stopPropagation(); ouvrir(menu.hidden); };
    menu.onclick = e => {
      const t = e.target.closest("[data-taille]");
      if (t){   // agrandir / réduire : le menu reste ouvert pour cliquer plusieurs fois
        const z = +t.dataset.taille ? Math.min(160, Math.max(80, taille() + +t.dataset.taille)) : 100;
        if (z === 100) document.documentElement.style.removeProperty("--taille"); else document.documentElement.style.setProperty("--taille", z / 100);
        try { z === 100 ? localStorage.removeItem("taille") : localStorage.setItem("taille", z); } catch(e){}
        maj(); return;
      }
      if (e.target.closest(".contraste-btn")){   // contraste renforcé : on / off
        const fort = document.documentElement.dataset.contraste !== "fort";
        if (fort) document.documentElement.dataset.contraste = "fort"; else delete document.documentElement.dataset.contraste;
        try { fort ? localStorage.setItem("contraste", "fort") : localStorage.removeItem("contraste"); } catch(e){}
        maj(); return;
      }
      const b = e.target.closest("[data-lecture]"); if (!b) return;
      const v = b.dataset.lecture;
      if (v) document.documentElement.dataset.lecture = v; else delete document.documentElement.dataset.lecture;
      try { v ? localStorage.setItem("lecture", v) : localStorage.removeItem("lecture"); } catch(e){}
      maj(); ouvrir(false);
    };
    document.addEventListener("click", e => { if (!box.contains(e.target)) ouvrir(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") ouvrir(false); });
    maj();
  })();

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="bar">
      <span class="triad-dots" title="Matière · Énergie · Information"><i style="background:var(--matiere)"></i><i style="background:var(--energie)"></i><i style="background:var(--information)"></i>&nbsp; ${U.esc(SITE.titre)} · ${U.esc(SITE.enseignant)} · ${U.esc(SITE.etablissement)}</span>
      <a class="ia-badge" href="https://claude.ai" target="_blank" rel="noopener" title="Ce site a été conçu avec l'aide de Claude, une intelligence artificielle d'Anthropic">${ICONS.ia} Site réalisé avec l'aide de Claude ↗</a>
      <span>année ${U.esc(SITE.anneeScolaire)}</span>
    </div>
    <div class="bar progression-bar">
      <span>💾 Ma progression est enregistrée sur cet appareil.</span>
      <button type="button" class="lien-btn" data-progression="exporter">Sauvegarder dans un fichier</button>
      <label class="lien-btn">Reprendre une sauvegarde<input type="file" accept=".json,application/json" data-progression="importer" hidden></label>
    </div>
    <div class="bar legal-bar">
      <a href="${location.pathname.includes("/applis/") ? "../" : ""}mentions-legales.html">Mentions légales</a>
      <a href="${location.pathname.includes("/applis/") ? "../" : ""}mentions-legales.html#donnees">Données personnelles</a>
    </div>`;
  document.body.append(footer);
  footer.addEventListener("click", e => { if (e.target.closest('[data-progression="exporter"]')) U.progression.exporter(); });
  footer.addEventListener("change", e => { const i = e.target.closest('[data-progression="importer"]'); if (i?.files[0]) U.progression.importer(i.files[0]); i.value = ""; });

  if (U.apercuProf()){
    const bar = document.createElement("div");
    bar.className = "apercu-bar";
    bar.innerHTML = `Aperçu enseignant : vous voyez aussi les chapitres et activités masqués aux élèves. <button type="button">Quitter l'aperçu</button>`;
    bar.querySelector("button").onclick = () => { try { sessionStorage.removeItem("apercu-prof"); } catch(e){} location.reload(); };
    header.after(bar);
  }

  const menuBtn = U.$(".menu-btn", header), nav = U.$(".nav", header);
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });

  const themeBtn = U.$(".theme-btn", header);
  const paint = () => { themeBtn.innerHTML = document.documentElement.dataset.theme === "dark" ? ICONS.sun : ICONS.moon; };
  paint();
  themeBtn.addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch(e){}
    paint();
  });
}

/* Thèmes du programme : libellé + couleur (classe .t1 … .t6) */
window.THEMES = {
  info:    { label: "Informatique & programmation", cls: "t1", icon: "code" },
  energie: { label: "Énergie",                       cls: "t2", icon: "zap" },
  objets:  { label: "Objets & systèmes",             cls: "t3", icon: "robot" },
  matiere: { label: "Matériaux & conception",        cls: "t4", icon: "cube" },
  durable: { label: "Développement durable",         cls: "t5", icon: "leaf" },
  reseau:  { label: "Réseaux & communication",       cls: "t6", icon: "network" },
};
U.themeColor = key => THEMES[key] ? `var(--${THEMES[key].cls})` : "var(--accent)";
U.themeTag = key => {
  const t = THEMES[key];
  return t ? `<span class="tag ${t.cls}">${t.label}</span>` : "";
};

/* ---------- Liens : fichiers, applis et autres sites dans un nouvel onglet ----------
   Les pages du site (chapitre.html, glossaire.html…) restent dans le même onglet. */
U.nouvelOnglet = href => {
  if (!href || href.startsWith("#") || href.startsWith("mailto:")) return false;
  if (/^https?:\/\//i.test(href)) return new URL(href, location.href).origin !== location.origin;
  return /^(\.\/)?(docs|applis|assets)\//.test(href) || /\.(pdf|fls|zip|png|jpe?g|mblock|docx?|odt)(\?|#|$)/i.test(href);
};
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest("a[href]");
  if (a && U.nouvelOnglet(a.getAttribute("href"))){ a.target = "_blank"; a.rel = "noopener"; }
}, true);

/* Chapitres découpés en parties : on reconstruit la liste des activités */
/* ---------- Visibilité : chapitres et activités ouverts au fur et à mesure ----------
   window.VISIBILITE (assets/js/data/visibilite.js) : "visible" | "masque" | "AAAA-MM-JJ"
   L'enseignant peut tout voir en « aperçu enseignant » (activé depuis prof.html). */
U.cleActivite = (chapitreId, titre) => chapitreId + "/" + String(titre).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
U.estOuvert = valeur => {
  if (valeur === undefined || valeur === true || valeur === "visible") return true;
  if (/^\d{4}-\d{2}-\d{2}$/.test(valeur)){
    const d = new Date(); const auj = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return auj >= valeur;
  }
  return false;
};
/* ---------- Sources des documents repris d'autres sites ----------
   Dans les données : source:"ac-bordeaux" sur un lien ou une fiche. */
U.SOURCES = {
  "ac-bordeaux": { nom:"site Technologie collège de l'académie de Bordeaux", court:"académie de Bordeaux",
                   url:"https://ent2d.ac-bordeaux.fr/disciplines/sti-college/2024/06/13/fiches-connaissances/" },
};
U.citerSources = (elements, debut = "Source :") => {
  const cles = [...new Set((elements || []).map(e => e && e.source).filter(k => U.SOURCES[k]))];
  return cles.length ? `<p class="source-doc">${debut} ${cles.map(k => `<a href="${U.esc(U.SOURCES[k].url)}" target="_blank" rel="noopener" title="${U.esc(U.SOURCES[k].nom)}">${U.esc(U.SOURCES[k].court)}</a>`).join(", ")}</p>` : "";
};

/* ---------- Ma progression : une seule sauvegarde pour tout le site ----------
   Seules ces clés partent dans le fichier (jamais les réglages enseignant). */
/* ---------- Quiz de fin de chapitre : meilleur score, gardé sur l'appareil ----------
   { chap1: { meilleur:7, total:8, dernier:6, date:"2026-12-10" } } */
U.quiz = {
  CLE: "quiz-scores",
  tous(){ try { return JSON.parse(localStorage.getItem(this.CLE)) || {}; } catch(e){ return {}; } },
  de(id){ return this.tous()[id] || null; },
  noter(id, points, total){
    const t = this.tous(), av = t[id];
    t[id] = { meilleur: Math.max(points, av?.meilleur ?? 0), total, dernier: points, date: new Date().toISOString().slice(0, 10) };
    try { localStorage.setItem(this.CLE, JSON.stringify(t)); } catch(e){}
    return t[id];
  },
  texte(id){ const s = this.de(id); return s ? `${s.meilleur}/${s.total}` : ""; },
};

U.progression = {
  cles: {
    "activites-faites":   "activités faites",
    "etapes-faites":      "étapes cochées",
    "connaissances-3e":   "connaissances cochées",
    "codes-corrections":  "corrections débloquées",
    "cahier-reponses-v1": "réponses du cahier",
    "mission-mdp-v1":     "Mission mot de passe",
    "theme":              "thème clair ou sombre",
    "lecture":            "réglage de lecture",
    "taille":             "taille du texte",
    "contraste":          "contraste renforcé",
    "quiz-scores":        "scores des quiz",
  },
  exporter(){
    const donnees = {};
    Object.keys(this.cles).forEach(k => { try { const v = localStorage.getItem(k); if (v !== null) donnees[k] = v; } catch(e){} });
    const fichier = { site:"TechnoC203", type:"progression", version:1, date:new Date().toISOString(), donnees };
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(fichier, null, 1)], { type:"application/json" }));
    a.download = `ma-progression-techno-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    const info = this.info(); info.date = Date.now(); info.sig = this.signature(); delete info.plusTard; this.noter(info);
    document.querySelectorAll(".rappel-sauv").forEach(r => r.remove());
  },
  /* ---- rappel : « Tu n'as pas sauvegardé depuis… » ----
     On garde la date de la dernière sauvegarde et une empreinte du travail à ce moment-là.
     Le rappel s'affiche si le travail a changé depuis, et que la dernière sauvegarde a plus de 7 jours
     (ou, sans sauvegarde, que le travail a commencé il y a plus de 3 jours). « Plus tard » le masque 2 jours. */
  info(){ try { return JSON.parse(localStorage.getItem("sauvegarde-info")) || {}; } catch(e){ return {}; } },
  noter(info){ try { localStorage.setItem("sauvegarde-info", JSON.stringify(info)); } catch(e){} },
  signature(){
    let s = ""; ["activites-faites", "etapes-faites", "cahier-reponses-v1"].forEach(k => { try { s += localStorage.getItem(k) || ""; } catch(e){} });
    let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return s.length + ":" + h;
  },
  aDuTravail(){
    const lire = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch(e){ return {}; } };
    const rep = Object.values(lire("cahier-reponses-v1")).filter(v => v !== "" && v !== false && v != null).length;
    return rep >= 3 || Object.values(lire("activites-faites")).some(Boolean);
  },
  rappel(ou){
    if (!ou || !this.aDuTravail()) return;
    const info = this.info(), J = 864e5, now = Date.now();
    if (!info.depuis){ info.depuis = now; this.noter(info); }
    if (info.plusTard && now < info.plusTard) return;
    if (info.sig && info.sig === this.signature()) return;          // rien de nouveau depuis la dernière sauvegarde
    const ref = info.date || info.depuis, jours = Math.floor((now - ref) / J);
    if (info.date ? jours < 7 : jours < 3) return;
    const div = document.createElement("div");
    div.className = "rappel-sauv noprint no-print"; div.setAttribute("role", "status");
    div.innerHTML = `<span class="rs-ico">💾</span><span class="rs-txt"><b>${info.date ? `Ta dernière sauvegarde date de ${jours} jours.` : "Tu n'as jamais sauvegardé ton travail."}</b> Il est enregistré seulement sur cet appareil : garde-le aussi dans un fichier, au cas où.</span>
      <button class="btn small" type="button" data-sauv-maintenant>Sauvegarder maintenant</button><button class="rs-plus-tard" type="button" data-sauv-tard>Plus tard</button>`;
    div.addEventListener("click", e => {
      if (e.target.closest("[data-sauv-maintenant]")) U.progression.exporter();
      if (e.target.closest("[data-sauv-tard]")){ const i = U.progression.info(); i.plusTard = Date.now() + 2 * J; U.progression.noter(i); div.remove(); }
    });
    ou.before(div);
  },
  async importer(f){
    let d;
    try { d = JSON.parse(await f.text()); } catch(e){ alert("Ce fichier n'est pas une sauvegarde TechnoC203."); return; }
    let donnees = null;
    if (d?.site === "TechnoC203" && d.donnees && typeof d.donnees === "object") donnees = d.donnees;
    else if (d?.cahier === "TechnoC203" && typeof d.reponses === "object") donnees = { "cahier-reponses-v1": JSON.stringify(d.reponses) };   // ancienne sauvegarde du cahier
    if (!donnees){ alert("Ce fichier n'est pas une sauvegarde TechnoC203."); return; }
    const presentes = Object.keys(donnees).filter(k => k in this.cles && typeof donnees[k] === "string");
    if (!presentes.length){ alert("Cette sauvegarde est vide."); return; }
    const date = d.date ? ` du ${new Date(d.date).toLocaleDateString("fr-FR")}` : "";
    if (!confirm(`Reprendre la sauvegarde${date} ?\n\nElle contient : ${presentes.map(k => this.cles[k]).join(", ")}.\nCela remplace ces données sur cet appareil.`)) return;
    presentes.forEach(k => { try { localStorage.setItem(k, donnees[k]); } catch(e){} });
    location.reload();
  },
};

U.apercuProf = () => { try { return sessionStorage.getItem("apercu-prof") === "1"; } catch(e){ return false; } };

U.prepChapitres = () => {
  const V = window.VISIBILITE || {};
  (window.CHAPITRES || []).forEach(ch => {
    if (ch.parties) ch.activites = ch.parties.flatMap((p, pi) => p.activites.map((a, ai) => ({ ...a, _partie: pi, _num: ai + 1 })));
    ch._ouvert = U.estOuvert(V[ch.id]);
    ch.activites.forEach(a => { a._cle = U.cleActivite(ch.id, a.titre); a._ouvert = ch._ouvert && U.estOuvert(V[a._cle]); });
  });
  return window.CHAPITRES || [];
};
/* ce que l'élève voit (l'aperçu enseignant montre tout) */
U.chapitresVisibles = () => U.prepChapitres().filter(ch => ch._ouvert || U.apercuProf());
U.activitesVisibles = ch => ch.activites.filter(a => a._ouvert || U.apercuProf());

document.addEventListener("DOMContentLoaded", buildChrome);

/* ---------- Mode hors connexion ---------- */
(function horsConnexion(){
  const racine = new URL("../../", document.currentScript?.src || location.href);   // site.js est dans assets/js/
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol))
    addEventListener("load", () => navigator.serviceWorker.register(new URL("sw.js", racine)).catch(() => {}));
  const bandeau = () => {
    let b = document.getElementById("horsLigne");
    if (navigator.onLine){ b?.remove(); return; }
    if (b || !document.body) return;
    b = document.createElement("div");
    b.id = "horsLigne"; b.className = "hors-ligne"; b.setAttribute("role", "status");
    b.textContent = "Tu es hors connexion : tu vois les pages et les fiches déjà ouvertes sur cet appareil.";
    document.body.prepend(b);
  };
  addEventListener("online", bandeau); addEventListener("offline", bandeau);
  document.addEventListener("DOMContentLoaded", bandeau);
})();

/* ---------- Aide à la lecture : écouter un texte, et les mots du glossaire expliqués ---------- */
U.parole = {
  ok: "speechSynthesis" in window && "SpeechSynthesisUtterance" in window,
  btn: null,
  voix(){
    const v = speechSynthesis.getVoices();
    return v.find(x => /^fr[-_]FR/i.test(x.lang) && /(Amélie|Audrey|Thomas|Google|Marie|Denise)/i.test(x.name)) || v.find(x => /^fr/i.test(x.lang)) || null;
  },
  arreter(){ try { speechSynthesis.cancel(); } catch(e){} if (this.btn) this.btn.classList.remove("en-cours"); this.btn = null; },
  lire(texte, btn){
    const meme = this.btn === btn;
    this.arreter();
    if (meme || !texte) return;          // second clic : on arrête
    const u = new SpeechSynthesisUtterance(texte);
    u.lang = "fr-FR"; u.rate = 0.92;
    const v = this.voix(); if (v) u.voice = v;
    u.onend = u.onerror = () => { if (this.btn === btn) this.arreter(); };
    this.btn = btn; btn.classList.add("en-cours");
    speechSynthesis.speak(u);
  },
};
const IC_HP = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>`;
// ajoute un bouton « écouter » à la fin de chaque élément (une seule fois)
U.ajouterEcoute = (elements) => {
  if (!U.parole.ok) return;
  elements.forEach(el => {
    if (!el || el.querySelector(":scope > .ecoute")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "ecoute no-print noprint"; b.title = "Écouter"; b.setAttribute("aria-label", "Écouter ce texte"); b.innerHTML = IC_HP;
    el.append(b);
  });
};
const texteALire = el => {
  const c = el.cloneNode(true);
  c.querySelectorAll(".ecoute, .glose-bulle, input, textarea, select, button:not(.glose)").forEach(x => x.remove());
  return c.textContent.replace(/\s+/g, " ").trim();
};

// mots du glossaire : un mot souligné (sa première apparition dans chaque zone), sa définition au clic
U.mots = null;
function preparerMots(){
  if (U.mots) return U.mots;
  const echap = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  U.mots = (window.GLOSSAIRE || []).map(m => {
    const base = m.mot.replace(/\s*\(.*\)\s*$/, "").trim();
    if (base.length < 3) return null;
    const motif = echap(base).replace(/['’]/g, "['’]").replace(/[-\s]+/g, "[-\\s]+");
    return { m, cle: m.mot, re: new RegExp(`(?<![\\p{L}\\p{N}])${motif}(?:s|x)?(?![\\p{L}\\p{N}])`, "iu"), long: base.length };
  }).filter(Boolean).sort((a, b) => b.long - a.long);
  return U.mots;
}
U.gloser = (elements, deja = new Set()) => {
  if (!(window.GLOSSAIRE || []).length) return;
  const mots = preparerMots();
  elements.forEach(el => {
    if (!el) return;
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n =>
      n.parentElement.closest("a, button, input, textarea, select, code, .glose, .ecoute") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const noeuds = []; while (tw.nextNode()) noeuds.push(tw.currentNode);
    noeuds.forEach(n => {
      let node = n;
      for (const w of mots){
        if (deja.has(w.cle)) continue;
        const r = w.re.exec(node.nodeValue); if (!r) continue;
        deja.add(w.cle);
        const apres = node.splitText(r.index); const reste = apres.splitText(r[0].length);
        const s = document.createElement("button");
        s.type = "button"; s.className = "glose"; s.dataset.mot = w.cle; s.textContent = apres.nodeValue;
        s.setAttribute("aria-label", `${apres.nodeValue} : voir la définition`);
        apres.replaceWith(s); node = reste;
      }
    });
  });
};
// bulle de définition
document.addEventListener("click", e => {
  const ec = e.target.closest(".ecoute");
  if (ec){ e.preventDefault(); U.parole.lire(texteALire(ec.parentElement), ec); return; }
  const g = e.target.closest(".glose");
  document.querySelectorAll(".glose-bulle").forEach(b => b.remove());
  if (!g) return;
  e.preventDefault();
  const m = (window.GLOSSAIRE || []).find(x => x.mot === g.dataset.mot); if (!m) return;
  const b = document.createElement("div");
  b.className = "glose-bulle"; b.setAttribute("role", "dialog");
  b.innerHTML = `<b>${U.esc(m.mot)}</b><p>${U.esc(m.def)}</p>${m.ex ? `<p class="gb-ex">Exemple : ${U.esc(m.ex)}</p>` : ""}
    <div class="gb-pied">${U.parole.ok ? `<button type="button" class="ecoute-bulle">${IC_HP} Écouter</button>` : ""}<a href="glossaire.html?q=${encodeURIComponent(m.mot)}">Glossaire →</a></div>`;
  document.documentElement.append(b);   // hors du <body> agrandi : la bulle reste sous le mot quelle que soit la taille du texte
  const r = g.getBoundingClientRect(), l = Math.max(8, Math.min(r.left + scrollX, scrollX + innerWidth - b.offsetWidth - 8));
  b.style.left = l + "px"; b.style.top = (r.bottom + scrollY + 6) + "px";
  b.querySelector(".ecoute-bulle")?.addEventListener("click", ev => { ev.stopPropagation(); U.parole.lire(`${m.mot}. ${m.def}`, ev.currentTarget); });
  b.addEventListener("click", ev => { if (!ev.target.closest("a")) ev.stopPropagation(); });
});
document.addEventListener("keydown", e => { if (e.key === "Escape"){ document.querySelectorAll(".glose-bulle").forEach(b => b.remove()); U.parole.arreter(); } });
window.addEventListener("pagehide", () => U.parole.arreter());
