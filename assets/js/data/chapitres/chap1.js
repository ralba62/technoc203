/* ==========================================================
   ✎ CHAPITRE — modèle à copier pour un nouveau chapitre
   id         : identifiant court, utilisé dans l'adresse (chapitre.html?c=chap1)
   statut     : "termine" | "en-cours" | "a-venir"
   programme  : étiquette « chap » utilisée dans connaissances.js
                (les connaissances du programme liées s'affichent toutes seules)
   logiciels  : outils à installer ou à ouvrir pour faire le chapitre
                { nom, url, note, icone, logo (adresse de l'icône officielle, facultatif) }
   activites  : pour chaque activité
       docs      : fiches à télécharger [{ label, url }]
       outils    : applis / logiciels à ouvrir [{ label, url }]
       chezMoi   : étapes pour un élève absent (HTML autorisé)
       retenir   : le bilan (affiché après l'activité)
       corrections: [{ label, url }] facultatif — affichées en fin d'activité, repliées
   mots       : mots du glossaire du chapitre
   illustration  : image de la situation de départ { src, alt } (facultatif)
   illusProbleme : image de la problématique { src, alt } (facultatif)
   (chaque activité peut aussi avoir une illustration { src, alt })
   entrainement : questions de sujets officiels du DNB (dnb.js) liées au chapitre
                  [{ sujet:"tapis-de-course", questions:[{ n:4, label:"…" }] }]
   ========================================================== */
