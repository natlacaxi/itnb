/* Petits utilitaires DOM */
TS.$ = function (s, r) { return (r || document).querySelector(s); };
TS.el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
TS.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
TS.toast = function (msg) { var t = TS.$("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(TS._t); TS._t = setTimeout(function () { t.classList.remove("on"); }, 3600); };
