/* Cartes d'applis */
TS.install = function (a) {
  var u = new URL(a.base + "?installer=1", location.href).href;     // le LOGIN de l'appli, en onglet seul : c'est lui qui s'installe
  var w = null; try { w = window.open(u, "_blank"); } catch (e) {}
  if (!w) location.href = u;
  TS.toast("Installez " + a.name + ", puis ouvrez-la et connectez-vous.");
};
TS.card = function (a, i) {
  var li = TS.el("li", "card"); li.style.setProperty("--c1", a.c1); li.style.setProperty("--c2", a.c2); li.style.setProperty("--i", i); li.dataset.id = a.id;
  var head = TS.el("div", "head"); head.appendChild(TS.icon(a));
  var t = TS.el("div"); t.appendChild(TS.el("h3", "name", TS.esc(a.name))); t.appendChild(TS.el("span", "cat", TS.esc(a.cat))); head.appendChild(t);
  li.appendChild(head); li.appendChild(TS.el("p", "desc", TS.esc(a.tag)));
  var acts = TS.el("div", "acts");
  if (a.install) { var b = TS.el("button", "btn main", TS.svg.dl + "Installer"); b.type = "button"; b.setAttribute("aria-label", "Installer " + a.name); b.onclick = function () { TS.install(a); }; acts.appendChild(b); }
  var o = TS.el("a", "btn" + (a.install ? "" : " main"), (a.install ? "" : TS.svg.go) + "Ouvrir"); o.href = a.base; o.target = "_blank"; o.rel = "noopener"; o.setAttribute("aria-label", "Ouvrir " + a.name);
  acts.appendChild(o); li.appendChild(acts); return li;
};
TS.render = function () {
  var g = TS.$("#grid"); g.textContent = "";
  TS.apps.forEach(function (a, i) { g.appendChild(TS.card(a, i)); });
  TS.filter();
};
