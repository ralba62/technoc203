/* ==========================================================
   ✎ TRAVAILLER À DISTANCE — un bloc par activité (clé = identifiant de l'activité)
     duree    : durée indicative affichée dans le titre de l'activité
     distance : étapes « À distance » (élève absent, malade, confiné…) — HTML autorisé
     pouces   : coups de pouce, à déplier un par un avant la correction
   SIMULATEUR : étapes communes pour tester un programme mBot sans robot (Vittascience).
   Une activité absente de ce fichier n'affiche rien de plus.
   BLOC(nom, largeur, texte) : image d'un bloc Vittascience (assets/img/br/blocs/nom.png, en 2x).
   ========================================================== */
const BLOC = (nom, l, alt) => `<img class="bloc-img" src="assets/img/br/blocs/${nom}.png" width="${Math.round(l * 0.8)}" alt="${alt}" loading="lazy">`;
window.SIMULATEUR_MBOT = [
  "Ouvre <b>Vittascience</b> avec le bouton « Ouvrir le simulateur Vittascience » et programme en <b>mode blocs</b>.",
  "Le simulateur s'affiche à droite : la carte du mBot et un terrain avec le robot. (Sinon, clique sur <b>▶ Démarrer le simulateur</b>, en haut à droite.)",
  "Clique sur <b>Jouer</b> pour lancer ton programme et observe le robot. <b>Rejouer</b> recommence depuis le début ; <b>pas à pas</b> exécute un bloc à la fois pour trouver une erreur.",
  `⚠️ Le simulateur inverse le bouton de la carte : il le considère comme appuyé dès le départ, donc le robot part tout de suite. Pour tester, place le bloc <b>« non »</b> (catégorie Logique) autour de « bouton est pressé » : <b>attendre jusqu'à non [bouton est pressé]</b>.` + BLOC("sim-non", 479, "Bloc : attendre jusqu'à non [mCore] bouton est pressé ?") + `Lance la simulation : le robot attend. Sous le terrain, dans la carte <b>« Bouton »</b>, passe le curseur sur <b>ON</b> : c'est ton appui, le robot démarre. <b>Avant de rendre ton programme ou de le tester sur le vrai robot, enlève le bloc « non »</b>.`,
];

