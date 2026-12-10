/* glow.js — effets du portail (aurore animée, halo qui suit le pointeur, couleur de chaque carte). Purement visuel : n'altère aucune donnée ni action. */
(function () {
  var g = document.getElementById("grid"); if (!g) return;
  var a = document.createElement("div"); a.className = "aur"; a.setAttribute("aria-hidden", "true"); a.innerHTML = "<i></i><i></i><i></i>";
  document.body.insertBefore(a, document.body.firstChild);
  function tune() {
    g.querySelectorAll(".m[data-n]").forEach(function (m, i) {
      m.style.setProperty("--i", i);
      var ic = m.querySelector(".ic"), s = ic && ic.getAttribute("style"), h = s && /#[0-9a-f]{6}/i.exec(s);
      if (h) m.style.setProperty("--g", h[0]);
    });
  }
  new MutationObserver(tune).observe(g, { childList: true }); tune();
  g.addEventListener("pointermove", function (e) {
    var m = e.target.closest && e.target.closest(".m"); if (!m) return;
    var r = m.getBoundingClientRect(); m.style.setProperty("--mx", (e.clientX - r.left) + "px"); m.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });
})();
