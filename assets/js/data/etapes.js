/* ==========================================================
   ✎ ACTIVITÉS PAS À PAS — ce que l'élève fait, dans l'ordre, avec le bon bouton à chaque étape.
   Clé = identifiant de l'activité (comme dans distance.js).
   Une étape : { t: texte (HTML autorisé), l: [numéros des liens], cahier: true }
     l      : liens de l'activité affichés sous l'étape. Les liens sont numérotés dans l'ordre
              où ils sont écrits dans le chapitre : d'abord « docs », puis « outils » (0, 1, 2…).
     cahier : affiche le bouton « ✏️ Mon cahier » sous l'étape.
   Les liens qui ne sont dans aucune étape vont dans « Plus de ressources ».
   Une activité absente de ce fichier garde l'affichage simple (ses étapes « chezMoi »).
   ========================================================== */
window.ETAPES = {
  /* ---------------- Chapitre 1 ---------------- */
  "chap1/adresse-ip-debit-et-table-de-routage": [
    { t: "Ouvre la fiche de l'activité 1 : ce sont les questions auxquelles tu vas répondre.", l: [0] },
    { t: "Regarde les vidéos ressources sur ELEA (connecte-toi d'abord à l'ENT si ELEA le demande).", l: [1] },
    { t: "Réponds aux questions <b>1.a à 1.d</b> dans ton cahier : adresse IP, table de routage, unités de débit.", cahier: true },
    { t: "Réponds aux questions <b>2.a à 2.c</b>. Pour t'aider : l'aide réseau et les deux fiches de connaissances.", l: [2, 3, 4] },
  ],
  "chap1/configurer-un-reseau-avec-filius": [
    { t: "Installe <b>Filius</b>, ou ouvre le <b>simulateur réseau en ligne</b> : rien à installer, il marche aussi sur tablette. Ni ordinateur ni tablette ? Fais cette activité au CDI, ou passe à l'activité 3.", l: [2, 3] },
    { t: "Suis la fiche de l'activité 2 et les vidéos Filius pour créer le réseau de la salle de technologie.", l: [0, 1] },
    { t: "Configure les adresses IP des ordinateurs et des serveurs, puis les passerelles et le routeur." },
    { t: "Teste la communication : lance une commande <b>ping</b> d'un ordinateur vers un serveur." },
  ],
  "chap1/lire-et-comprendre-le-choix-d-un-chemin": [
    { t: "Ouvre la fiche de l'activité 3 et le <b>réseau virtuel (complet)</b>.", l: [0, 1] },
    { t: "Ouvre ton cahier : tu y réponds au fur et à mesure.", cahier: true },
    { t: "<b>Question 1</b> : retrouve le réseau de chaque adresse IP (les trois premiers nombres sont communs à un même réseau)." },
    { t: "<b>Question 2</b> : envoie un fichier de Léa vers un ordinateur du même réseau et observe le trajet." },
    { t: "<b>Question 3</b> : dans l'onglet « Trafic », fais varier le volume de trafic, note le chemin retenu et son débit, puis active la panne du routeur R1." },
    { t: "<b>Question 4</b> : retrouve à quel chemin correspond chaque table de routage mystère." },
  ],

  /* ---------------- Chapitre 2 ---------------- */
  "chap2/les-menaces-dans-le-cyberespace": [
    { t: "Ouvre ton cahier : tu y réponds directement, pas besoin d'imprimer la fiche.", l: [0], cahier: true },
    { t: "Ouvre les documents de l'activité sur ELEA (connecte-toi d'abord à l'ENT).", l: [1] },
    { t: "<b>Exercice 1</b> : associe chaque mot à sa définition (le glossaire du site peut t'aider)." },
    { t: "<b>Exercices 2 et 3</b> : complète le tableau des trois couches du cyberespace et classe les menaces." },
    { t: "<b>Exercices 4 et 5</b> : données personnelles, cookies, puis le schéma du pharming. Pour t'aider : les fiches de connaissances.", l: [2, 3] },
  ],
  "chap2/mission-mot-de-passe": [
    { t: "Ouvre ton cahier : il contient la fiche de l'activité. En classe, on travaille en binôme ; seul, c'est possible aussi.", l: [0], cahier: true },
    { t: "Ouvre l'appli <b>Mission mot de passe</b> et réalise les 6 défis dans l'ordre.", l: [1] },
    { t: "Complète le cahier au fur et à mesure et recopie le <b>code secret</b> de chaque défi." },
    { t: "⚠️ Ne tape jamais un de tes vrais mots de passe dans l'appli." },
  ],
  "chap2/48-h-apres-l-attaque": [
    { t: "Ouvre le carnet d'enquête dans ton cahier (ou imprime la fiche si tu préfères).", l: [0], cahier: true },
    { t: "Ouvre l'appli <b>« 48 h après l'attaque »</b> : le collège a été piraté, tu suis Claude pendant 48 h.", l: [1] },
    { t: "Quand l'appli affiche « À noter sur la fiche », recopie l'information dans la case indiquée (1A, 1B…). Le bouton « Mes notes » permet de la revoir." },
    { t: "À la fin de chaque chapitre de l'appli, recopie la <b>clé</b> affichée à droite du titre : elle ne s'affiche qu'une fois." },
    { t: "Fais les 5 chapitres de l'appli, puis le bonus : le mail piège." },
  ],

  /* ---------------- Projet Blaise Robotics — partie 1 ---------------- */
  "projet-br/decouvrir-le-mbot-capteurs-et-actionneurs": [
    { t: "Lis les deux fiches : <b>capteurs</b> et <b>actionneurs</b> du mBot.", l: [0, 1] },
    { t: "Ouvre l'appli <b>Découverte du mBot</b> : explore le robot, puis fais l'onglet « Classer » et le quiz.", l: [2] },
    { t: "Réponds aux questions dans ton cahier.", cahier: true },
  ],
  "projet-br/algorithme-et-defi-1": [
    { t: "Lis la fiche sur l'<b>algorithme</b>.", l: [0] },
    { t: "<b>Défi 1</b> : le mBot attend l'appui sur le bouton, avance pendant 5 secondes puis s'arrête. Écris d'abord l'algorithme dans ton cahier.", cahier: true },
    { t: "Programme-le en blocs dans <b>Vittascience</b> (ou mBlock en ligne).", l: [1, 2] },
    { t: "Pas de robot chez toi ? Teste-le dans le simulateur (voir « Tu travailles à distance ? » plus bas) et fais une capture d'écran de ton programme." },
  ],
  "projet-br/defis-2-et-3-se-deplacer-avec-une-boucle": [
    { t: "<b>Défi 2</b> : après l'appui sur le bouton, le mBot fait 4 fois : avancer 2 s, tourner à gauche 0,5 s, avancer 2 s, tourner à droite 0,5 s (tous à 50 %)." },
    { t: "<b>Défi 3</b> : même parcours, mais les LED indiquent la direction : les 2 LED en vert quand il avance, seulement la gauche quand il tourne à gauche, seulement la droite quand il tourne à droite." },
    { t: "Écris l'algorithme dans ton cahier, puis programme-le dans Vittascience avec un bloc <b>répéter 4 fois</b>.", l: [0], cahier: true },
  ],
  "projet-br/defi-4-le-capteur-a-ultrasons": [
    { t: "Lis la fiche sur le <b>capteur à ultrasons</b>.", l: [0] },
    { t: "<b>Défi 4</b> : après l'appui sur le bouton, le mBot avance à 50 % et s'arrête dès que la distance devant lui est inférieure à 20 cm." },
    { t: "Écris l'algorithme dans ton cahier, puis le programme dans Vittascience (blocs « attendre jusqu'à » ou « si… alors »).", l: [1], cahier: true },
  ],
  "projet-br/defi-5-le-suiveur-de-ligne": [
    { t: "Lis la fiche sur le <b>suiveur de ligne</b>.", l: [0] },
    { t: "<b>Défi 5</b> : le robot avance sur une piste blanche et s'arrête quand il voit du noir à gauche ET à droite." },
    { t: "Écris l'algorithme dans ton cahier, puis programme-le dans Vittascience avec une boucle « pour toujours » et un « si… alors… sinon ».", l: [1], cahier: true },
  ],
  "projet-br/les-chaines-d-information-et-d-energie-du-mbot": [
    { t: "Lis le cours sur les chaînes d'information et d'énergie.", l: [0] },
    { t: "Ouvre l'<b>activité interactive</b> et fais les 4 étapes. À chaque étape, clique sur « Vérifier » et corrige les erreurs en rouge avant de continuer.", l: [3] },
    { t: "Réponds aux questions dans ton cahier.", cahier: true },
    { t: "En classe : complète l'exercice papier en découpant et collant les vignettes.", l: [1, 2] },
  ],
};
