    /* ===== Configuration ===== */
    const LOGIN_URL = "login.html";
    const BASE = new URL("./", location.href).href;   /* dossier du portail (itnc, puis itnb) : aucune adresse a changer */
    const KEY = "talco_session", PK = "talco_prefs", WK = "talco_wp";
    const AUTH_I = 1;   // le compte vit sur itn-2 (app « p1 », comme login.html)
    const CONFIGS = [
      { apiKey: "AIzaSyDSlrxGsR6SyAlTDkTecOo_WZQafIrCRzI", authDomain: "itn-1-b2660.firebaseapp.com", databaseURL: "https://itn-1-b2660-default-rtdb.europe-west1.firebasedatabase.app", projectId: "itn-1-b2660", appId: "1:1014813288647:web:1dd6fac88435d63650b6e2" },
      { apiKey: "AIzaSyABc0-3-D4kTgnH4-He_yEO8km45ah0BqY", authDomain: "itn-2-fa6a9.firebaseapp.com", databaseURL: "https://itn-2-fa6a9-default-rtdb.europe-west1.firebasedatabase.app", projectId: "itn-2-fa6a9", storageBucket: "itn-2-fa6a9.firebasestorage.app", messagingSenderId: "599829214627", appId: "1:599829214627:web:a82b6c70638db8ddda1616" },
      { apiKey: "AIzaSyALu9n3ksX-0mN4u8reRBpFkWAUsVsGswA", authDomain: "itn-3-1b09f.firebaseapp.com", databaseURL: "https://itn-3-1b09f-default-rtdb.europe-west1.firebasedatabase.app", projectId: "itn-3-1b09f", appId: "1:105336373207:web:238065cbea49453d4d1592" },
      { apiKey: "AIzaSyBnD2qS2TLKvFRFTi5HxWMIo4CPXaQ3FVM", authDomain: "itn-4-4a63e.firebaseapp.com", databaseURL: "https://itn-4-4a63e-default-rtdb.europe-west1.firebasedatabase.app", projectId: "itn-4-4a63e", appId: "1:764157056750:web:38fdbe924f9518273ec5ff" },
      { apiKey: "AIzaSyDjGRuEWDzbxuzFEdcdG465TRdV5KXRcAA", authDomain: "itn-5-fd577.firebaseapp.com", databaseURL: "https://itn-5-fd577-default-rtdb.europe-west1.firebasedatabase.app", projectId: "itn-5-fd577", appId: "1:644450805208:web:0451fbbe95848ec2417ead" }
    ];
    /* Services intégrés en iframe (chemin relatif à BASE). Sans entrée = « Bientôt ». */
    const SERVICES = {
      Administration: "administration/", Cloud: "cloud/", Exchange: "exchange-3/", Intelligence: "../talco-ia/", Map: "carte/",
      "Mobilités": "talcom/", Music: "../musica/", Musimix: "../mix/", News: "news/", Player: "player/",
      Prog: "prog/", Store: "store/", InterimCloud: "../clint/", "GTA VI": "../car/", DNW: "../td/", "Générateur EDT": "../edt/", Awake: "../aw/", Time: "time/", Watcher: "../yt/", Word: "word/"
    };
