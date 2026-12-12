/* ==========================================================
   ✎ LOGICIELS UTILES — tous gratuits
   cat        : bureautique | programmation | cao | image | reseau | utilitaire
   plateformes: "win" | "mac" | "linux" | "web"
   libre      : true si logiciel libre (open source)
   logo       : adresse de l'icône officielle (facultatif ; sinon une icône du site)
   install    : étapes « Comment l'installer ? » (facultatif, HTML autorisé)
   Vérifiez de temps en temps que les liens fonctionnent toujours.
   ========================================================== */
window.LOGICIELS = [
  // Bureautique
  { nom:"LibreOffice", logo:"assets/img/logos/libreoffice-4af6b.ico", cat:"bureautique", plateformes:["win","mac","linux"], libre:true, url:"https://fr.libreoffice.org",
    install:["Va sur le site officiel et clique sur <b>Télécharger</b> : le site propose la bonne version pour ton ordinateur.", "<b>Windows</b> : ouvre le fichier téléchargé et clique sur <b>Suivant</b> jusqu'à la fin.", "<b>Mac</b> : ouvre le fichier .dmg et fais glisser LibreOffice dans le dossier <b>Applications</b>.", "Pour la revue de projet, c'est <b>Impress</b> qu'il faut ouvrir."],
    desc:"Suite bureautique complète : traitement de texte (Writer), tableur (Calc), présentation (Impress), dessin (Draw)." },
  { nom:"ONLYOFFICE Desktop", logo:"assets/img/logos/static-site-40d82.png", cat:"bureautique", plateformes:["win","mac","linux"], libre:true, url:"https://www.onlyoffice.com/fr/desktop.aspx",
    desc:"Suite bureautique très compatible avec les fichiers Word, Excel et PowerPoint." },
  { nom:"Firefox", logo:"assets/img/logos/firefox-8afea.png", cat:"bureautique", plateformes:["win","mac","linux"], libre:true, url:"https://www.mozilla.org/fr/firefox/",
    desc:"Navigateur web respectueux de la vie privée." },
  { nom:"PDF24 Creator", logo:"assets/img/logos/pdf24-d0f2a.png", cat:"bureautique", plateformes:["win","web"], libre:false, url:"https://www.pdf24.org/fr/",
    desc:"Créer, fusionner, compresser ou découper des PDF. Sur Mac, l'application Aperçu fait déjà l'essentiel." },

  // Programmation
  { nom:"Scratch", logo:"assets/img/logos/scratch-157d3.ico", cat:"programmation", plateformes:["win","mac","web"], libre:true, url:"https://scratch.mit.edu",
    desc:"Programmation par blocs : jeux, animations, histoires interactives." },
  { nom:"mBlock", logo:"assets/img/logos/mblock-fb3e5.png", cat:"programmation", plateformes:["win","mac","web"], libre:false, url:"https://mblock.cc",
    install:["Télécharge <b>mBlock 5</b> pour ton système sur le site officiel, puis installe-le.", "Branche le mBot avec son <b>câble USB</b> et allume-le.", "Dans mBlock, ajoute l'appareil <b>mBot</b>, puis clique sur <b>Connecter</b>.", "Pas d'installation possible ? Utilise <b>mBlock en ligne</b> ou <b>Vittascience</b>."],
    desc:"Programmation par blocs ou en Python des robots mBot, basée sur Scratch." },
  { nom:"Vittascience — mBot", logo:"assets/img/logos/vittascience-74308.ico", cat:"programmation", plateformes:["web"], libre:false, url:"https://fr.vittascience.com/mBot/",
    install:["Rien à installer : ouvre le site dans <b>Chrome</b> ou <b>Edge</b> (le téléversement par USB ne marche pas dans tous les navigateurs).", "Choisis la programmation <b>par blocs</b> et construis ton programme.", "Pour l'envoyer au mBot, branche le câble USB et clique sur <b>Téléverser</b>."],
    desc:"Programmer le mBot en blocs ou en Python dans le navigateur, sans installation ni compte obligatoire." },
  { nom:"mBlock en ligne", logo:"assets/img/logos/ide-bc911-96.png", cat:"programmation", plateformes:["web"], libre:false, url:"https://ide.mblock.cc/",
    install:["Rien à installer pour programmer : ouvre le site dans <b>Chrome</b> ou <b>Edge</b>.", "Pour envoyer le programme au mBot par câble USB, le site demande d'installer le petit logiciel <b>mLink</b> : accepte et suis les étapes.", "Pas de robot à la maison ? Programme quand même et fais une capture d'écran pour tester en classe."],
    desc:"La version web de mBlock 5 pour programmer le mBot sans rien installer." },
  { nom:"MakeCode micro:bit", logo:"assets/img/logos/cdn-52175.png", cat:"programmation", plateformes:["web"], libre:true, url:"https://makecode.microbit.org",
    desc:"Éditeur officiel de la carte micro:bit, avec simulateur intégré." },
  { nom:"Arduino IDE", logo:"assets/img/logos/arduino-31b78-96.png", cat:"programmation", plateformes:["win","mac","linux"], libre:true, url:"https://www.arduino.cc/en/software",
    desc:"Environnement officiel pour programmer les cartes Arduino." },
  { nom:"Thonny", logo:"assets/img/logos/thonny-a518f.ico", cat:"programmation", plateformes:["win","mac","linux"], libre:true, url:"https://thonny.org",
    desc:"Éditeur Python simple, pensé pour débuter." },

  // CAO / 3D
  { nom:"Tinkercad", logo:"assets/img/logos/tinkercad-4ae42-96.png", cat:"cao", plateformes:["web"], libre:false, url:"https://www.tinkercad.com",
    install:["Rien à installer : ouvre le site dans ton navigateur.", "Connecte-toi avec le compte utilisé en classe (demande à ton professeur si tu ne sais plus comment).", "Pour le SUMO : crée une conception 3D et importe le modèle du mBot (lien sur la page Blaise Robotics)."],
    desc:"Modélisation 3D et simulation de circuits électroniques en ligne, très accessible." },
  { nom:"FreeCAD", logo:"assets/img/logos/freecad-a9f56.ico", cat:"cao", plateformes:["win","mac","linux"], libre:true, url:"https://www.freecad.org",
    desc:"Modeleur 3D paramétrique pour aller plus loin en conception." },
  { nom:"Sweet Home 3D", logo:"assets/img/logos/sweethome3d-7d035.ico", cat:"cao", plateformes:["win","mac","linux","web"], libre:true, url:"https://www.sweethome3d.com/fr/",
    desc:"Aménagement intérieur : dessiner un plan et le visiter en 3D." },
  { nom:"UltiMaker Cura", logo:"assets/img/logos/ultimaker-07487.webp", cat:"cao", plateformes:["win","mac","linux"], libre:true, url:"https://ultimaker.com/software/ultimaker-cura/",
    desc:"Trancheur : prépare un modèle 3D pour l'impression 3D." },

  // Image, son, vidéo
  { nom:"Inkscape", logo:"assets/img/logos/inkscape-2aa37.ico", cat:"image", plateformes:["win","mac","linux"], libre:true, url:"https://inkscape.org/fr/",
    desc:"Dessin vectoriel : logos, schémas, fichiers pour découpe laser." },
  { nom:"GIMP", logo:"assets/img/logos/gimp-cce35.png", cat:"image", plateformes:["win","mac","linux"], libre:true, url:"https://www.gimp.org",
    desc:"Retouche photo et création d'images." },
  { nom:"draw.io", logo:"assets/img/logos/drawio-2b342.ico", cat:"image", plateformes:["win","mac","linux","web"], libre:true, url:"https://www.drawio.com",
    desc:"Schémas, organigrammes, cartes mentales, diagrammes." },
  { nom:"Audacity", logo:"assets/img/logos/audacityteam-9db29.svg", cat:"image", plateformes:["win","mac","linux"], libre:true, url:"https://www.audacityteam.org",
    desc:"Enregistrer et monter du son (podcast, présentation orale)." },
  { nom:"Shotcut", logo:"assets/img/logos/shotcut-b5b01.svg", cat:"image", plateformes:["win","mac","linux"], libre:true, url:"https://shotcut.org",
    desc:"Montage vidéo simple et complet." },
  { nom:"VLC", logo:"assets/img/logos/images-a4f3a-96.png", cat:"image", plateformes:["win","mac","linux"], libre:true, url:"https://www.videolan.org/vlc/",
    desc:"Lecteur multimédia qui lit presque tous les formats." },

  // Réseaux
  { nom:"Filius", logo:"assets/img/logos/lernsoftware-filius-9805d-96.png", cat:"reseau", plateformes:["win","mac","linux"], libre:true, url:"https://lernsoftware-filius.de/Herunterladen",
    install:["<b>Windows</b> : sur la page de téléchargement, prends l'installateur <b>« with JRE »</b> (Java est inclus), puis installe-le.", "<b>Mac</b> : installe d'abord <b>Java</b> (gratuit, sur adoptium.net), puis télécharge Filius.", "Au premier lancement, choisis la langue <b>français</b>.", "Ça ne marche pas ? Essaie le <b>simulateur réseau en ligne</b>, ou fais l'activité au CDI."],
    desc:"Simulateur de réseau : relier des ordinateurs, un commutateur, un routeur et tester les échanges. Windows : installateur « with JRE » (Java inclus). Mac et Linux : Java nécessaire." },
  { nom:"Simulateur réseau en ligne", cat:"reseau", plateformes:["web"], libre:true, url:"https://dejouxyves.forge.apps.education.fr/simulateur-reseau-comme-filius/",
    install:["Rien à installer : ouvre le site dans ton navigateur, sur ordinateur ou sur tablette.", "Pour reprendre un réseau Filius, clique sur « Ouvrir » et choisis le fichier <b>.fls</b>.", "Ton réseau est gardé dans le navigateur. Pour le rendre ou changer d'appareil, clique sur « Enregistrer » : tu obtiens un fichier <b>.fls</b>, qui s'ouvre aussi dans Filius."],
    desc:"Simulateur de réseau comme Filius, directement dans le navigateur et en français. Créé par Yves Dejoux, logiciel libre (licence AGPL-3.0)." },

  // Utilitaires
  { nom:"7-Zip", logo:"assets/img/logos/7-zip-bad06.ico", cat:"utilitaire", plateformes:["win"], libre:true, url:"https://www.7-zip.org",
    desc:"Compresser et décompresser des archives (.zip, .7z…)." },
  { nom:"Keka", logo:"assets/img/logos/keka-30c1b-96.png", cat:"utilitaire", plateformes:["mac"], libre:true, url:"https://www.keka.io/fr/",
    desc:"Compresser et décompresser des archives sur Mac." },
  { nom:"Notepad++", logo:"assets/img/logos/notepad-plus-plus-44cef-96.png", cat:"utilitaire", plateformes:["win"], libre:true, url:"https://notepad-plus-plus.org",
    desc:"Éditeur de texte et de code léger." },
  { nom:"Bitwarden", logo:"assets/img/logos/bitwarden-bcc41.png", cat:"utilitaire", plateformes:["win","mac","linux","web"], libre:true, url:"https://bitwarden.com/fr-fr/",
    desc:"Gestionnaire de mots de passe gratuit, pour des mots de passe uniques et robustes." },
];

window.CATS_LOGICIELS = {
  bureautique:   { label:"Bureautique",           icone:"doc" },
  programmation: { label:"Programmation",         icone:"code" },
  cao:           { label:"CAO & 3D",              icone:"cube" },
  image:         { label:"Image, son & vidéo",    icone:"image" },
  reseau:        { label:"Réseaux",               icone:"network" },
  utilitaire:    { label:"Utilitaires",           icone:"wrench" },
};
window.PLATEFORMES = { win:"Windows", mac:"macOS", linux:"Linux", web:"En ligne" };
