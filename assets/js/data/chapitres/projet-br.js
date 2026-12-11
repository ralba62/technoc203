/* ✎ PROJET BLAISE ROBOTICS — voir chap1.js pour l'explication des champs.
   Ce chapitre est découpé en parties : parties[{ titre, note, activites[…] }]. */
CHAPITRES.push({
  id: "projet-br",
  num: "Projet",
  titre: "Blaise Robotics",
  theme: "objets",
  icone: "robot",
  logo: "assets/img/blaise-robotics.jpg",   // logo du concours (cartes et en-tête)
  statut: "en-cours",
  programme: "Projet Blaise Robotics",
  situation: "La classe participe au concours Blaise Robotics : par équipes, il faut programmer le robot mBot pour une course de vitesse et des défis, concevoir un dispositif pour l'épreuve du SUMO et présenter son projet devant un jury. Le projet se déroule en trois parties : programmation du mBot, découverte du concours et organisation de l'équipe, puis préparation des épreuves.",
  illustration: { src:"assets/img/br/situation-4-epreuves.svg", alt:"La rencontre inter-collèges comporte 4 épreuves : vitesse, défis, SUMO et revue de projet, pour des équipes de 5 élèves maximum, sur 80 points." },
  problematique: "Comment programmer et équiper le robot mBot pour relever les épreuves du concours ?",
  illusProbleme: { src:"assets/img/br/mbot.png", alt:"Le robot mBot, à programmer et à équiper pour le concours." },

  logiciels: [
    { nom:"Vittascience — mBot", logo:"assets/img/logos/vittascience-74308.ico", icone:"code", url:"https://fr.vittascience.com/mBot/",
      note:"Programmer le mBot en blocs dans le navigateur, sans installation ni compte obligatoire." },
    { nom:"mBlock en ligne", logo:"assets/img/logos/ide-bc911-96.png", icone:"code", url:"https://ide.mblock.cc/",
      note:"La version web de mBlock 5, le logiciel utilisé en classe." },
    { nom:"mBlock 5 (à installer)", logo:"assets/img/logos/mblock-fb3e5.png", icone:"terminal", url:"https://mblock.cc",
      note:"Le logiciel conseillé par le règlement du concours (Windows, Mac)." },
    { nom:"Du règlement au cahier des charges", icone:"doc", url:"https://ralba62.github.io/blaise-robotics-cdc/",
      note:"L'appli de l'activité 2.1 : trier le règlement, faire la carte mentale et le diagramme des exigences, puis imprimer le cahier des charges." },
    { nom:"Notre équipe", icone:"robot", url:"https://ralba62.github.io/blaise-robotics-equipe/",
      note:"L'appli de l'activité 2.2 : présenter les membres, choisir le nom, la devise et le chef d'équipe, répartir les rôles, créer le logo, puis faire le bilan." },
  ],

  parties: [
    {
      titre: "Partie 1 — Programmation du mBot",
      note: "En classe, en <b>demi-groupe</b> : chaque élève programme son mBot. Ces défis préparent aux épreuves 1 (vitesse) et 2 (défis) du concours. Objectif : maîtriser tous les éléments demandés par le règlement — moteurs, bouton, capteur à ultrasons et suiveur de ligne (épreuve 1), plus capteur de luminosité, LED et buzzer (épreuve 2).",
      activites: [
    {
      titre: "Découvrir le mBot : capteurs et actionneurs",
      objectif: "Identifier les capteurs et les actionneurs du robot et leur rôle.",
      illustration: { src:"assets/img/br/activite-capteurs-actionneurs.svg", alt:"Les capteurs du mBot (ultrasons, suiveur de ligne, bouton, luminosité) envoient des informations à la carte mCore, qui commande les actionneurs (moteurs, LED, buzzer)." },
      docs: [
        { label:"Les capteurs du mBot", url:"docs/br/capteurs-mbot.pdf" },
        { label:"Les actionneurs du mBot", url:"docs/br/actionneurs-mbot.pdf" },
      ],
      outils: [{ label:"Appli Découverte du mBot", url:"applis/decouverte-mbot.html" }],
      chezMoi: [
        "Lis les deux fiches : <b>capteurs</b> et <b>actionneurs</b> du mBot.",
        "Ouvre l'appli <b>Découverte du mBot</b> : explore le robot, puis fais l'onglet « Classer » et le quiz.",
      ],
      retenir: [
        "Un <b>capteur</b> acquiert une information : ultrasons, suiveur de ligne, bouton, luminosité.",
        "Un <b>actionneur</b> agit : moteurs, LED, buzzer.",
        "La carte mCore (microcontrôleur) <b>traite</b> les informations selon le programme.",
      ],
    },
    {
      titre: "Algorithme et défi 1",
      objectif: "Écrire un algorithme précis puis le traduire en programme.",
      illustration: { src:"assets/img/br/activite-algorithme.svg", alt:"L'algorithme écrit sur papier (attendre le bouton, avancer 5 s, s'arrêter) est traduit en blocs de programme." },
      docs: [{ label:"Fiche : qu'est-ce qu'un algorithme ?", url:"docs/br/algorithme.pdf" }],
      outils: [
        { label:"Vittascience — mBot", url:"https://fr.vittascience.com/mBot/" },
        { label:"mBlock en ligne", url:"https://ide.mblock.cc/" },
      ],
      chezMoi: [
        "Lis la fiche <b>algorithme</b>.",
        "<b>Défi 1</b> : le mBot attend l'appui sur le bouton, avance pendant 5 secondes puis s'arrête. Écris d'abord l'algorithme sur papier.",
        "Programme-le en blocs dans <b>Vittascience</b> ou <b>mBlock en ligne</b>.",
        "Pas de robot chez toi ? Fais une capture d'écran de ton programme : tu le testeras sur le mBot à la prochaine séance.",
      ],
      retenir: [
        "Un <b>algorithme</b> est une suite d'instructions dans un ordre précis. Il doit être précis : « avance à 50 % pendant 3 s » plutôt que « avance un peu ».",
        "Un <b>programme</b> traduit l'algorithme pour le robot.",
        "Un bon programme commence toujours par un bon algorithme !",
      ],
    },
    {
      titre: "Défis 2 et 3 : se déplacer avec une boucle",
      objectif: "Utiliser une boucle « répéter » pour enchaîner déplacements, virages et LED.",
      illustration: { src:"assets/img/br/activite-boucle.svg", alt:"Le mBot répète 4 fois le même déplacement ; les LED indiquent la direction." },
      outils: [{ label:"Vittascience — mBot", url:"https://fr.vittascience.com/mBot/" }],
      chezMoi: [
        "<b>Défi 2</b> : après l'appui sur le bouton, le mBot fait 4 fois : avancer 2 s, tourner à gauche 0,5 s, avancer 2 s, tourner à droite 0,5 s (tous à 50 %).",
        "<b>Défi 3</b> : même parcours, mais les LED indiquent la direction : les 2 LED en vert quand il avance, seulement la LED gauche quand il tourne à gauche, seulement la droite quand il tourne à droite.",
        "Écris l'algorithme, puis programme-le avec un bloc <b>répéter 4 fois</b>.",
      ],
      retenir: [
        "Une <b>boucle</b> répète des instructions : le programme est plus court et plus facile à modifier.",
      ],
    },
    {
      titre: "Défi 4 : le capteur à ultrasons",
      objectif: "Faire réagir le robot à un obstacle.",
      illustration: { src:"assets/img/cahier/br-ultrasons.png", alt:"Principe du capteur à ultrasons : l'émetteur envoie une onde qui rebondit sur l'obstacle et revient au récepteur." },
      docs: [{ label:"Fiche : le capteur à ultrasons", url:"docs/br/capteur-ultrasons.pdf" }],
      outils: [{ label:"Vittascience — mBot", url:"https://fr.vittascience.com/mBot/" }],
      chezMoi: [
        "Lis la fiche sur le <b>capteur à ultrasons</b>.",
        "<b>Défi 4</b> : après l'appui sur le bouton, le mBot avance à 50 % et s'arrête dès que la distance devant lui est inférieure à 20 cm.",
        "Écris l'algorithme puis le programme (blocs « attendre jusqu'à » ou « si… alors »).",
      ],
      retenir: [
        "Le <b>capteur à ultrasons</b> mesure une distance grâce à l'écho d'un son inaudible.",
        "Une <b>condition</b> permet au robot de réagir à ce que mesure un capteur.",
      ],
    },
    {
      titre: "Défi 5 : le suiveur de ligne",
      objectif: "Utiliser le suiveur de ligne et une condition « si… alors… sinon ».",
      illustration: { src:"assets/img/cahier/br-suiveur.png", alt:"Principe du suiveur de ligne : une LED éclaire le sol et un phototransistor mesure la lumière renvoyée (forte sur le blanc, faible sur le noir)." },
      docs: [{ label:"Fiche : le suiveur de ligne", url:"docs/br/suiveur-de-ligne.pdf" }],
      outils: [{ label:"Vittascience — mBot", url:"https://fr.vittascience.com/mBot/" }, { label:"DNB Vélo hydrofoil : Q4, programme avec des conditions", url:"dnb.html#velo-hydrofoil/q4" }],
      chezMoi: [
        "Lis la fiche sur le <b>suiveur de ligne</b>.",
        "<b>Défi 5</b> : le robot avance sur une piste blanche et s'arrête quand il voit du noir à gauche ET à droite.",
        "Programme-le avec une boucle « pour toujours » et un « si… alors… sinon ».",
      ],
      retenir: [
        "Le <b>suiveur de ligne</b> détecte le noir ou le blanc sous le robot, à gauche et à droite.",
        "« si… alors… sinon » : le robot choisit son action selon la valeur du capteur.",
      ],
    },
        {
          titre: "Les chaînes d'information et d'énergie du mBot",
          objectif: "Placer chaque élément du mBot dans la chaîne d'information ou dans la chaîne d'énergie.",
          illustration: { src:"assets/img/br/activite-chaines.svg", alt:"Chaîne d'information : acquérir (capteurs), traiter (carte mCore), communiquer (câbles). La carte envoie un ordre à la chaîne d'énergie : alimenter (piles), distribuer (câbles), convertir (moteurs), transmettre (engrenages)." },
          docs: [
            { label:"Cours : chaînes d'information et d'énergie", url:"docs/br/chaines-info-energie.pdf" },
            { label:"Exercice papier : les chaînes du mBot", url:"docs/br/chaines-mbot-exercice.pdf" },
            { label:"Vignettes à découper et coller", url:"docs/br/chaines-mbot-vignettes.pdf" },
          ],
          outils: [
            { label:"Lancer l'activité interactive", url:"applis/chaines-mbot.html" },
            { label:"DNB Tapis de course : Q3, chaîne d'énergie", url:"dnb.html#tapis-de-course/q3" },
            { label:"DNB Échographe : Q1, flux d'énergie et d'information", url:"dnb.html#echographe/q1" },
            { label:"DNB Vélo hydrofoil : Q2, chaînes d'information et d'énergie", url:"dnb.html#velo-hydrofoil/q2" },
          ],
          chezMoi: [
            "Lis le <b>cours</b> sur les chaînes d'information et d'énergie.",
            "Ouvre l'<b>activité interactive</b> et fais les 4 étapes : capteur ou actionneur, chaîne d'information, chaîne d'énergie, questions.",
            "À chaque étape, clique sur <b>Vérifier</b> : les erreurs s'affichent en rouge avec la bonne case. Corrige-les avant de passer à la suite.",
            "Complète ensuite l'<b>exercice papier</b> : découpe les <b>vignettes</b> et colle-les dans les bonnes cases. Clique enfin sur <b>« J'ai fini l'activité »</b> et recopie l'encadré <b>« À recopier dans ton cahier »</b>.",
          ],
          retenir: [
            "Chaîne d'information : <b>ACQUÉRIR</b> (récepteur infrarouge, capteur de distance, détecteur de ligne) → <b>TRAITER</b> (carte microcontrôleur) → <b>COMMUNIQUER</b> (câbles / pistes de cuivre).",
            "Les consignes de l'utilisateur (interrupteur, télécommande) entrent dans la chaîne d'information ; la LED donne une information à l'utilisateur.",
            "Chaîne d'énergie : <b>ALIMENTER</b> (piles / batterie) → <b>DISTRIBUER</b> (câbles / pistes de cuivre) → <b>CONVERTIR</b> (moteurs) → <b>TRANSMETTRE</b> (engrenages) → les roues font avancer le robot.",
            "La carte envoie un <b>ordre</b> à la chaîne d'énergie : c'est le lien entre les deux chaînes.",
          ],
        },
      ],
    },
    {
      titre: "Partie 2 — Découverte du concours, organisation de l'équipe et planification",
      note: "En équipe : comprendre ce qui est attendu, se répartir les rôles et planifier le travail jusqu'à la rencontre inter-collèges.",
      activites: [
        {
          titre: "Découvrir le concours et analyser le règlement",
          objectif: "Comprendre les 4 épreuves, les contraintes et les critères de réussite.",
          illustration: { src:"assets/img/br/activite-reglement-exigences.svg", alt:"Du règlement au diagramme des exigences : l'exigence « Concours » se décompose en exigences pour la vitesse, les défis, le SUMO et la revue de projet." },
          docs: [{ label:"Règlement (PDF)", url:"docs/reglement-blaise-robotics-2026-2027.pdf" }],
          outils: [
            { label:"Lancer l'appli « Du règlement au cahier des charges »", url:"https://ralba62.github.io/blaise-robotics-cdc/" },
            { label:"Page du concours", url:"concours.html" },
            { label:"Site officiel Blaise Robotics", url:"https://pedagogie.ac-lille.fr/blaiserobotics/" },
          ],
          chezMoi: [
            "Lis la <b>page du concours</b> puis le <b>règlement</b>.",
            "Ouvre l'appli <b>« Du règlement au cahier des charges »</b> et écris le nom de ton équipe en haut.",
            "Étape 1 : trie chaque extrait du règlement, <b>exigence</b> ou simple <b>information</b>. Étape 2 : range les exigences dans la <b>carte mentale</b> (équipe, vitesse, défis, SUMO, revue de projet).",
            "Étape 3 : assemble le <b>diagramme des exigences</b> (SysML). Étape 4 : imprime ou exporte le <b>cahier des charges</b> de ton équipe. Clique sur <b>Vérifier</b> à chaque étape.",
            "Ton travail est enregistré sur l'appareil : tu peux reprendre plus tard. Note enfin les éléments du mBot à savoir programmer pour les épreuves 1 et 2.",
          ],
          retenir: [
            "Le <b>règlement</b> joue le rôle de <b>cahier des charges</b> : il fixe ce qui est attendu et les contraintes à respecter.",
            "Une <b>exigence</b> dit ce que l'équipe, le robot ou le dispositif <b>doit</b> faire ou respecter ; une information ne fait qu'expliquer.",
            "Le <b>diagramme des exigences</b> (SysML) range les exigences par thème et les numérote : c'est la base du cahier des charges.",
            "4 épreuves : <b>vitesse</b>, <b>défis</b>, <b>SUMO</b> et <b>revue de projet</b>, sur un total de 80 points.",
          ],
        },
        {
          titre: "Constituer et organiser l'équipe",
          objectif: "Former l'équipe, choisir un nom et un logo, répartir les rôles.",
          illustration: { src:"assets/img/br/activite-equipe.svg", alt:"Une équipe de 5 élèves maximum, mixte, avec des rôles : responsable, programmation, SUMO et CAO, diaporama, oral." },
          outils: [
            { label:"Lancer l'appli « Notre équipe »", url:"https://ralba62.github.io/blaise-robotics-equipe/" },
            { label:"Règlement : constitution des équipes", url:"concours.html#reglement" },
          ],
          chezMoi: [
            "Rappel : 5 élèves maximum, équipe <b>mixte</b>, un nom et un logo en lien avec le concours.",
            "Ouvrez l'appli <b>« Notre équipe »</b> sur un seul ordinateur pour toute l'équipe et suivez les étapes : les <b>membres</b>, le <b>nom et la devise</b>, le <b>chef d'équipe</b>, les <b>rôles</b> (avec un quiz pour chacun), le <b>logo</b>, puis le <b>bilan</b>.",
            "Le travail est enregistré sur l'ordinateur utilisé : pour le reprendre ailleurs, exportez-le puis rouvrez-le avec <b>📂 Ouvrir</b>.",
            "Si tu étais absent : demande à ton équipe quel rôle t'a été confié et note-le.",
          ],
          retenir: [
            "Chaque membre a un <b>rôle</b> et des <b>responsabilités</b> ; le responsable coordonne le travail de l'équipe.",
          ],
        },
        {
          titre: "Planifier le projet",
          objectif: "Découper le projet en tâches et les placer sur un planning.",
          illustration: { src:"assets/img/br/activite-planning.svg", alt:"Un planning sur 6 semaines avec les tâches de chacun et des revues de projet pour faire le point." },
          outils: [{ label:"Les 4 étapes du projet", url:"concours.html" }],
          chezMoi: [
            "Liste les tâches du projet à partir des 4 étapes conseillées par le règlement.",
            "Pour chaque tâche : qui la fait, combien de séances, pour quand.",
            "Place les tâches sur un <b>planning</b> en prévoyant des <b>revues de projet</b> pour faire le point.",
          ],
          retenir: [
            "Un <b>planning</b> répartit les tâches dans le temps et entre les membres de l'équipe.",
            "Les <b>revues de projet</b> permettent de faire le point et d'ajuster le planning en cas de retard.",
          ],
        },
      ],
    },
    {
      titre: "Partie 3 — Préparation des épreuves",
      note: "En équipe : préparer les quatre épreuves de la rencontre inter-collèges.",
      activites: [
        {
          titre: "Épreuve 1 : vitesse",
          objectif: "Programmer le mBot pour suivre la ligne, éviter les obstacles et s'arrêter seul, le plus vite possible.",
          illustration: { src:"assets/img/br/activite-vitesse.svg", alt:"Le parcours de l'épreuve de vitesse : suivre la ligne, éviter l'obstacle et s'arrêter seul à l'arrivée, le plus vite possible." },
          outils: [
            { label:"Vittascience — mBot", url:"https://fr.vittascience.com/mBot/" },
            { label:"mBlock en ligne", url:"https://ide.mblock.cc/" },
            { label:"Règles de l'épreuve", url:"concours.html#epreuves" },
          ],
          chezMoi: [
            "Écris l'<b>algorithme</b> du parcours : suivre la ligne, contourner l'obstacle, s'arrêter en fin de piste.",
            "Programme-le en utilisant des <b>variables</b> (vitesse, distance) et des <b>sous-programmes</b> (suivre la ligne, contourner) : c'est bonifié par le jury.",
            "Teste sur la piste en classe, chronomètre et améliore (3 essais, +5 s par pénalité).",
          ],
          retenir: [
            "Un <b>sous-programme</b> regroupe des instructions sous un nom : le programme est plus lisible et plus facile à améliorer.",
          ],
        },
        {
          titre: "Épreuve 2 : défis",
          objectif: "S'entraîner aux défis de programmation de difficulté croissante.",
          illustration: { src:"assets/img/br/activite-defis.svg", alt:"Des défis de plus en plus difficiles : déplacements, capteurs, puis capteur de lumière, LED et buzzer." },
          outils: [
            { label:"Ressources mBot du concours", url:"https://pedagogie.ac-lille.fr/blaiserobotics/ressources/ressources-programmation-mbot/" },
            { label:"Vittascience — mBot", url:"https://fr.vittascience.com/mBot/" },
          ],
          chezMoi: [
            "Refais les défis de la partie 1 sans regarder la correction.",
            "Entraîne-toi sur les éléments non encore vus : <b>capteur de luminosité</b>, <b>LED</b> de la carte et <b>buzzer</b>.",
          ],
        },
        {
          titre: "Épreuve 3 : SUMO",
          objectif: "Concevoir, modéliser et fabriquer un dispositif pour pousser le robot adverse.",
          illustration: { src:"assets/img/br/activite-sumo.svg", alt:"Le mBot équipé de son dispositif pousse le robot adverse hors de l'arène. Le dispositif est conçu par les élèves, amovible, non motorisé, tient dans une boîte A4 et respecte une démarche durable." },
          outils: [
            { label:"Modèles 3D du mBot", url:"https://pedagogie.ac-lille.fr/blaiserobotics/ressources/modeles-3d/" },
            { label:"Tinkercad", url:"https://www.tinkercad.com" },
            { label:"Contraintes de l'épreuve", url:"concours.html#epreuves" },
          ],
          chezMoi: [
            "Relis les contraintes : amovible, non motorisé, sans kit du commerce, mBot équipé dans une boîte A4, démarche de développement durable.",
            "Dessine plusieurs <b>croquis</b> de solutions, puis choisissez-en une en équipe.",
            "Modélise le dispositif en <b>CAO</b> (Tinkercad) à partir du modèle 3D du mBot.",
            "Fabrique et teste le prototype au collège ou au FabLab.",
          ],
          retenir: [
            "Le dispositif est conçu <b>entièrement par les élèves</b> : le professeur n'intervient pas dans vos choix.",
          ],
        },
        {
          titre: "Épreuve 4 : revue de projet (oral)",
          objectif: "Préparer un diaporama et une présentation orale de 5 minutes, puis 10 minutes de questions.",
          illustration: { src:"assets/img/br/activite-revue.svg", alt:"La revue de projet : 5 minutes d'oral avec un diaporama, puis 10 minutes de questions. La présentation est apportée en PDF sur clé USB, sans Internet." },
          docs: [
            { label:"Cours : chaînes d'information et d'énergie", url:"docs/br/chaines-info-energie.pdf" },
            { label:"Exercice : les chaînes du mBot", url:"docs/br/chaines-mbot-exercice.pdf" },
          ],
          outils: [
            { label:"Revoir l'activité 1.6 : les chaînes du mBot", url:"applis/chaines-mbot.html" },
            { label:"LibreOffice (Impress)", url:"https://fr.libreoffice.org" },
            { label:"Canva (dans le GAR, depuis l'ENT)", url:"https://www.canva.com/fr_fr/" },
          ],
          chezMoi: [
            "Prépare ta partie du diaporama avec <b>LibreOffice Impress</b> ou <b>Canva</b> (dans le GAR, depuis l'ENT, si le collège l'a activé).",
            "⚠️ Pas d'Internet le jour de la finale : exporte la présentation en <b>PDF</b> et mets-la sur une <b>clé USB</b>.",
            "Contenu attendu : l'équipe et les rôles, les <b>chaînes d'information et d'énergie du mBot</b>, l'algorithme de l'épreuve de vitesse, le dispositif SUMO et sa modélisation, un exemple concret de robotique.",
            "Entraîne-toi à présenter sans lire, en respectant les 5 minutes.",
          ],
          retenir: [
            "Chaîne d'information : <b>ACQUÉRIR</b> (récepteur infrarouge, capteur de distance, détecteur de ligne) → <b>TRAITER</b> (carte microcontrôleur) → <b>COMMUNIQUER</b> (câbles / pistes de cuivre).",
            "Chaîne d'énergie : <b>ALIMENTER</b> (piles / batterie) → <b>DISTRIBUER</b> (câbles / pistes de cuivre) → <b>CONVERTIR</b> (moteurs) → <b>TRANSMETTRE</b> (engrenages) → les roues font avancer le robot.",
            "Ce travail peut être réutilisé pour l'<b>oral du DNB</b>.",
          ],
        },
      ],
    },
  ],
  // activites est rempli automatiquement à partir des parties (ne pas modifier)
  activites: [],


  mots: ["Algorithme", "Programme", "Programmation par blocs", "Capteur", "Actionneur", "Capteur à ultrasons", "Suiveur de ligne", "Microcontrôleur", "Boucle", "Condition", "Variable", "Chaîne d'information", "Chaîne d'énergie", "Sous-programme (fonction)", "Revue de projet", "Cahier des charges", "Exigence", "Diagramme des exigences"],

  entrainement: [
    { sujet:"tapis-de-course", questions:[{ n:3, label:"compléter la chaîne d'énergie" }, { n:5, label:"compléter le programme" }] },
    { sujet:"echographe", questions:[{ n:1, label:"flux d'énergie et d'information" }, { n:4, label:"compléter le programme de la LED" }] },
    { sujet:"velo-hydrofoil", questions:[{ n:1, label:"fonctions et solutions techniques" }, { n:2, label:"compléter les chaînes d'information et d'énergie" }, { n:4, label:"compléter le programme de la LED (conditions)" }] },
  ],
});