window.DISTANCE = {

  /* ---------- Chapitre 1 ---------- */
  "chap1/adresse-ip-debit-et-table-de-routage": {
    duree: "≈ 45 min",
    distance: [
      "Tout se fait en ligne : la fiche, les vidéos sur ELEA (bouton ci-dessus) et tes réponses dans ton cahier.",
    ],
    pouces: [
      "Questions 1.a et 1.b : cherche dans la fiche « adresse IP et tables de routage » comment s'appelle le numéro écrit sous chaque appareil, et ce que le routeur consulte pour choisir la route.",
      "Question 1.c : un débit est une quantité de données <b>par seconde</b>. Garde les unités qui contiennent « par seconde » (« ps » ou « /s »).",
      "Question 2.c : « privée » = utilisée à l'intérieur du réseau du collège ; « publique » = visible sur Internet. Regarde où se trouve chaque appareil sur le schéma.",
    ],
  },
  "chap1/configurer-un-reseau-avec-filius": {
    duree: "≈ 1 h 30",
    distance: [
      "Sur ordinateur ou tablette : installe Filius, ou ouvre le simulateur réseau en ligne, sans rien installer (boutons en haut de la page).",
      "Sur téléphone, l'écran est trop petit pour construire le réseau : regarde les vidéos Filius sur ELEA, puis passe à l'activité 3.",
      "Fais une capture d'écran de ton réseau et du résultat du <code>ping</code> pour la joindre à ton travail.",
    ],
    pouces: [
      "Deux ordinateurs reliés au même switch communiquent seulement si les trois premiers nombres de leur adresse IP sont identiques (par exemple 192.168.1.x).",
      "Le <code>ping</code> ne répond pas ? Vérifie le masque (255.255.255.0) et que la passerelle de chaque ordinateur est bien l'adresse du routeur de son réseau.",
      "Pense à passer en mode simulation (la flèche verte) avant de lancer la commande <code>ping</code>.",
    ],
  },
  "chap1/lire-et-comprendre-le-choix-d-un-chemin": {
    duree: "≈ 1 h",
    distance: [
      "Tout se fait en ligne avec le réseau virtuel, sur ordinateur, tablette ou téléphone.",
    ],
    pouces: [
      "Question 1 : deux adresses sont dans le même réseau si leurs trois premiers nombres sont identiques. Un nombre supérieur à 255 rend l'adresse impossible.",
      "Question 3 : compare le <b>débit</b> de chaque chemin, pas seulement le nombre de sauts.",
      "Tables mystères : lis la colonne « prochain saut » et suis le trajet routeur par routeur.",
    ],
  },

  /* ---------- Chapitre 2 ---------- */
  "chap2/les-menaces-dans-le-cyberespace": {
    duree: "≈ 1 h",
    distance: [
      "Les documents de l'activité sont sur ELEA (bouton ci-dessus) ; réponds dans ton cahier en ligne.",
    ],
    pouces: [
      "Exercice 1 : commence par les mots que tu connais, puis cherche les autres avec la loupe du site ou dans le glossaire.",
      "Exercices 2 et 3 : couche <b>matérielle</b> = ce qu'on peut toucher (câbles, ordinateurs) ; couche <b>logique</b> = les programmes ; couche <b>informationnelle</b> = les données et les contenus.",
      "Exercice 5 : le pharming envoie vers un faux site même quand l'adresse tapée est juste. Suis les étapes A, B, C et D du schéma dans l'ordre.",
    ],
  },
  "chap2/mission-mot-de-passe": {
    duree: "≈ 45 min",
    distance: [
      "Normalement en binôme, mais tu peux la faire seul. L'appli fonctionne sur ordinateur, tablette et téléphone.",
    ],
    pouces: [
      "Un indice dans l'appli coûte des points, mais il vaut mieux l'utiliser que rester bloqué.",
      "Nombre de combinaisons : multiplie le nombre de choix possibles pour chaque caractère (pour 4 chiffres : 10 × 10 × 10 × 10).",
      "Phrase secrète : prends la première lettre de chaque mot d'une phrase facile à retenir, puis ajoute des chiffres et des symboles.",
    ],
  },
  "chap2/48-h-apres-l-attaque": {
    duree: "≈ 1 h 30",
    distance: [
      "L'appli fonctionne en ligne ; remplis le carnet d'enquête dans ton cahier en ligne.",
      "Note bien la clé de chaque chapitre de l'enquête : elle ne s'affiche qu'une fois.",
    ],
    pouces: [
      "Tu as raté une information ? Le bouton « Mes notes » de l'appli te la remontre.",
      "Avant de répondre, demande-toi : qui peut voir cette information, et que pourrait-il en faire ?",
    ],
  },

  /* ---------- Projet Blaise Robotics ---------- */
  "projet-br/decouvrir-le-mbot-capteurs-et-actionneurs": {
    duree: "≈ 45 min",
    distance: [
      "Tout se fait en ligne avec l'appli Découverte du mBot et les deux fiches.",
    ],
    pouces: [
      "Un <b>capteur</b> prend une information (il « sent ») ; un <b>actionneur</b> agit (il bouge, éclaire ou fait du bruit).",
      "La carte mCore est le « cerveau » du robot : c'est elle qui traite les informations.",
    ],
  },
  "projet-br/algorithme-et-defi-1": {
    duree: "≈ 45 min",
    simulateur: true,
    distance: [
      "Vérifie dans le simulateur (avec le bloc « non » et le curseur du bouton sur ON) : le robot avance 5 secondes puis s'arrête.",
    ],
    pouces: [
      "Un algorithme précis dit quoi faire, à quelle vitesse et pendant combien de temps.",
      "Il te faut un bloc qui attend l'appui sur le bouton (Entrées/Sorties › Temps) avec, dedans, le capteur du bouton (mCore)." + BLOC("d1-bouton", 415, "Bloc : attendre jusqu'à [mCore] bouton est pressé ?"),
      "Pour avancer : un bloc par moteur (Actionneurs), puis un bloc « attendre » (Entrées/Sorties › Temps) pour la durée. À toi de les mettre dans le bon ordre !" + BLOC("d1-moteurs", 678, "Blocs : contrôler le moteur droit avancer 50 %, contrôler le moteur gauche avancer 50 %, attendre 5 secondes"),
      "N'oublie pas d'arrêter les moteurs à la fin, sinon le robot continue tout seul." + BLOC("d1-stop", 390, "Bloc : arrêter le moteur droit et gauche"),
    ],
  },
  "projet-br/defis-2-et-3-se-deplacer-avec-une-boucle": {
    duree: "≈ 1 h 30",
    simulateur: true,
    distance: [
      "Active le crayon sous le terrain : le robot dessine son trajet, et tu dois voir 4 fois le même motif.",
    ],
    pouces: [
      "Écris d'abord le motif une seule fois (avancer, tourner, avancer, tourner), puis place-le dans « répéter 4 fois » (Boucles)." + BLOC("d2-repeter", 172, "Bloc : répéter 4 fois"),
      "Pour tourner à gauche, les deux roues tournent en sens contraire : le moteur gauche recule, le moteur droit avance. Pour tourner à droite, c'est l'inverse." + BLOC("d2-tourner", 672, "Blocs : contrôler le moteur gauche reculer 50 %, contrôler le moteur droit avancer 50 %"),
      "Défi 3 : allume les LED (mCore) juste avant le mouvement qu'elles annoncent. Vert = R 0, G 255, B 0 ; pour éteindre une LED, mets 0 partout." + BLOC("d3-led", 610, "Bloc : définir la couleur R 0 G 255 B 0 de la LED gauche"),
    ],
  },
  "projet-br/defi-4-le-capteur-a-ultrasons": {
    duree: "≈ 1 h",
    simulateur: true,
    distance: [
      "Ajoute un obstacle devant le robot avec le bouton « obstacle » sous le terrain : le robot doit s'arrêter avant de le toucher.",
    ],
    pouces: [
      "Le capteur à ultrasons (Capteurs) donne une distance en centimètres : compare-la à 20 avec un bloc de comparaison (Logique)." + BLOC("d4-compare", 650, "Bloc : distance en cm du capteur à ultrasons sur le port 3, inférieure à 20"),
      "La mesure doit être refaite en permanence : place le test « si … alors » (Logique) dans le bloc « Répéter indéfiniment », déjà présent dans l'espace de travail." + BLOC("d4-boucle", 189, "Blocs : Répéter indéfiniment contenant un bloc si … alors"),
      "Le robot s'arrête trop tard ou jamais ? Vérifie que tu as écrit « &lt; 20 » et pas « &gt; 20 ».",
    ],
  },
  "projet-br/defi-5-le-suiveur-de-ligne": {
    duree: "≈ 1 h",
    simulateur: true,
    distance: [
      "Le terrain du simulateur a une ligne noire : place le robot sur le blanc, en face de la ligne, et lance ton programme.",
    ],
    pouces: [
      "Dans Vittascience, le suiveur de ligne (Capteurs) répond vrai ou faux pour un capteur : gauche ou droit. Pour « noir des deux côtés », relie les deux avec le bloc « et » (Logique)." + BLOC("d5-ligne", 701, "Blocs : et, capteur gauche au-dessus d'une ligne noire sur le port 2, capteur droit au-dessus d'une ligne noire sur le port 2"),
      "Dans « Répéter indéfiniment » : si les deux capteurs voient du noir, le robot s'arrête ; sinon, il avance. Le bloc « si … alors … sinon » se trouve dans Logique." + BLOC("d5-sinon", 172, "Bloc : si … alors … sinon"),
    ],
  },
  "projet-br/les-chaines-d-information-et-d-energie-du-mbot": {
    duree: "≈ 45 min",
    distance: [
      "L'activité interactive fonctionne en ligne. Sans imprimante, fais l'exercice papier dans ton cahier en ligne au lieu de découper les vignettes.",
    ],
    pouces: [
      "Chaîne d'information : on capte (ACQUÉRIR), on décide (TRAITER), on envoie l'ordre (COMMUNIQUER).",
      "Chaîne d'énergie : d'où vient l'énergie (ALIMENTER), qui la laisse passer (DISTRIBUER), qui la transforme en mouvement (CONVERTIR), qui transmet ce mouvement aux roues (TRANSMETTRE).",
    ],
  },
  "projet-br/decouvrir-le-concours-et-analyser-le-reglement": {
    duree: "≈ 1 h 30",
    distance: [
      "L'appli fonctionne en ligne et garde ton travail sur l'appareil : tu peux t'arrêter et reprendre plus tard.",
    ],
    pouces: [
      "Une exigence contient souvent « doit », « obligatoire », « interdit » ou un nombre à respecter.",
      "Pour la carte mentale, demande-toi à quoi l'exigence s'applique : l'équipe, ou quelle épreuve ?",
    ],
  },
  "projet-br/constituer-et-organiser-l-equipe": {
    duree: "≈ 45 min",
    distance: [
      "Demande à ton équipe, par la messagerie de l'ENT, le nom choisi et le rôle qu'on t'a confié ; envoie tes idées de nom et de logo par message.",
    ],
    pouces: [
      "Un bon nom d'équipe est court, facile à retenir et en lien avec la robotique ou le concours.",
    ],
  },
  "projet-br/planifier-le-projet": {
    duree: "≈ 45 min",
    distance: [
      "Récupère auprès de ton équipe la liste des tâches. Tu peux préparer seul une proposition de planning et l'envoyer à ton équipe.",
    ],
    pouces: [
      "Pars de la date de la finale (15 avril 2027) et remonte dans le temps.",
      "Prévois une revue de projet toutes les 2 ou 3 semaines pour faire le point.",
    ],
  },
  "projet-br/epreuve-1-vitesse": {
    duree: "plusieurs séances",
    simulateur: true,
    distance: [
      "Sans piste, teste ton programme dans le simulateur : son terrain a une ligne noire à suivre et tu peux ajouter un obstacle.",
    ],
    pouces: [
      "Découpe le parcours en morceaux (suivre la ligne, contourner l'obstacle, s'arrêter) et fais un sous-programme pour chacun.",
      "Mets la vitesse dans une variable : tu pourras la régler à un seul endroit.",
    ],
  },
  "projet-br/epreuve-2-defis": {
    duree: "plusieurs séances",
    simulateur: true,
    distance: [
      "Refais les défis 1 à 5 dans le simulateur, sans regarder tes anciens programmes.",
    ],
    pouces: [
      "Commence par le défi qui t'a posé le plus de problèmes.",
    ],
  },
  "projet-br/epreuve-3-sumo": {
    duree: "plusieurs séances",
    distance: [
      "Fais tes croquis sur papier (prends-les en photo) et modélise ton idée sur Tinkercad, qui fonctionne en ligne.",
      "La fabrication et les essais se feront au collège.",
    ],
    pouces: [
      "Avant de choisir une solution, coche sur ton croquis chaque contrainte du règlement qu'elle respecte.",
      "Dans Tinkercad, importe le modèle 3D du mBot pour vérifier que ton dispositif s'y fixe et que l'ensemble tient dans une boîte A4.",
    ],
  },
  "projet-br/epreuve-4-revue-de-projet-oral": {
    duree: "plusieurs séances",
    distance: [
      "Prépare ta partie du diaporama sur Canva (dans le GAR, par l'ENT) ou LibreOffice Impress, et envoie-la à ton équipe.",
      "Entraîne-toi à l'oral en te chronométrant, ou en t'enregistrant avec ton téléphone.",
    ],
    pouces: [
      "Une diapositive = une idée : peu de texte, une image ou un schéma.",
      "Pour les chaînes d'information et d'énergie, reprends le schéma de l'activité 1.6.",
    ],
  },
};
