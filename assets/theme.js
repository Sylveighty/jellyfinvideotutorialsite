// Light/dark theme. Runs in <head> so the saved theme is applied before the page paints.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  var light = saved ? saved === 'light' : matchMedia('(prefers-color-scheme: light)').matches;
  if (light) root.setAttribute('data-theme', 'light');

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.theme');
    if (!btn) return;
    function sync() {
      var isLight = root.getAttribute('data-theme') === 'light';
      btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      btn.title = isLight ? 'Switch to dark theme' : 'Switch to light theme';
    }
    btn.hidden = false;
    sync();
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      if (next === 'light') root.setAttribute('data-theme', 'light');
      else root.removeAttribute('data-theme');
      try { localStorage.setItem('theme', next); } catch (e) {}
      sync();
    });
  });
})();
