// Shared by every edition. Adds a light/dark theme button and remembers the choice.
(function () {
  var root = document.documentElement, KEY = 'newsletter-theme';
  var system = matchMedia('(prefers-color-scheme: dark)');
  function saved() { try { var t = localStorage.getItem(KEY); return t === 'dark' || t === 'light' ? t : null; } catch (e) { return null; } }
  function current() { return root.dataset.theme || (system.matches ? 'dark' : 'light'); }
  if (saved()) root.dataset.theme = saved();

  function addButton() {
    var style = document.createElement('style');
    style.textContent = '#theme-switch{position:fixed;right:16px;bottom:16px;z-index:10;min-height:44px;padding:10px 16px;border:2px solid #fff;border-radius:22px;background:#11164d;color:#fff;font:600 16px/1.2 Barlow,system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px #0006}#theme-switch:focus-visible{outline:3px solid #e8361f;outline-offset:2px}footer{padding-bottom:84px!important}@media print{#theme-switch{display:none}}';
    document.head.appendChild(style);
    var button = document.createElement('button');
    button.id = 'theme-switch';
    button.type = 'button';
    function label() { button.textContent = current() === 'dark' ? 'Light theme' : 'Dark theme'; }
    button.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem(KEY, next); } catch (e) {}
      label();
    });
    system.addEventListener('change', label);
    label();
    document.body.appendChild(button);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton); else addButton();
})();