CHAPITRES.push({
  id: "chap1",
  num: "Chapitre 1",
  titre: "Sur les chemins de l'info",
  theme: "reseau",
  icone: "network",
  statut: "termine",
  programme: "Chapitre 1",
  situation: "Un collège vient de recevoir une nouvelle salle informatique et tous les ordinateurs sont bien reliés au réseau. Pourtant, certains élèves arrivent à ouvrir Pronote, leur espace de travail ou le serveur vidéo, alors que d'autres obtiennent un message d'erreur. Parfois, Internet fonctionne mais les pages mettent beaucoup de temps à s'afficher. Le chef d'établissement demande au professeur de Technologie et à ses élèves de comprendre pourquoi.",
  illustration: { src:"assets/img/cahier/ch1-situation-college.jpg", alt:"Le réseau du collège : salle informatique, CDI, administration et salle de classe reliés à Internet. Certaines données passent, d'autres sont bloquées." },
  problematique: "Comment une information circule-t-elle dans un réseau, et comment se déterminent le chemin et la vitesse de son trajet ?",

  illusProbleme: { src:"assets/img/cahier/ch1-situation-lea.jpg", alt:"Le PC de Léa envoie des paquets vers le serveur Pronote : plusieurs chemins sont possibles à travers Internet, l'un est bloqué." },

  logiciels: [
    { nom:"Parcours ELEA du chapitre", icone:"play", url:"https://hdf-62-13-14.elea.apps.education.fr/course/view.php?id=923",
      note:"Les vidéos et documents du chapitre sur ELEA. Connecte-toi d'abord à l'ENT si ELEA le demande." },
    { nom:"Filius", logo:"assets/img/logos/lernsoftware-filius-9805d-96.png", icone:"network", url:"https://lernsoftware-filius.de/Herunterladen",
      note:"Simulateur de réseau gratuit. Sous Windows, prends l'installateur « with JRE » (Java inclus). Sur Mac, il faut d'abord installer Java." },
    { nom:"Simulateur réseau en ligne", icone:"network", url:"https://dejouxyves.forge.apps.education.fr/simulateur-reseau-comme-filius/",
      note:"Comme Filius, mais dans le navigateur : rien à installer, en français, et ça marche aussi sur tablette. Il ouvre et enregistre les fichiers Filius (.fls). Créé par Yves Dejoux (logiciel libre, forge des communs numériques éducatifs)." },
    { nom:"Réseau virtuel du cours", icone:"signal", url:"applis/reseau-virtuel-routage-complet.html",
      note:"La simulation utilisée en classe pour l'activité 3, directement dans le navigateur." },
  ],

  activites: [
    {
      titre: "Adresse IP, débit et table de routage",
      objectif: "Identifier les éléments qui permettent à une information de circuler dans un réseau.",
      illustration: { src:"assets/img/ch1/activite1-ip-debit-routage.svg", alt:"Le PC de Léa (adresse IP privée 192.168.1.25) passe par le routeur et sa table de routage, puis par Internet, jusqu'au serveur Pronote (adresse IP publique 203.0.113.10). Le débit mesure la quantité de données par seconde." },
      docs: [{ label:"Fiche de l'activité 1", url:"docs/ch1/activite1-chemins-info.pdf" }],
      outils: [
        { label:"Vidéos ressources sur ELEA", url:"https://hdf-62-13-14.elea.apps.education.fr/course/view.php?id=923" },
        { label:"Aide : réseau, routage, débit", url:"applis/aide-reseau-routage-debit.html" },
        { label:"Fiche : adresse IP et tables de routage", url:"docs/SFC1p-le-role-et-la-structure-dune-adresse-IP-des-tables-de-routage.pdf", source:"ac-bordeaux" },
        { label:"Fiche : le débit", url:"docs/SFC1q-le-debit-et-les-ordres-de-grandeur-associes.pdf", source:"ac-bordeaux" },
      ],
      chezMoi: [
        "Ouvre la <b>fiche de l'activité 1</b> et réponds dans <b>ton cahier en ligne</b> (bouton ✏️ ci-dessus) : pas besoin d'imprimer.",
        "Regarde les <b>vidéos ressources</b> dans l'application <b>ELEA</b> de l'ENT.",
        "Réponds aux questions 1.a à 1.d : adresse IP, table de routage, unités de débit.",
        "Réponds aux questions 2.a à 2.c en t'aidant de l'<b>aide réseau</b> et des deux fiches de connaissances.",
        "Clique sur <b>« J'ai fini l'activité »</b> et recopie l'encadré <b>« À recopier dans ton cahier »</b>.",
      ],
      retenir: [
        "Une <b>adresse IP</b> identifie un appareil sur un réseau, comme une adresse postale. <b>Privée</b> dans un réseau local (192.168.1.25), <b>publique</b> sur Internet (203.0.113.10).",
        "Le <b>débit</b> est la quantité de données transmise en une seconde (bit/s, Mbit/s, Gbit/s). Plus il est élevé, plus les données passent vite.",
        "La <b>table de routage</b> aide le routeur à choisir la prochaine étape : c'est un GPS pour les données.",
      ],
    },
    {
      titre: "Configurer un réseau avec Filius",
      objectif: "Créer, configurer et tester un réseau pour observer comment une information y circule.",
      illustration: { src:"assets/img/cahier/ch1-reseau-filius.png", alt:"Le réseau de la salle de technologie à reproduire dans Filius." },
      docs: [
        { label:"Fiche de l'activité 2", url:"docs/ch1/activite2-filius.pdf" },
      ],
      outils: [
        { label:"Vidéos Filius sur ELEA", url:"https://hdf-62-13-14.elea.apps.education.fr/course/view.php?id=923" },
        { label:"Télécharger Filius", url:"https://lernsoftware-filius.de/Herunterladen" },
        { label:"Simulateur réseau en ligne (Y. Dejoux)", url:"https://dejouxyves.forge.apps.education.fr/simulateur-reseau-comme-filius/" },
      ],
      chezMoi: [
        "Installe <b>Filius</b>, ou ouvre le <b>simulateur réseau en ligne</b> : rien à installer, il marche aussi sur tablette. Ni ordinateur ni tablette à la maison ? Fais cette activité au CDI ou passe directement à l'activité 3.",
        "Suis la <b>fiche de l'activité 2</b> et les <b>vidéos Filius</b>, disponibles dans l'application <b>ELEA</b> de l'ENT, pour créer le réseau simplifié de la salle de technologie.",
        "Configure les <b>adresses IP</b> des ordinateurs et des serveurs, puis les <b>passerelles</b> et le routeur.",
        "Teste la communication : lance une commande <code>ping</code> d'un ordinateur vers un serveur.",
      ],
      retenir: [
        "Un <b>routeur</b> choisit le chemin que vont suivre les données : il les reçoit et les transmet au routeur suivant, en fonction de leur destination.",
      ],
    },
    {
      titre: "Lire et comprendre le choix d'un chemin",
      objectif: "Analyser comment le routage choisit un chemin et lire une table de routage.",
      illustration: { src:"assets/img/ch1/activite3-choix-chemin.svg", alt:"Trois chemins entre Léa et le serveur : le plus court a un faible débit et son routeur R1 peut tomber en panne, le chemin retenu est plus long mais a un meilleur débit." },
      docs: [{ label:"Fiche de l'activité 3", url:"docs/ch1/activite3-routage.pdf" }],
      outils: [
        { label:"Réseau virtuel (complet)", url:"applis/reseau-virtuel-routage-complet.html" },
        { label:"Réseau virtuel (simple)", url:"applis/reseau-virtuel-routage-simple.html" },
      ],
      chezMoi: [
        "Ouvre la fiche de l'activité 3 et le <b>réseau virtuel (complet)</b>.",
        "Question 1 : retrouve le réseau de chaque adresse IP (les trois premiers nombres sont communs à un même réseau).",
        "Question 2 : envoie un fichier de Léa vers un ordinateur du même réseau et observe le trajet.",
        "Question 3 : dans l'onglet « Trafic », fais varier le volume de trafic, note le chemin retenu et son débit, puis active la panne du routeur R1.",
        "Question 4 : retrouve à quel chemin correspond chaque table de routage mystère.",
      ],
      retenir: [
        "Les données passent de routeur en routeur ; chaque routeur consulte sa table de routage pour trouver le <b>prochain saut</b>.",
        "Deux machines du même réseau communiquent directement par le switch, sans passer par la box.",
        "Le chemin le plus court n'est pas toujours le plus rapide : le routage choisit le chemin au meilleur débit du moment.",
        "Le débit dépend de la technologie (fibre, Wi-Fi, 4G/5G) et de l'encombrement du réseau.",
        "Avoir plusieurs routes permet à l'information d'arriver même si un routeur tombe en panne.",
      ],
    },
  ],

  mots: ["Réseau informatique", "Internet", "Adresse IP", "Adresse IP privée / publique", "Routeur", "Table de routage", "Commutateur (switch)", "Serveur", "Débit", "Protocole", "Simulation"],

  /* quiz de fin de chapitre (tuile « Quiz » après les activités) — 1 point par question
     qcm : choix + bonne (rang dans choix, à partir de 0) · vf : affirmations [{ texte, vrai }] · associer : paires [{ gauche, droite }]
     explication : affichée après la réponse. Les choix sont mélangés à l'affichage. */
  quiz: [
    { type:"qcm", enonce:"À quoi sert une adresse IP ?",
      choix:["À identifier un appareil sur un réseau", "À mesurer la vitesse d'une connexion", "À choisir le chemin des données", "À protéger un ordinateur contre les virus"], bonne:0,
      explication:"Comme une adresse postale, l'adresse IP dit où se trouve l'appareil sur le réseau." },
    { type:"vf", enonce:"Vrai ou faux ?",
      affirmations:[
        { texte:"192.168.1.25 est une adresse IP privée.", vrai:true },
        { texte:"Une adresse IP publique ne sert qu'à l'intérieur du collège.", vrai:false },
        { texte:"Deux ordinateurs du même réseau local communiquent directement par le switch.", vrai:true },
      ],
      explication:"Une adresse privée (192.168…) sert dans le réseau local ; une adresse publique sert sur Internet. Dans un même réseau local, les données passent directement par le switch." },
    { type:"qcm", enonce:"Le débit, c'est…",
      choix:["La quantité de données transmise en une seconde", "La distance parcourue par les données", "Le nombre d'ordinateurs reliés au réseau", "Le temps nécessaire pour allumer la box"], bonne:0,
      explication:"Le débit mesure combien de données passent chaque seconde : plus il est élevé, plus les données passent vite." },
    { type:"qcm", enonce:"Quelle unité sert à exprimer un débit ?",
      choix:["Mbit/s", "Mo", "km/h", "°C"], bonne:0,
      explication:"Un débit se mesure en bits par seconde (bit/s, Mbit/s, Gbit/s). Le Mo est une quantité de données, pas une vitesse." },
    { type:"associer", enonce:"Associe chaque élément à son rôle.",
      paires:[
        { gauche:"Routeur", droite:"Choisit le chemin et transmet les données au routeur suivant" },
        { gauche:"Switch", droite:"Relie les appareils d'un même réseau local" },
        { gauche:"Table de routage", droite:"Indique au routeur le prochain saut, comme un GPS" },
        { gauche:"Serveur", droite:"Fournit un service, comme Pronote ou les vidéos" },
      ] },
    { type:"qcm", enonce:"Léa envoie un fichier à Tom, qui est sur le même réseau local. Par où passent les données ?",
      choix:["Directement par le switch", "Par Internet", "Par le serveur Pronote", "Par la box puis plusieurs routeurs"], bonne:0,
      explication:"Deux machines du même réseau communiquent directement par le switch, sans passer par la box ni par Internet." },
    { type:"qcm", enonce:"Pour aller jusqu'au serveur, quel chemin le routage choisit-il ?",
      choix:["Toujours le chemin le plus court", "Le chemin au meilleur débit du moment", "Toujours le même chemin", "Un chemin au hasard"], bonne:1,
      explication:"Le chemin le plus court peut être encombré ou lent : le routage choisit le chemin au meilleur débit du moment." },
    { type:"qcm", enonce:"Un routeur tombe en panne. Que se passe-t-il ?",
      choix:["Les données passent par une autre route, s'il en existe une", "Tout Internet s'arrête", "Les données sont perdues définitivement", "Le débit augmente"], bonne:0,
      explication:"Avoir plusieurs routes permet à l'information d'arriver même si un routeur tombe en panne." },
  ],

  entrainement: [
    { sujet:"tapis-de-course", questions:[{ n:4, label:"mettre les tapis en réseau" }] },
    { sujet:"echographe", questions:[{ n:2, label:"choisir une transmission sans fil selon le débit" }] },
  ],
});
