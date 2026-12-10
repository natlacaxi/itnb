    function openSvc(name) {
      name = String(name || "").replace(/^Talco/, "");
      if (!BYNAME[name]) return;
      if (!ME) { location.assign(LOGIN_URL + "?to=" + encodeURIComponent(name)); return }
      const u = urlOf(name);
      if (!u) { toast("Service provisoire : Talco" + name + " n’est pas encore disponible."); return }
      frame.src = u; frame.classList.add("on"); back.classList.add("on");
      document.documentElement.style.overflow = "hidden"; history.pushState({ svc: name }, "");
    }
    function closeSvc(pop) {
      if (!frame.classList.contains("on")) return;
      frame.classList.remove("on"); back.classList.remove("on"); document.documentElement.style.overflow = "";
      setTimeout(() => { if (!frame.classList.contains("on")) frame.removeAttribute("src") }, 700);
      if (!pop && history.state && history.state.svc) history.back();
    }
    back.onclick = () => closeSvc();
    addEventListener("popstate", () => closeSvc(true));

    /* ===== Menu compte ===== */
    $("#av").onclick = e => { e.stopPropagation(); $("#menu").classList.toggle("on") };
    addEventListener("click", () => $("#menu").classList.remove("on"));
    $("#out").onclick = async () => {
      try { localStorage.removeItem(KEY) } catch (e) { }
      await Promise.allSettled(auths.map(a => a.signOut())); location.reload();
    };

    /* ===== Panneau Personnaliser ===== */
    function renderOrder() {
      $("#ord").innerHTML = order().map((n, i) => `<li><span>${disp(n)}</span><span><button type="button" data-i="${i}" data-d="-1" aria-label="Monter">▲</button><button type="button" data-i="${i}" data-d="1" aria-label="Descendre">▼</button></span></li>`).join("");
    }
    function syncPanel() {
      $("#pc").value = P.color; $("#pb").value = P.blur; $("#po").value = P.op;
      $("#pbv").textContent = P.blur + " px"; $("#pov").textContent = P.op + " %"; renderOrder();
    }
    $("#cz").onclick = e => { e.stopPropagation(); $("#menu").classList.remove("on"); syncPanel(); $("#ov").classList.add("on") };
    $("#pcl").onclick = () => $("#ov").classList.remove("on");
    $("#ov").onclick = e => { if (e.target.id === "ov") $("#ov").classList.remove("on") };
    $("#pc").oninput = e => { P.color = e.target.value; applyPrefs(); persist() };
    $("#pb").oninput = e => { P.blur = +e.target.value; $("#pbv").textContent = P.blur + " px"; applyPrefs(); persist() };
    $("#po").oninput = e => { P.op = +e.target.value; $("#pov").textContent = P.op + " %"; applyPrefs(); persist() };
    $("#ord").onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      const i = +b.dataset.i, j = i + +b.dataset.d, o = order();
      if (j < 0 || j >= o.length) return;
      [o[i], o[j]] = [o[j], o[i]]; P.order = o; renderGrid(); renderOrder(); persist();
    };
    $("#pw").onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        const im = new Image();
        im.onload = () => {
          const k = Math.min(1, 1920 / Math.max(im.width, im.height)), c = document.createElement("canvas");
          c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
          const d = c.toDataURL("image/jpeg", .82);
          try { localStorage.setItem(WK, d); WP = d; applyPrefs() } catch (x) { toast("Image trop lourde pour cet appareil.") }
        };
        im.src = rd.result;
      };
      rd.readAsDataURL(f); e.target.value = "";
    };
    $("#pwx").onclick = () => { WP = ""; try { localStorage.removeItem(WK) } catch (e) { } applyPrefs() };
    $("#prs").onclick = () => { P = Object.assign({}, DEF); WP = ""; try { localStorage.removeItem(WK) } catch (e) { } applyPrefs(); renderGrid(); syncPanel(); persist() };

    /* ===== Démarrage ===== */
    applyPrefs(); renderGrid();
