/* Recherche + categories */
TS.filter = function () {
  var q = TS.q.trim().toLowerCase(), n = 0;
  TS.$("#grid").querySelectorAll(".card").forEach(function (li) {
    var a = TS.apps.filter(function (x) { return x.id === li.dataset.id; })[0];
    var ok = (TS.cat === "Toutes" || a.cat === TS.cat) && (!q || (a.name + " " + a.tag + " " + a.cat).toLowerCase().indexOf(q) >= 0);
    li.hidden = !ok; if (ok) n++;
  });
  TS.$("#count").textContent = n + (n > 1 ? " applis" : " appli");
  TS.$("#empty").classList.toggle("on", n === 0);
  TS.$("#clear").hidden = !TS.q;
};
TS.chips = function () {
  var box = TS.$("#chips"); box.textContent = "";
  TS.cats.forEach(function (c) {
    var b = TS.el("button", "chip", TS.esc(c)); b.type = "button"; b.setAttribute("aria-pressed", String(c === TS.cat));
    b.onclick = function () { TS.cat = c; TS.chips(); TS.filter(); }; box.appendChild(b);
  });
};
TS.bindSearch = function () {
  var i = TS.$("#q"); i.oninput = function () { TS.q = i.value; TS.filter(); };
  TS.$("#clear").onclick = function () { i.value = ""; TS.q = ""; TS.filter(); i.focus(); };
};
