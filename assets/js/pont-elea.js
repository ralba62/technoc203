/* ==========================================================
   PONT ELEA — la progression suit l'élève quand le site est ouvert depuis ELEA
   Le site est affiché dans un paquet SCORM déposé dans un cours ELEA (Moodle).
   Ce paquet (le « lanceur ») range la progression dans le compte ELEA de l'élève.
   Ici, côté site : on envoie la progression au lanceur, et on reprend la sienne
   quand elle est plus récente. Hors d'ELEA, ce fichier ne fait rien.

   Messages échangés (postMessage) :
     site → lanceur : { technoc203:1, action:"pret" }
                      { technoc203:1, action:"sauver", t, d }   d = { clé: valeur, … }
     lanceur → site : { technoc203:1, action:"etat", t, d }     (d vide si rien dans ELEA)
                      { technoc203:1, action:"sauve", ok, taille }
   ========================================================== */
(function(){
  "use strict";
  if (window.parent === window) return;                         // pas dans un cadre : rien à faire

  const ICI_LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const ORIGINE_OK = o => /^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)*\.elea\.apps\.education\.fr$/i.test(o)
                       || (ICI_LOCAL && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(o));   // tests sur l'ordinateur
  // mêmes clés que « Sauvegarder dans un fichier » (site.js) ; liste de secours pour les applis
  const CLES = () => (window.U && U.progression && U.progression.cles) ? Object.keys(U.progression.cles) :
    ["activites-faites", "etapes-faites", "connaissances-3e", "codes-corrections", "cahier-reponses-v1", "mission-mdp-v1",
     "theme", "lecture", "taille", "contraste", "reglages", "quiz-scores"];
  const MAJ = "elea-maj";                                       // date de la progression locale connue d'ELEA

  const lire = k => { try { return localStorage.getItem(k); } catch(e){ return null; } };
  const ecrire = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch(e){} };
  const instantane = () => { const d = {}; CLES().forEach(k => { const v = lire(k); if (v !== null) d[k] = v; }); return d; };

  let elea = null, dernier = null, envoiEnCours = false;
  const envoyer = msg => { if (elea) window.parent.postMessage(Object.assign({ technoc203:1 }, msg), elea); };

  function sauver(force){
    if (!elea) return;
    const d = instantane(), s = JSON.stringify(d);
    if (!force && s === dernier) return;
    dernier = s;
    const t = Date.now(); ecrire(MAJ, String(t));
    envoiEnCours = true;
    envoyer({ action:"sauver", t, d });
  }

  window.addEventListener("message", e => {
    if (e.source !== window.parent || !ORIGINE_OK(e.origin)) return;
    const m = e.data; if (!m || m.technoc203 !== 1) return;
    if (m.action === "etat"){
      const premier = !elea;
      elea = e.origin;
      document.documentElement.dataset.elea = "1";
      majPied();
      const tLocal = +lire(MAJ) || 0;
      const dElea = (m.d && typeof m.d === "object") ? m.d : null;
      // même présentation que instantane() : les clés dans l'ordre de CLES()
      const enOrdre = d => { const o = {}; CLES().forEach(k => { if (d && Object.prototype.hasOwnProperty.call(d, k)) o[k] = String(d[k]); }); return JSON.stringify(o); };
      const sElea = enOrdre(dElea), sLocal = JSON.stringify(instantane());
      if (dElea && m.t > tLocal && sElea !== sLocal){
        // ELEA a une progression plus récente (faite sur un autre poste) : on la reprend
        CLES().forEach(k => ecrire(k, Object.prototype.hasOwnProperty.call(dElea, k) ? String(dElea[k]) : null));
        ecrire(MAJ, String(m.t));
        dernier = sElea;
        let deja = ""; try { deja = sessionStorage.getItem("elea-recharge"); } catch(e){}
        if (premier && deja !== String(m.t)){                     // une seule fois : la page s'affiche avec la progression reprise
          try { sessionStorage.setItem("elea-recharge", String(m.t)); } catch(e){}
          location.reload();
        }
        return;
      }
      if (dElea && m.t > tLocal) ecrire(MAJ, String(m.t));       // déjà identique : on note seulement la date
      dernier = dElea ? sElea : null;                            // ce qu'ELEA a vraiment
      sauver(false);                                             // envoie si le travail d'ici est différent
      if (!window.__ponteleaTimer) window.__ponteleaTimer = setInterval(() => sauver(false), 3000);
    }
    if (m.action === "sauve"){
      envoiEnCours = false;
      if (!m.ok) avertir(m.taille);
    }
  });
  addEventListener("pagehide", () => sauver(false));
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") sauver(false); });

  /* pied de page : la progression part dans ELEA, plus besoin de fichier */
  function majPied(){
    const go = () => {
      const s = document.querySelector(".progression-bar > span");
      if (s) s.textContent = "☁️ Ma progression est enregistrée dans ELEA : je la retrouve sur tous les ordinateurs.";
      document.querySelectorAll(".rappel-sauv").forEach(r => r.remove());
    };
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", go) : go();
  }
  function avertir(taille){
    if (document.querySelector(".elea-alerte")) return;
    const b = document.createElement("div");
    b.className = "elea-alerte"; b.setAttribute("role", "alert");
    b.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:2147482500;padding:12px 16px;border-radius:12px;background:#BD213D;color:#fff;font:600 15px/1.4 system-ui,sans-serif";
    b.textContent = "⚠️ Ta progression est trop grosse pour ELEA (" + taille + " caractères). Elle reste sur cet ordinateur : utilise aussi « Sauvegarder dans un fichier » en bas de page.";
    document.body.appendChild(b);
  }

  // on se présente au lanceur (sans aucune donnée) ; il répond avec ce qu'ELEA a gardé
  window.parent.postMessage({ technoc203:1, action:"pret" }, "*");
})();
