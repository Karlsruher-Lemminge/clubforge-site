// Zeigt die aktuelle Version (version.json, von scripts/set-version.sh und site/publish.sh aus VERSION geschrieben).
// Die Datei liegt neben diesem Skript, nicht neben der Seite: /en/… lädt version.js aus der Wurzel.
// [data-version-nr] bekommt nur die Zahl, für Befehle zum Kopieren; im HTML steht dort die letzte bekannte Version.
// Ohne Datei oder bei Fehler bleibt alles ohne Versionsangabe.
(function () {
  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/[^/]*$/, '') : '';
  fetch(base + 'version.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (v) {
      if (!v || !/^\d+\.\d+\.\d+$/.test(v.version)) return;
      document.querySelectorAll('[data-version]').forEach(function (el) { el.textContent = 'v' + v.version + ' '; });
      document.querySelectorAll('[data-version-nr]').forEach(function (el) { el.textContent = v.version; });
      document.querySelectorAll('[data-version-line]').forEach(function (el) { el.hidden = false; });
    })
    .catch(function () {});
})();
