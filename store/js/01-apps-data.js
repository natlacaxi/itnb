/* Liste des applis (descriptions et couleurs du portail). install=true : le bouton « Installer » installe le LOGIN de l'appli (jamais le site secret). */
TS.apps = [
 {
  "id": "exchange",
  "name": "TalcoExchange",
  "tag": "Messagerie du GroupeTalco : discussions, amis et appels.",
  "cat": "Communication",
  "folder": "exchange-3",
  "c1": "#059669",
  "c2": "#10b981",
  "install": true,
  "base": "../exchange-3/"
 },
 {
  "id": "cloud",
  "name": "TalcoCloud",
  "tag": "Stockage ultra-sécurisé & infrastructure cloud.",
  "cat": "Productivité",
  "folder": "cloud",
  "c1": "#2563eb",
  "c2": "#38bdf8",
  "install": true,
  "base": "../cloud/"
 },
 {
  "id": "word",
  "name": "TalcoWord",
  "tag": "Traitement de texte, fautes de frappe & correcteur.",
  "cat": "Productivité",
  "folder": "word",
  "c1": "#0891b2",
  "c2": "#67e8f9",
  "install": true,
  "base": "../word/"
 },
 {
  "id": "time",
  "name": "TalcoTime",
  "tag": "Gestion du temps, chronométrie & plannings.",
  "cat": "Productivité",
  "folder": "time",
  "c1": "#7c3aed",
  "c2": "#a78bfa",
  "install": true,
  "base": "../time/"
 },
 {
  "id": "prog",
  "name": "TalcoProg",
  "tag": "Éditeur de code HTML, CSS, JS, Python, C++ et Kotlin.",
  "cat": "Outils",
  "folder": "prog",
  "c1": "#4f46e5",
  "c2": "#818cf8",
  "install": true,
  "base": "../prog/"
 },
 {
  "id": "map",
  "name": "TalcoMap",
  "tag": "Cartographie de précision & géolocalisation.",
  "cat": "Voyage",
  "folder": "carte",
  "c1": "#ca8a04",
  "c2": "#fbbf24",
  "install": true,
  "base": "../carte/"
 },
 {
  "id": "talcom",
  "name": "TalcoMobilités",
  "tag": "Solutions de déplacement intelligents & trajets.",
  "cat": "Voyage",
  "folder": "talcom",
  "c1": "#0284c7",
  "c2": "#38bdf8",
  "install": true,
  "base": "../talcom/"
 },
 {
  "id": "news",
  "name": "TalcoNews",
  "tag": "Actualités & flux d’information en continu.",
  "cat": "Médias",
  "folder": "news",
  "c1": "#be123c",
  "c2": "#fb7185",
  "install": true,
  "base": "../news/"
 },
 {
  "id": "player",
  "name": "TalcoPlayer",
  "tag": "Lecteur multimédia universel HD/4K.",
  "cat": "Médias",
  "folder": "player",
  "c1": "#dc2626",
  "c2": "#f87171",
  "install": true,
  "base": "../player/"
 },
 {
  "id": "music",
  "name": "TalcoMusic",
  "tag": "Streaming audio & création sonore haute fidélité.",
  "cat": "Médias",
  "folder": "musica",
  "c1": "#1e1b4b",
  "c2": "#4c1d95",
  "install": false,
  "base": "../../musica/"
 },
 {
  "id": "musimix",
  "name": "TalcoMusimix",
  "tag": "Mixage audio & création de mix musicaux.",
  "cat": "Médias",
  "folder": "mix",
  "c1": "#be185d",
  "c2": "#f472b6",
  "install": false,
  "base": "../../mix/"
 },
 {
  "id": "intelligence",
  "name": "TalcoIntelligence",
  "tag": "Intelligence artificielle & agents génératifs.",
  "cat": "Outils",
  "folder": "talco-ia",
  "c1": "#6d28d9",
  "c2": "#818cf8",
  "install": false,
  "base": "../../talco-ia/"
 },
 {
  "id": "watcher",
  "name": "TalcoWatcher",
  "tag": "Surveillance & analyse de données temps réel.",
  "cat": "Outils",
  "folder": "yt",
  "c1": "#d97706",
  "c2": "#f59e0b",
  "install": false,
  "base": "../../yt/"
 },
 {
  "id": "interimcloud",
  "name": "TalcoInterimCloud",
  "tag": "Le bloc-notes en ligne : dossiers, étiquettes, code à 6 chiffres et synchronisation en temps réel.",
  "cat": "Productivité",
  "folder": "clint",
  "c1": "#0ea5e9",
  "c2": "#6366f1",
  "install": false,
  "base": "../../clint/",
  "icon": "icon.svg"
 },
 {
  "id": "gta6",
  "name": "GTA VI",
  "tag": "Grand Talco Auto VI : jeu d’action en ville ouverte — conduite, missions et courses-poursuites.",
  "cat": "Jeux",
  "folder": "car",
  "c1": "#7e22ce",
  "c2": "#f43f5e",
  "install": false,
  "base": "../../car/",
  "icon": "logo.png"
 },
 {
  "id": "dnw",
  "name": "TalcoDNW",
  "tag": "Talco-Distancial Networks Working : pilote tes écrans à distance — prompteur et présentation, code à 6 chiffres.",
  "cat": "Outils",
  "folder": "td",
  "c1": "#0f766e",
  "c2": "#22d3ee",
  "install": false,
  "base": "../../td/",
  "icon": "icons/logo-96.png"
 },
 {
  "id": "edt",
  "name": "Générateur EDT",
  "tag": "Éditeur d’emploi du temps : cours, couleurs, absences, jours fériés, export PDF. Fonctionne hors ligne.",
  "cat": "Productivité",
  "folder": "edt",
  "c1": "#00a7b5",
  "c2": "#2f6bff",
  "install": false,
  "base": "../../edt/",
  "icons": [
   "icon-192.png",
   "icons/icon-192.png",
   "favicon.ico"
  ]
 },
 {
  "id": "awake",
  "name": "TalcoAwake",
  "tag": "L’alarme qui te réveille pour de bon : appuie pour prouver que tu es réveillé. Utilisable sans internet.",
  "cat": "Outils",
  "folder": "aw",
  "c1": "#7c3aed",
  "c2": "#f43f5e",
  "install": false,
  "base": "../../aw/",
  "icons": [
   "icons/icon-192.png",
   "icon-192.png",
   "favicon.ico"
  ]
 },
 {
  "id": "portail",
  "name": "TalcoITN",
  "tag": "Le portail : toutes les applis Talco au même endroit.",
  "cat": "Outils",
  "folder": "",
  "c1": "#2f6bff",
  "c2": "#a855f7",
  "install": false,
  "base": "../"
 }
];
TS.cats = ["Toutes", "Communication", "Productivité", "Outils", "Voyage", "Médias", "Jeux"];
