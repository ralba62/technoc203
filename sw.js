/* ==========================================================
   Mode hors connexion de TechnoC203
   - Avec Internet : chaque page, image ou fiche est chargée normalement
     puis gardée sur l'appareil (la version la plus récente est toujours utilisée).
   - Sans Internet : on affiche la copie gardée. Les pages principales sont
     mises de côté dès la première visite ; une fiche PDF l'est quand l'élève l'a ouverte une fois.
   Changer VERSION vide l'ancienne réserve chez tous les élèves.
   ========================================================== */
const VERSION = "technoc203-v3";
const ESSENTIEL = [
  "./", "index.html", "chapitre.html", "cahier.html", "glossaire.html", "connaissances.html",
  "dnb.html", "logiciels.html", "concours.html", "recherche.html", "mentions-legales.html",
  "assets/css/style.css", "assets/css/cahier.css", "assets/css/polices.css",
  "assets/css/reglages.css", "assets/js/reglages.js", "assets/js/pont-elea.js",
  "assets/js/site.js", "assets/js/cahier.js", "assets/js/verrou.js",
  "assets/js/data/chapitres/liste.js", "assets/js/data/chapitres/chap1.js", "assets/js/data/chapitres/chap2.js",
  "assets/js/data/chapitres/projet-br.js", "assets/js/data/visibilite.js", "assets/js/data/semaine.js",
  "assets/js/data/cahier.js", "assets/js/data/connaissances.js", "assets/js/data/glossaire.js",
  "assets/js/data/dnb.js", "assets/js/data/logiciels.js", "assets/js/data/concours.js", "assets/js/data/corrections.js", "assets/js/data/corrections-ouvertes.js", "assets/js/data/distance.js", "assets/js/data/etapes.js",
  "assets/img/icones/icone-192.png",
  // polices du site
   "assets/fonts/atkinson-hyperlegible-502071.woff2",   "assets/fonts/atkinson-hyperlegible-dc4fa2.woff2",   "assets/fonts/lexend-400.woff2",   "assets/fonts/lexend-700.woff2",   "assets/fonts/audiowide-21aea1.woff2",   "assets/fonts/inter-1ab1ad.woff2",   "assets/fonts/jetbrains-mono-1cd702.woff2",   "assets/fonts/patrick-hand-f8005c.woff2",   "assets/fonts/space-grotesk-a57c94.woff2",
];

// l'adresse sans « ?v=… » : une seule copie par fichier, même après une mise à jour du site
const cle = url => { const u = new URL(url); u.search = ""; u.hash = ""; return u.href; };

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(ESSENTIEL.map(async f => {
      try { const r = await fetch(f, { cache: "reload" }); if (r.ok) await c.put(cle(new URL(f, self.registration.scope).href), r); } catch (err) {}
    }));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;   // seulement ce site
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    try {
      const r = await fetch(req);
      if (r.ok && r.type === "basic") c.put(cle(req.url), r.clone());
      return r;
    } catch (err) {
      const copie = await c.match(cle(req.url));
      if (copie) return copie;
      if (req.mode === "navigate") return (await c.match(cle(new URL("index.html", self.registration.scope).href))) || Response.error();
      return Response.error();
    }
  })());
});
