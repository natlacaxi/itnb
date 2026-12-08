/* TalcoStore s'installe aussi (comme toutes les applis Talco) */
TS.pwa = function () {
  var btn = TS.$("#instStore"), dip = null, standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  var framed = window.top !== window;
  if (standalone) { btn.hidden = true; return; }
  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); dip = e; btn.hidden = false; btn.textContent = "Installer le Store"; });
  addEventListener("appinstalled", function () { dip = null; btn.hidden = true; TS.toast("TalcoStore installé."); });
  if (framed) { btn.hidden = false; btn.textContent = "Ouvrir le Store seul"; }
  btn.onclick = function () {
    if (dip) { dip.prompt(); dip.userChoice.catch(function () {}).then(function () { dip = null; btn.hidden = true; }); }
    else if (framed) { try { window.open(location.href, "_blank"); } catch (e) {} }
  };
  if ("serviceWorker" in navigator && !framed) addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
};
