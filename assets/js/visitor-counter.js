/**
 * Visitor counter (GoatCounter) - iamsanjanajain.com
 *
 * SETUP (one time): create a free site at https://www.goatcounter.com,
 * paste your site code below (the part before ".goatcounter.com"), then in
 * GoatCounter > Settings tick "Allow adding visitor counts on your website".
 */
(function () {
  'use strict';

  var GOATCOUNTER_CODE = 'sanjanajain';

  var box = document.getElementById('visit-counter');
  if (!box) return;

  // Until a real code is set, keep the counter hidden (no broken UI).
  if (!GOATCOUNTER_CODE || GOATCOUNTER_CODE === 'YOUR-CODE-HERE') return;

  var base = 'https://' + GOATCOUNTER_CODE + '.goatcounter.com';

  // 1) Record this page view (works on laptop and phone, no cookies).
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', base + '/count');
  document.head.appendChild(s);

  // 2) Show the site-wide total.
  var numEl = box.querySelector('.visit-count');

  function show(text) {
    numEl.textContent = text;
    box.hidden = false;
    var c = box.querySelector('.visit-countries'), sep = box.querySelector('.visit-sep');
    if (c && !c.hidden && sep) sep.hidden = false;
  }

  // Number of countries comes from assets/data/stats.json, which a daily
  // GitHub Action refreshes from GoatCounter (see .github/workflows).
  function showCountries() {
    fetch('assets/data/stats.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        // Fallback total if the live counter is unavailable.
        if (d.total && numEl.textContent === '\u2013') show(d.total);
        if (!d.countries) return;
        var c = box.querySelector('.visit-countries');
        var g = box.querySelector('.visit-globe');
        var sep = box.querySelector('.visit-sep');
        c.textContent = d.countries + (d.countries === 1 ? ' country' : ' countries');
        c.hidden = false;
        if (g) g.hidden = false;
        // Only put a separator in if the total is also shown.
        if (sep && numEl.textContent !== '\u2013') sep.hidden = false;
        box.hidden = false;
      })
      .catch(function () {});
  }

  function load() {
    fetch(base + '/counter/TOTAL.json', { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('counter unavailable');
        return r.json();
      })
      .then(function (d) {
        if (d && d.count) show(d.count);
      })
      .catch(function () { /* stay hidden if unavailable */ });
  }

  // Wait a moment so this visit has been recorded before reading the total.
  window.addEventListener('load', function () { setTimeout(load, 1500); setTimeout(showCountries, 2000); });
})();
