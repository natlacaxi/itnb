/* Icones d'applis : l'icone reelle du login (icon-192.png) ; lettre colorée si elle est introuvable */
TS.icon = function (a) {
  var box = TS.el("div", "ico"); box.setAttribute("aria-hidden", "true");
  var img = new Image(); img.alt = ""; img.decoding = "async";
  img.onload = function () { if (img.naturalWidth >= 16) box.textContent = "", box.appendChild(img); };
  box.textContent = a.name.replace(/^Talco/, "").charAt(0) || "T";
  img.src = a.base + "icon-192.png";
  return box;
};
