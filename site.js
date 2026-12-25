// Shared by every edition. Adds the light/dark theme button, the email sign-up form (follow.it)
// the visitor count (GoatCounter), the "Choose your field" filter and tidy closing of the menus.
// It also adds the "When can you apply?" filter (from each item's status label), keeps the days left
// on the deadlines list up to date, and adds a button back to the top.
// The filter reads data-topics on each <article>: any of control, robotics, iot, energy,
// management, computing, defence, health. On phones it is a drop-down list.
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
    var slot = document.getElementById('theme-slot');
    if (slot) style.textContent = '#theme-switch{display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:8px;background:none;color:inherit;cursor:pointer}#theme-switch:hover{background:light-dark(#eceefe,#171b4a)}#theme-switch:focus-visible{outline:3px solid #e8361f;outline-offset:2px}#theme-switch svg{width:22px;height:22px}@media print{#theme-switch{display:none}}';
    var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 14.6A8.8 8.8 0 0 1 9.4 3.5a8.8 8.8 0 1 0 11.1 11.1z"/></svg>';
    var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.6" fill="currentColor"/><path stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4M4.8 4.8l1.7 1.7M17.5 17.5l1.7 1.7M4.8 19.2l1.7-1.7M17.5 6.5l1.7-1.7"/></svg>';
    function label() {
      var dark = current() === 'dark', text = dark ? 'Light theme' : 'Dark theme';
      if (!slot) { button.textContent = text; return; }
      button.innerHTML = dark ? SUN : MOON;
      button.setAttribute('aria-label', text);
      button.title = text;
    }
    button.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem(KEY, next); } catch (e) {}
      label();
    });
    system.addEventListener('change', label);
    label();
    (slot || document.body).appendChild(button);
  }

  // Email sign-up form, placed just above the footer. follow.it stores the addresses.
  function addSignup() {
    if (document.getElementById('email-signup')) return;
    var style = document.createElement('style');
    style.textContent = 'main #email-signup{padding:26px;margin-bottom:40px;border:0;border-radius:12px}#email-signup{padding-block:40px;background:light-dark(#eceefe,#171b4a);color:light-dark(#11164d,#eef0ff)}#email-signup form{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 8px;max-width:560px}#email-signup label{flex-basis:100%;font-weight:600}#email-signup input{flex:1 1 220px;min-width:0;min-height:46px;padding:8px 14px;border:2px solid #6a72c4;border-radius:8px;background:light-dark(#fff,#0c0f2e);color:inherit;font:inherit}#email-signup button{min-height:46px;padding:8px 22px;border:0;border-radius:8px;background:#2331c9;color:#fff;font:inherit;font-weight:600;cursor:pointer}#email-signup :focus-visible{outline:3px solid #e8361f;outline-offset:2px}#email-signup small{font-size:15px}#email-signup small a{color:inherit}#visitor-count{font-weight:600}@media print{#email-signup{display:none}}';
    document.head.appendChild(style);
    var box = document.createElement('section');
    box.id = 'email-signup';
    box.innerHTML = '<h2>Get new editions by email</h2><p>A new edition is planned every Saturday.</p>' +
      '<form method="post" action="' + SIGNUP + '"><label for="signup-email">Your email address</label>' +
      '<input id="signup-email" type="email" name="email" required autocomplete="email" placeholder="you@example.com">' +
      '<button type="submit">Subscribe</button></form>' +
      '<small>Emails are sent by <a href="https://follow.it">follow.it</a>, which stores your address.</small>';
    var footer = document.querySelector('footer');
    var main = document.querySelector('main');
    var sources = main && document.getElementById('sources');
    if (sources && sources.parentNode === main) sources.before(box); else if (main) main.appendChild(box); else if (footer) footer.before(box); else document.body.appendChild(box);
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

  // Menus open without script; this closes them after a choice, an outside click or Escape.
  function addMenus() {
    var open = function () { return document.querySelectorAll('nav details[open]'); };
    document.addEventListener('click', function (e) {
      open().forEach(function (d) { if (!d.contains(e.target) || e.target.closest('a')) d.open = false; });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      open().forEach(function (d) { d.open = false; d.querySelector('summary').focus(); });
    });
  }

  // "Choose your field" filter.
  var FIELDS = [['control', 'Instrumentation and control'], ['robotics', 'Robotics'], ['iot', 'IoT and embedded'], ['energy', 'Energy and climate'],
    ['management', 'Management and supply chain'], ['computing', 'AI and computing'], ['defence', 'Defence and space'], ['health', 'Health and ageing']];
  function addFilter() {
    var articles = Array.from(document.querySelectorAll('article'));
    var topics = function (a) { return (a.dataset.topics || '').split(/\s+/); };
    var fields = FIELDS.filter(function (f) { return articles.some(function (a) { return topics(a).includes(f[0]); }); });
    var nav = document.querySelector('nav'), slot = document.getElementById('field-slot');
    if (!(slot || nav) || !fields.length) return;
    var style = document.createElement('style');
    style.textContent = '#field-filter{padding-block:22px 18px;border-bottom:1px solid light-dark(#c9cdf3,#343a80)}#field-filter h2{font-size:22px;margin:0 0 10px}#field-filter div{display:flex;flex-wrap:wrap;gap:8px}#field-filter button{min-height:44px;padding:8px 16px;border:2px solid light-dark(#2331c9,#aab4ff);border-radius:22px;background:none;color:light-dark(#2331c9,#aab4ff);font:inherit;font-size:16px;font-weight:600;cursor:pointer}#field-filter button[aria-pressed=true]{background:#2331c9;border-color:light-dark(#2331c9,#aab4ff);color:#fff}#field-filter button:focus-visible{outline:3px solid #e8361f;outline-offset:2px}#field-filter select{display:none;width:100%;min-height:48px;padding:8px 12px;border:2px solid light-dark(#2331c9,#aab4ff);border-radius:8px;background:light-dark(#fff,#0c0f2e);color:inherit;font:inherit;font-weight:600}#field-filter select:focus-visible{outline:3px solid #e8361f;outline-offset:2px}@media(max-width:600px){#field-filter div{display:none}#field-filter select{display:block}}#field-filter p{margin:10px 0 0;font-size:16px}.field-hidden{display:none!important}@media print{#field-filter{display:none}}';
    // In the sidebar the fields are a list; on narrow screens they become a drop-down.
    if (slot) style.textContent += '#field-slot #field-filter{padding:0;border:0}#field-slot #field-filter div{flex-direction:column;gap:2px}#field-slot #field-filter button{min-height:40px;padding:7px 12px;border:0;border-radius:8px;text-align:left;color:light-dark(#11164d,#eef0ff);font-weight:500}#field-slot #field-filter button:hover{background:light-dark(#eceefe,#171b4a)}#field-slot #field-filter button[aria-pressed=true]{background:#2331c9;color:#fff;font-weight:600}#field-slot #field-filter button span{float:right;opacity:.75;font-size:15px}#field-slot #field-filter p{font-size:15px}@media(max-width:1000px){#field-slot #field-filter div{display:none}#field-slot #field-filter select{display:block}}';
    if (slot) style.textContent += '#when{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:0 0 20px;padding:4px;border:0;border-radius:10px;background:light-dark(#eceefe,#171b4a)}#field-slot #when button{min-height:40px;padding:6px 4px;border:0;border-radius:7px;background:none;color:inherit;font-size:16px;text-align:center}#field-slot #when button[aria-pressed=true]{background:#2331c9;color:#fff}';
    document.head.appendChild(style);
    var box = document.createElement(slot ? 'div' : 'section');
    box.id = 'field-filter';
    box.innerHTML = (slot ? '<h2 id="when-title">When can you apply?</h2><fieldset id="when" aria-labelledby="when-title"></fieldset>' : '') + '<h2>Choose your field</h2><div role="group" aria-label="Choose your field"></div><select aria-label="Choose your field"></select><p role="status"></p>';
    var group = box.querySelector('div'), status = box.querySelector('p'), select = box.querySelector('select');
    var hide = function (el, yes) { el.classList.toggle('field-hidden', yes); };

    // "now" covers items open to third-years and those with a condition to check.
    var when = 'all', current = 'all';
    var open = function (a) { return !!a.querySelector('.st.now, .st.check'); };
    var inWhen = function (a) { return when === 'all' || open(a) === (when === 'now'); };

    function apply(field) {
      current = field;
      var anyField = field === 'all', all = anyField && when === 'all', shown = 0;
      select.value = field;
      var match = function (a) { return all || !!(a && inWhen(a) && (anyField || topics(a).includes(field))); };
      group.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.field === field));
        var n = b.querySelector('span');
        if (n) n.textContent = articles.filter(function (a) { return inWhen(a) && (b.dataset.field === 'all' || topics(a).includes(b.dataset.field)); }).length;
      });
      box.querySelectorAll('#when button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.when === when)); });
      articles.forEach(function (a) { var m = match(a); if (m) shown++; hide(a, !m); });
      document.querySelectorAll('#top-picks li, #deadlines li').forEach(function (li) {
        var link = li.querySelector('a[href^="#"]');
        hide(li, !match(link && document.getElementById(link.getAttribute('href').slice(1))));
      });
      document.querySelectorAll('section').forEach(function (section) {
        var items = section.querySelectorAll('article, #top-picks li, #deadlines li');
        if (!items.length) return;
        var visible = function (el) { return el.matches('article:not(.field-hidden)') || !!el.querySelector('article:not(.field-hidden)'); };
        hide(section, !Array.from(items).some(function (i) { return !i.classList.contains('field-hidden'); }));
        // Hide a sub-heading, and the text under it, when nothing below it matches.
        var block = [], flush = function () {
          if (block.length) { var h = !all && !block.some(visible); block.forEach(function (el) { hide(el, h); }); }
          block = [];
        };
        if (section.querySelector('article')) {
          Array.from(section.children).forEach(function (el) {
            if (el.tagName === 'H3') { flush(); block = [el]; } else if (block.length) block.push(el);
          });
          flush();
        }
      });
      status.textContent = !shown ? (when === 'now' ? 'Nothing to apply for now in this field. Try Later or All.' : 'Nothing here this week. Try another field.') : all ? 'Showing all ' + articles.length + ' opportunities.' :
        'Showing ' + shown + ' of ' + articles.length + '.' + (anyField ? '' : ' General items are under All fields.');
    }

    [['all', 'All fields']].concat(fields).forEach(function (f) {
      var b = document.createElement('button');
      b.type = 'button'; b.dataset.field = f[0]; b.textContent = f[1];
      if (slot) {
        var count = document.createElement('span');
        count.textContent = f[0] === 'all' ? articles.length : articles.filter(function (a) { return topics(a).includes(f[0]); }).length;
        b.prepend(count);
      }
      b.addEventListener('click', function () { apply(f[0]); });
      group.appendChild(b);
      select.add(new Option(f[1], f[0]));
    });
    select.addEventListener('change', function () { apply(select.value); });
    if (slot) [['all', 'All'], ['now', 'Now'], ['later', 'Later']].forEach(function (w) {
      var b = document.createElement('button');
      b.type = 'button'; b.dataset.when = w[0]; b.textContent = w[1];
      b.addEventListener('click', function () { when = w[0]; apply(current); });
      box.querySelector('#when').appendChild(b);
    });
    // A link to something the filter has hidden switches back to all fields first.
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      var target = link && document.getElementById(link.getAttribute('href').slice(1));
      if (target && target.closest('.field-hidden')) { when = 'all'; apply('all'); }
    });
    if (slot) slot.appendChild(box); else nav.after(box);
    apply('all');
  }

  // The page is written once a week, so work out the days left from today's date in India.
  function updateDays() {
    var today = Date.parse(new Date(Date.now() + 198e5).toISOString().slice(0, 10));
    document.querySelectorAll('#deadlines .dl li').forEach(function (li) {
      var time = li.querySelector('time'), days = li.querySelector('.days'), bar = li.querySelector('.bar i');
      var left = time && Math.round((Date.parse(time.getAttribute('datetime')) - today) / 864e5);
      if (!days || isNaN(left)) return;
      days.textContent = left < 0 ? 'Closed' : left === 0 ? 'Today' : left === 1 ? '1 day' : left + ' days';
      if (bar) bar.style.width = Math.max(0, Math.min(100, left / 30 * 100)) + '%';
      li.classList.toggle('past', left < 0);
      // Once a deadline has passed, its card stops saying that it is open.
      var link = li.querySelector('a[href^="#"]'), card = link && document.getElementById(link.getAttribute('href').slice(1));
      var label = card && card.querySelector('.st.now, .st.check');
      if (left < 0 && label) { label.className = 'st later'; label.textContent = 'Closed for this round'; }
    });
  }

  // Folded lists (such as Sources) open when a link points to them. Long pages get a button to the top.
  function addHelpers() {
    var unfold = function (id) {
      var target = id && document.getElementById(id), fold = target && target.querySelector(':scope > details.fold');
      if (fold) fold.open = true;
    };
    unfold(location.hash.slice(1));
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (link) unfold(link.getAttribute('href').slice(1));
    });
    if (!document.getElementById('field-slot')) return;
    var style = document.createElement('style');
    style.textContent = '.dl .past{opacity:.6}.dl .past a{text-decoration:line-through}#to-top{position:fixed;right:16px;bottom:16px;z-index:15;min-height:44px;padding:8px 16px;border:2px solid #fff;border-radius:22px;background:#2331c9;color:#fff;font:600 16px Barlow,system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 10px #0005}#to-top[hidden]{display:none}#to-top:focus-visible{outline:3px solid #e8361f;outline-offset:2px}@media print{#to-top{display:none}}';
    document.head.appendChild(style);
    var top = document.createElement('button');
    top.id = 'to-top'; top.type = 'button'; top.textContent = 'Back to top'; top.hidden = true;
    top.addEventListener('click', function () {
      scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      var logo = document.querySelector('.logo');
      if (logo) logo.focus({ preventScroll: true });
    });
    document.body.appendChild(top);
    addEventListener('scroll', function () { top.hidden = scrollY < innerHeight * 2; }, { passive: true });
  }

  function start() { addButton(); addMenus(); updateDays(); addFilter(); addSignup(); addHelpers(); addCounter(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
