/* ==========================================================
   RÉGLAGES DE LECTURE — élèves à besoins particuliers (dys, malvoyants, attention)
   Chargé dans <head> sur toutes les pages (site et applis) : les réglages
   s'appliquent avant l'affichage, puis le panneau se construit à la demande.
   Idée inspirée du panneau « Réglages de lecture » de M. Loquet (EREA Ignace Pleyel).

   Rangement (localStorage, sur l'appareil) :
     "lecture"   police : "" | "lexend" | "lisible" | "verdana" | "arial"
     "taille"    taille du texte en %, de 80 à 200
     "contraste" "fort" ou rien
     "theme"     "dark" | "light" (site seulement)
     "reglages"  { esp, ligne, fond, regle, gras, curseur, focus, calme, voix, profil }
   ========================================================== */
(function(){
  "use strict";
  const H = document.documentElement;
  const APPLI = /\/applis\//.test(location.pathname);
  if (APPLI) H.classList.add("r-appli");

  const LS = {
    get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
    set(k, v){ try { (v === null || v === undefined || v === "") ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch(e){} },
  };
  const DEF = { esp:0, ligne:0, fond:"", regle:"", gras:false, curseur:false, focus:false, calme:false, voix:0.95, profil:"" };
  const lireR = () => { let r = {}; try { r = JSON.parse(LS.get("reglages")) || {}; } catch(e){} return Object.assign({}, DEF, r); };
  let R = lireR();
  const ecrireR = () => {
    const diff = {}; Object.keys(DEF).forEach(k => { if (R[k] !== DEF[k]) diff[k] = R[k]; });
    LS.set("reglages", Object.keys(diff).length ? JSON.stringify(diff) : "");
  };
  const POLICES = ["", "lexend", "lisible", "verdana", "arial"];
  const etat = () => {
    let p = LS.get("lecture") || ""; if (!POLICES.includes(p)) p = "";       // ancienne police retirée (dys)
    const z = Math.min(200, Math.max(80, +LS.get("taille") || 100));
    return { police:p, taille:z, contraste:LS.get("contraste") === "fort", theme:LS.get("theme") || "dark" };
  };

  /* ---------- appliquer (au chargement et à chaque changement) ---------- */
  function appliquer(){
    const s = etat();
    s.police ? (H.dataset.lecture = s.police) : delete H.dataset.lecture;
    s.taille !== 100 ? H.style.setProperty("--taille", s.taille / 100) : H.style.removeProperty("--taille");
    s.contraste ? (H.dataset.contraste = "fort") : delete H.dataset.contraste;
    if (!APPLI) H.dataset.theme = s.theme;
    const attr = (k, v) => v ? (H.dataset[k] = v) : delete H.dataset[k];
    attr("esp", R.esp ? String(R.esp) : ""); attr("ligne", R.ligne ? String(R.ligne) : "");
    attr("fond", !s.contraste && R.fond ? R.fond : "");
    ["gras", "curseur", "focus", "calme"].forEach(k => H.classList.toggle("r-" + k, !!R[k]));
    regle();
    if (panneau) majPanneau();
    document.dispatchEvent(new CustomEvent("reglages-change"));
  }

  /* ---------- règle de lecture (bande qui suit la souris ou le clavier) ---------- */
  let calque = null, yRegle = innerHeight / 2;
  function regle(){
    if (!R.regle){ if (calque) calque.hidden = true; return; }
    if (!calque){
      calque = document.createElement("div");
      calque.className = "r-regle"; calque.setAttribute("aria-hidden", "true");
      calque.innerHTML = '<div class="r-m1"></div><div class="r-bande"></div><div class="r-m2"></div>';
      H.appendChild(calque);   // hors du <body> : la taille du texte (zoom) ne la décale pas
      const bouger = y => { yRegle = y; calque.style.setProperty("--y", y + "px"); };
      addEventListener("pointermove", e => { if (!calque.hidden) bouger(e.clientY); }, { passive:true });
      addEventListener("pointerdown", e => { if (!calque.hidden) bouger(e.clientY); }, { passive:true });
      document.addEventListener("focusin", e => {
        if (calque.hidden || !e.target.getBoundingClientRect) return;
        const r = e.target.getBoundingClientRect(); if (r.height) bouger(r.top + r.height / 2);
      });
      bouger(yRegle);
    }
    calque.hidden = false;
    calque.className = "r-regle " + R.regle;
    calque.style.setProperty("--h", Math.round(42 * etat().taille / 100) + "px");
  }

  /* ---------- profils rapides ---------- */
  const PROFILS = {
    dys:       { nom:"Dys",        ico:"🔤", aide:"police Lexend, espaces, fond crème, règle de lecture",
                 police:"lexend", taille:115, theme:"light", r:{ esp:1, ligne:1, fond:"creme", regle:"regle" } },
    mv:        { nom:"Malvoyant",  ico:"👓", aide:"gros texte, contraste fort, texte épais, gros curseur",
                 police:"lisible", taille:160, contraste:true, theme:"dark", r:{ esp:1, ligne:1, gras:true, curseur:true, focus:true } },
    attention: { nom:"Attention",  ico:"🎯", aide:"masque qui cache le reste, animations calmes",
                 police:"", taille:100, r:{ ligne:1, regle:"masque", calme:true } },
    normal:    { nom:"Normal",     ico:"↺",  aide:"réglages d'origine",
                 police:"", taille:100, r:{} },
  };
  function profil(id){
    const p = PROFILS[id]; if (!p) return;
    R = Object.assign({}, DEF, p.r, { voix:R.voix, profil: id === "normal" ? "" : id });
    LS.set("lecture", p.police); LS.set("taille", p.taille === 100 ? "" : p.taille);
    LS.set("contraste", p.contraste ? "fort" : "");
    if (p.theme && !APPLI) LS.set("theme", p.theme);
    ecrireR(); appliquer();
  }

  /* ---------- panneau ---------- */
  let panneau = null, retour = null;
  const radios = (nom, titre, choix) => `<fieldset class="r-groupe"><legend>${titre}</legend><div class="r-seg">` +
    choix.map(([v, l, st]) => `<label><input type="radio" name="r-${nom}" value="${v}"><span${st ? ` style="${st}"` : ""}>${l}</span></label>`).join("") + `</div></fieldset>`;
  const bascule = (k, l, ex) => `<label class="r-tg"><input type="checkbox" data-r="${k}"><span class="r-sw" aria-hidden="true"></span><span>${l}${ex ? `<small>${ex}</small>` : ""}</span></label>`;

  function construire(){
    panneau = document.createElement("dialog");
    panneau.className = "r-panneau";
    panneau.setAttribute("aria-labelledby", "rTitre");
    panneau.innerHTML = `
      <div class="r-tete"><h2 id="rTitre">Réglages de lecture</h2><button type="button" class="r-fermer" data-r-fermer>✕ Fermer</button></div>
      <div class="r-corps">
        <fieldset class="r-groupe"><legend>⚡ Profils rapides</legend>
          <div class="r-profils">${Object.entries(PROFILS).map(([id, p]) => `<button type="button" data-profil="${id}" aria-pressed="false"><span class="r-pi" aria-hidden="true">${p.ico}</span><b>${p.nom}</b><small>${p.aide}</small></button>`).join("")}</div>
          <p class="r-apercu" aria-hidden="true">Le routeur lit l'adresse IP du paquet et choisit le <b>meilleur chemin</b> dans sa table de routage.</p>
        </fieldset>
        <fieldset class="r-groupe"><legend>🔎 Taille du texte <output class="r-zval">100 %</output></legend>
          <div class="r-ligne"><button type="button" data-z="-10" aria-label="Réduire le texte">A−</button>
          <input type="range" class="r-z" min="80" max="200" step="10" aria-label="Taille du texte">
          <button type="button" data-z="10" aria-label="Agrandir le texte">A+</button></div></fieldset>
        ${radios("police", "🔤 Police d'écriture", [["", "Normale"], ["lexend", "Lexend", "font-family:Lexend,Verdana,sans-serif"], ["lisible", "Atkinson", "font-family:'Atkinson Hyperlegible',sans-serif"], ["verdana", "Verdana", "font-family:Verdana,sans-serif"], ["arial", "Arial", "font-family:Arial,sans-serif"]])}
        <p class="r-note">Lexend aide les élèves dys ; Atkinson a été créée pour les malvoyants.</p>
        ${radios("esp", "↔️ Espace entre les lettres et les mots", [["0", "Normal"], ["1", "Large", "letter-spacing:.05em;word-spacing:.16em"], ["2", "Très large", "letter-spacing:.12em;word-spacing:.3em"]])}
        ${radios("ligne", "↕️ Espace entre les lignes", [["0", "Normal"], ["1", "Large"], ["2", "Très large"]])}
        ${radios("couleur", "🎨 Couleurs", [["dark", '<i class="r-pastille" style="background:#0E1525"></i>Sombre'], ["light", '<i class="r-pastille" style="background:#fff"></i>Clair'], ["creme", '<i class="r-pastille" style="background:#FDF7E6"></i>Crème'], ["bleu", '<i class="r-pastille" style="background:#F1F7FC"></i>Bleu'], ["vert", '<i class="r-pastille" style="background:#F3F9F1"></i>Vert'], ["fort-dark", '<i class="r-pastille" style="background:#000;border-color:#fff"></i>Contraste fort (noir)'], ["fort-light", '<i class="r-pastille" style="background:#fff;border-color:#000"></i>Contraste fort (blanc)']])}
        ${APPLI ? '<p class="r-note">Dans les applis, les couleurs restent celles de l\'appli ; elles changent sur les pages du site.</p>' : ""}
        ${radios("regle", "📏 Règle de lecture", [["", "Non"], ["regle", "Règle (surligneur)"], ["masque", "Masque (cache le reste)"]])}
        <p class="r-note">La bande suit la souris (ou le doigt) : elle aide à ne pas sauter de ligne.</p>
        <fieldset class="r-groupe"><legend>🧰 Autres aides</legend><div class="r-tgs">
          ${bascule("gras", "Texte plus épais")}
          ${bascule("curseur", "Gros curseur de souris")}
          ${bascule("focus", "Repère très visible au clavier", "touche Tab")}
          ${bascule("calme", "Animations calmes", "plus rien ne bouge ni ne clignote")}
        </div>
        <div class="r-ligne r-voix"><label for="rVoix">🗣️ Vitesse de la voix (🔊)</label>
          <select id="rVoix"><option value="0.7">Très lente</option><option value="0.85">Lente</option><option value="0.95">Normale</option><option value="1.1">Rapide</option></select>
          <button type="button" data-r-essai>▶ Essayer</button></div></fieldset>
        <p class="r-note">Ces réglages restent sur cet appareil${APPLI ? "" : " et partent dans « Sauvegarder dans un fichier »"}.</p>
        <button type="button" class="r-raz" data-profil="normal">↺ Tout remettre comme au début</button>
      </div>`;
    H.appendChild(panneau);   // hors du <body> zoomé : le panneau gère sa propre taille (reglages.css)

    panneau.addEventListener("click", e => {
      if (e.target === panneau || e.target.closest("[data-r-fermer]")) return fermer();   // clic sur le fond
      const p = e.target.closest("[data-profil]"); if (p) return profil(p.dataset.profil);
      const z = e.target.closest("[data-z]"); if (z) return taille(etat().taille + +z.dataset.z);
      if (e.target.closest("[data-r-essai]")) essaiVoix();
    });
    panneau.addEventListener("input", e => { if (e.target.classList.contains("r-z")) taille(+e.target.value); });
    panneau.addEventListener("change", e => {
      const t = e.target;
      if (t.name === "r-police") LS.set("lecture", t.value);
      else if (t.name === "r-esp" || t.name === "r-ligne") R[t.name.slice(2)] = +t.value;
      else if (t.name === "r-regle") R.regle = t.value;
      else if (t.name === "r-couleur") couleur(t.value);
      else if (t.dataset.r) R[t.dataset.r] = t.checked;
      else if (t.id === "rVoix"){ R.voix = +t.value; ecrireR(); return; }
      else return;
      R.profil = ""; ecrireR(); appliquer();
    });
    panneau.addEventListener("close", () => { if (retour) retour.focus(); });
  }
  function taille(z){
    z = Math.min(200, Math.max(80, Math.round(z / 10) * 10));
    LS.set("taille", z === 100 ? "" : z); R.profil = ""; ecrireR(); appliquer();
  }
  function couleur(v){
    const [fort, th] = v.startsWith("fort-") ? [true, v.slice(5)] : [false, v];
    const fond = ["creme", "bleu", "vert"].includes(th) ? th : "";
    LS.set("contraste", fort ? "fort" : "");
    if (!APPLI) LS.set("theme", fond ? "light" : th);
    R.fond = fond;
  }
  function essaiVoix(){
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance("Voici la vitesse de lecture choisie. Le routeur choisit le meilleur chemin.");
    u.lang = "fr-FR"; u.rate = R.voix;
    const v = speechSynthesis.getVoices().find(x => /^fr/i.test(x.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  function majPanneau(){
    const s = etat(), q = sel => panneau.querySelector(sel);
    const coche = (nom, v) => { const r = q(`input[name="r-${nom}"][value="${v}"]`); if (r) r.checked = true; };
    coche("police", s.police); coche("esp", R.esp); coche("ligne", R.ligne); coche("regle", R.regle);
    coche("couleur", s.contraste ? "fort-" + (s.theme === "light" ? "light" : "dark") : (R.fond && s.theme === "light" ? R.fond : s.theme));
    panneau.querySelectorAll("[data-r]").forEach(c => c.checked = !!R[c.dataset.r]);
    panneau.querySelectorAll(".r-profils [data-profil]").forEach(b => b.setAttribute("aria-pressed", R.profil === b.dataset.profil));
    q(".r-z").value = s.taille; q(".r-zval").textContent = s.taille + " %";
    q('[data-z="-10"]').disabled = s.taille <= 80; q('[data-z="10"]').disabled = s.taille >= 200;
    q("#rVoix").value = String(R.voix);
  }
  function ouvrir(depuis){
    if (!panneau) construire();
    retour = depuis || document.activeElement;
    majPanneau();
    if (!panneau.open) panneau.showModal();
    const actif = panneau.querySelector('.r-profils [aria-pressed="true"]') || panneau.querySelector(".r-profils button");
    if (actif) actif.focus();
  }
  function fermer(){ if (panneau && panneau.open) panneau.close(); }

  /* ---------- dans les applis : un bouton « Aa » flottant ---------- */
  function boutonAppli(){
    if (!APPLI || document.querySelector(".lecture-btn, .r-flottant")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "r-flottant noprint no-print";
    b.setAttribute("aria-label", "Réglages de lecture"); b.title = "Réglages de lecture";
    b.innerHTML = '<span aria-hidden="true">Aa</span>';
    b.onclick = () => ouvrir(b);
    document.body.appendChild(b);
  }

  appliquer();
  document.addEventListener("DOMContentLoaded", () => { boutonAppli(); regle(); });
  /* une autre page (ou une sauvegarde reprise) a changé les réglages */
  addEventListener("storage", e => { if (["lecture", "taille", "contraste", "theme", "reglages"].includes(e.key)){ R = lireR(); appliquer(); } });

  window.Reglages = { ouvrir, fermer, appliquer: () => { R = lireR(); appliquer(); }, voix: () => R.voix };
})();
