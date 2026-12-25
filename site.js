// Shared by every edition. Adds the light/dark theme button, the email sign-up form (follow.it)
// and the visitor count (GoatCounter).
(function () {
  var root = document.documentElement, KEY = 'newsletter-theme';
  var COUNTER = 'https://digvjy-ssc.goatcounter.com';
  var SIGNUP = 'https://api.follow.it/subscription-form/j1.eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwia2lkIjoiazEifQ..L9-pym_6Mvwrundx.NmPN7KtSzxL1ooOaEfaCqo7Do82h8Yiswag0j7FY4Mu47_TA6UvrKiSdeGLY99afT0XPiYLjezDRo-h0.2vpQeyt-RTaFItMVchfBvA/8';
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

  // Email sign-up form, placed just above the footer. follow.it stores the addresses.
  function addSignup() {
    if (document.getElementById('email-signup')) return;
    var style = document.createElement('style');
    style.textContent = '#email-signup{padding-block:40px;background:light-dark(#eceefe,#171b4a);color:light-dark(#11164d,#eef0ff)}#email-signup form{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 8px;max-width:560px}#email-signup label{flex-basis:100%;font-weight:600}#email-signup input{flex:1 1 220px;min-width:0;min-height:46px;padding:8px 14px;border:2px solid #6a72c4;border-radius:8px;background:light-dark(#fff,#0c0f2e);color:inherit;font:inherit}#email-signup button{min-height:46px;padding:8px 22px;border:0;border-radius:8px;background:#2331c9;color:#fff;font:inherit;font-weight:600;cursor:pointer}#email-signup :focus-visible{outline:3px solid #e8361f;outline-offset:2px}#email-signup small{font-size:15px}#email-signup small a{color:inherit}#visitor-count{font-weight:600}@media print{#email-signup{display:none}}';
    document.head.appendChild(style);
    var box = document.createElement('section');
    box.id = 'email-signup';
    box.innerHTML = '<h2>Get new editions by email</h2><p>A new edition is planned every Saturday.</p>' +
      '<form method="post" action="' + SIGNUP + '"><label for="signup-email">Your email address</label>' +
      '<input id="signup-email" type="email" name="email" required autocomplete="email" placeholder="you@example.com">' +
      '<button type="submit">Subscribe</button></form>' +
      '<small>Emails are sent by <a href="https://follow.it">follow.it</a>, which stores your address.</small>';
    var footer = document.querySelector('footer');
    if (footer) footer.before(box); else document.body.appendChild(box);
  }

  // Counts this visit, then shows the total for the whole site in the footer.
  function addCounter() {
    var s = document.createElement('script');
    s.async = true;
    s.dataset.goatcounter = COUNTER + '/count';
    s.src = 'https://gc.zgo.at/count.js';
    document.head.appendChild(s);
    fetch(COUNTER + '/counter/TOTAL.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !d.count) return;
      var p = document.createElement('p');
      p.id = 'visitor-count';
      p.textContent = 'Visitors: ' + d.count;
      (document.querySelector('footer') || document.body).appendChild(p);
    }).catch(function () {});
  }

  function start() { addButton(); addSignup(); addCounter(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
