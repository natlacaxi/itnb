    /* ===== Préférences (ordre, couleur, verre, opacité, fond) ===== */
    let ME = null, P = Object.assign({}, DEF), WP = "";
    try { Object.assign(P, JSON.parse(localStorage.getItem(PK)) || {}) } catch (e) { }
    try { WP = localStorage.getItem(WK) || "" } catch (e) { }
    const order = () => { const o = (P.order || []).filter(n => NAMES.includes(n)); NAMES.forEach(n => { if (!o.includes(n)) o.push(n) }); return o };
    function applyPrefs() {
      const r = document.documentElement.style;
      P.color === "#22d3ee" ? r.removeProperty("--cy") : P.color === "#22d3ee" ? r.removeProperty("--cy") : P.color === "#22d3ee" ? r.removeProperty("--cy") : P.color === "#22d3ee" ? r.removeProperty("--cy") : P.color === "#22d3ee" ? r.removeProperty("--cy") : r.setProperty("--cy", P.color);   /* couleur par defaut = bleu systeme Apple */   /* couleur par defaut = bleu systeme Apple */   /* couleur par defaut = bleu systeme Apple */   /* couleur par defaut = bleu systeme Apple */   /* couleur par defaut = bleu systeme Apple */ r.setProperty("--blur", P.blur + "px"); r.setProperty("--op", P.op / 100);
      $("#wp").style.backgroundImage = WP ? "url(" + WP + ")" : "none";
    }
    let tmr;
    function persist() {
      try { localStorage.setItem(PK, JSON.stringify(P)) } catch (e) { }
      if (!ME) return;
      clearTimeout(tmr);
      tmr = setTimeout(() => dbs[AUTH_I].ref("users/" + ME.uid + "/prefs")
        .set({ color: P.color, blur: +P.blur, op: +P.op, order: order().join(",") }).catch(() => { }), 600);
    }

    /* ===== Grille ===== */
    const L = n => n.slice(0, 1);
    const disp = n => (["GTA VI", "Générateur EDT"].includes(n) ? n : "Talco" + n);   /* ces noms n'ont pas le préfixe Talco */
    const urlOf = n => SERVICES[n] ? new URL(SERVICES[n], BASE).href : null;
    function renderGrid() {
      $("#grid").innerHTML = order().map((name, k) => {
        const m = BYNAME[name], [a, b] = m[2].split(","), emo = name === "Music", soon = !SERVICES[name];
        return `<button class="m${soon ? " soon" : ""}" data-n="${name}" data-s="${("talco" + name + " " + m[1]).toLowerCase()}">
    <span class="n">${L(name)} · ${String(k + 1).padStart(2, "0")}</span>
    <div class="ic" style="background:linear-gradient(145deg,${a},${b})"><b${emo ? ' class="em"' : ""}>${emo ? "🎵" : L(name)}</b></div>
    <h3>${disp(name)}${soon ? "<small>Bientôt</small>" : ""}</h3><p>${m[1]}</p></button>`;
      }).join("") + `<div class="m more"><div class="plus">+</div><b>Et bien d’autres…</b><span>De nouvelles fonctionnalités seront ajoutées très prochainement.</span></div>`;
      /* Favicon de chaque service si disponible (sinon la lettre reste affichée) */
      document.querySelectorAll(".m[data-n] .ic").forEach(el => {
        const u = urlOf(el.parentNode.dataset.n); if (!u) return;
        const c = [u + "icon-192.png", u + "favicon.ico", u + "icons/icon-192.png", u + "icons/favicon-48.png", u + "icon.svg", u + "logo.png", u + "icons/logo-96.png"];
        (function next(i) {
          if (i >= c.length) return;
          const im = new Image();
          im.onload = () => { if (im.naturalWidth >= 16) { el.innerHTML = ""; el.style.background = "#0b1020"; el.appendChild(im) } else next(i + 1) };
          im.onerror = () => next(i + 1);
          im.src = c[i];
        })(0);
      });
      filter();
    }
    function filter() {
      const v = $("#q").value.trim().toLowerCase(); let n = 0;
      document.querySelectorAll(".m[data-n]").forEach(b => { const ok = !v || b.dataset.s.includes(v); b.style.display = ok ? "" : "none"; if (ok) n++ });
      $("#none").style.display = n ? "none" : "block";
    }
    $("#q").oninput = filter;
    addEventListener("keydown", e => { if (e.key === "/" && document.activeElement !== $("#q") && !$("#ov").classList.contains("on")) { e.preventDefault(); $("#q").focus() } });
    $("#grid").onclick = e => { const b = e.target.closest(".m[data-n]"); if (b) openSvc(b.dataset.n) };

    /* ===== Toast ===== */
    let tt;
    function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 3200) }

    /* ===== Ouverture d’un service (iframe) — connexion obligatoire ===== */
    const frame = $("#frame"), back = $("#back");
