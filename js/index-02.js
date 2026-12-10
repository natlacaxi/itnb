    const MODULES = [
      ["Administration", "Gestion administrative centralisée.", "#64748b,#94a3b8"],
      ["Arts", "Création graphique, galerie & médias numériques.", "#a855f7,#d946ef"],
      ["Calendar", "Agenda synchronisé & gestion d’évènements.", "#ea580c,#f59e0b"],
      ["Cloud", "Stockage ultra-sécurisé & infrastructure cloud.", "#2563eb,#38bdf8"],
      ["Control", "Panneau de contrôle & pilotage système.", "#06b6d4,#22d3ee"],
      ["Enseignement", "Plateforme éducative & cours interactifs.", "#16a34a,#34d399"],
      ["Exchange", "Plateforme d’échanges & transactions fluides.", "#059669,#10b981"],
      ["Finance", "Gestion financière, budgets & analytiques.", "#0d9488,#2dd4bf"],
      ["Intelligence", "Intelligence artificielle & agents génératifs.", "#6d28d9,#818cf8"],
      ["Map", "Cartographie de précision & géolocalisation.", "#ca8a04,#fbbf24"],
      ["Mobilités", "Solutions de déplacement intelligents & trajets.", "#0284c7,#38bdf8"],
      ["Music", "Streaming audio & création sonore haute fidélité.", "#1e1b4b,#4c1d95"],
      ["Musimix", "Mixage audio & création de mix musicaux.", "#be185d,#f472b6"],
      ["News", "Actualités & flux d’information en continu.", "#be123c,#fb7185"],
      ["Player", "Lecteur multimédia universel HD/4K.", "#dc2626,#f87171"],
      ["Prog", "Environnement de développement & outils de dev.", "#4f46e5,#818cf8"],
      ["Scientis", "Recherche avancée, calculs & data science.", "#0f766e,#14b8a6"],
      ["InterimCloud", "Bloc-notes en ligne : dossiers, étiquettes, code à 6 chiffres, synchro temps réel.", "#0ea5e9,#6366f1"],
      ["GTA VI", "Grand Talco Auto VI : jeu d’action en ville ouverte.", "#7e22ce,#f43f5e"],
      ["DNW", "Talco-Distancial Networks Working : prompteur et présentation à distance.", "#0f766e,#22d3ee"],
      ["Générateur EDT", "Éditeur d’emploi du temps : cours, couleurs, absences, export PDF.", "#00a7b5,#2f6bff"],
      ["Awake", "L’alarme qui te réveille pour de bon.", "#7c3aed,#f43f5e"],
      ["Store", "Installez toutes les applis Talco, sans connexion.", "#6d28d9,#ec4899"],
      ["Time", "Gestion du temps, chronométrie & plannings.", "#7c3aed,#a78bfa"],
      ["Watcher", "Surveillance & analyse de données temps réel.", "#d97706,#f59e0b"],
      ["Word", "Traitement de texte, fautes de frappe & correcteur.", "#0891b2,#67e8f9"]
    ];
    const NAMES = MODULES.map(m => m[0]);
    const BYNAME = Object.fromEntries(MODULES.map((m, i) => [m[0], m]));
    const DEF = { color: "#22d3ee", blur: 0, op: 100, order: [] };

    /* ===== Firebase ===== */
    const $ = s => document.querySelector(s);
    const apps = CONFIGS.map((c, i) => firebase.initializeApp(c, "p" + i));
    const auths = apps.map(a => a.auth()), dbs = apps.map(a => a.database());
    /* Bannière du haut : texte, défilement et couleur réglés depuis TalcoAdministration (itn-2 > status/banner, lecture publique) */
    dbs[AUTH_I].ref("status/banner").on("value", snap => {
      const b = snap.val(), el = document.getElementById("prov");
      if (!b || !el) return;
      if (!b.on) { el.style.display = "none"; return }
      el.style.display = ""; el.className = b.tone ? "tone-" + b.tone : "";
      el.textContent = "";
      if (b.scroll) { const w = document.createElement("div"); w.className = "mq"; const sp = document.createElement("span"); sp.textContent = b.text || ""; w.appendChild(sp); el.appendChild(w) }
      else el.textContent = b.text || "";
    }, () => { });
    $("#cnt").textContent = MODULES.length;
    $("#subc").textContent = MODULES.length + " modules, classés de A à Z, qui composent la plateforme";

    /* Statut des serveurs */
    $("#dots").innerHTML = dbs.map(() => "<i></i>").join("");
    dbs.forEach((d, i) => d.ref(".info/connected").on("value", s => {
      $("#dots").children[i].classList.toggle("up", !!s.val());
      $("#srv").textContent = $("#dots").querySelectorAll(".up").length + "/5";
    }));
