// Zentrale Stelle für den Quellcode-Link. Ist REPO_URL leer,
// bleiben alle Elemente mit data-repo reine Texte ohne Link. Mit Adresse,
// z. B. 'https://github.com/Karlsruher-Lemminge/clubforge'; das Skript macht daraus Links mit dem Text aus data-label.
(function () {
  var REPO_URL = 'https://github.com/Karlsruher-Lemminge/clubforge';
  if (!REPO_URL) return;
  document.querySelectorAll('[data-repo]').forEach(function (el) {
    var a = document.createElement('a');
    a.className = el.className.replace(/\boff\b/, '').trim();
    a.href = REPO_URL + el.getAttribute('data-repo');
    a.textContent = el.getAttribute('data-label') || el.textContent;
    a.hidden = false;
    el.replaceWith(a);
  });
})();
