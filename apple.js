/* apple.js — animation d'apparition échelonnée des cartes du portail (purement visuel : n'altère aucune donnée ni action). */
(function () {
  var g = document.getElementById("grid"); if (!g) return;
  function tune() { g.querySelectorAll(".m[data-n]").forEach(function (m, i) { m.style.setProperty("--i", i); }); }
  new MutationObserver(tune).observe(g, { childList: true }); tune();
})();
