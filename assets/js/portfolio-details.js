/**
 * Renders a project on portfolio-details.html from window.PORTFOLIO
 * Usage: portfolio-details.html?p=<slug>
 */
(function () {
  'use strict';

  var list = window.PORTFOLIO || [];
  var root = document.getElementById('pd-root');
  var pager = document.getElementById('pd-pager');
  if (!root || !list.length) return;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var slug = '';
  try { slug = new URLSearchParams(window.location.search).get('p') || ''; } catch (e) {}
  var idx = 0;
  for (var i = 0; i < list.length; i++) { if (list[i].slug === slug) { idx = i; break; } }
  var p = list[idx];

  document.title = p.title + ' | Sanjana Jain';
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', p.title + ': ' + p.summary);

  var gallery = p.images.map(function (im, n) {
    return '<a href="' + esc(im.src) + '" class="pd-lightbox" data-gallery="project" data-glightbox="title: ' + esc(im.alt) + '">' +
      '<img src="' + esc(im.src) + '" alt="' + esc(im.alt) + '"' + (n > 1 ? ' loading="lazy"' : '') + '></a>';
  }).join('');

  var facts = p.facts.map(function (f) {
    return '<li><strong>' + esc(f[0]) + '</strong>: ' + esc(f[1]) + '</li>';
  }).join('');

  var desc = p.description.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');

  var challenges = '';
  if (p.challenges && p.challenges.length) {
    challenges = '<h3>Project challenges</h3><ul>' +
      p.challenges.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>';
  }

  var award = p.award ? '<div class="pd-award"><i class="bi bi-trophy"></i> ' + esc(p.award) + '</div>' : '';

  root.innerHTML =
    '<div class="col-lg-8 order-last order-lg-first">' +
      '<p class="pd-hint"><i class="bi bi-zoom-in"></i> Tap or click any sheet to enlarge it.</p>' +
      '<div class="pd-gallery ' + (p.layout === 'portrait' ? 'pd-portrait' : 'pd-spread') + '">' + gallery + '</div>' +
    '</div>' +
    '<div class="col-lg-4 order-first order-lg-last"><div class="pd-side">' +
      '<div class="portfolio-info"><h3>Project information</h3><ul>' + facts + '</ul>' + award + '</div>' +
      '<div class="portfolio-description"><p class="pd-kicker">' + esc(p.categoryLabel) + ' &middot; ' + esc(p.firm) + '</p><h2>' + esc(p.title) + '</h2><p class="pd-summary">' + esc(p.summary) + '</p>' + desc + challenges + '</div>' +
    '</div></div>';

  if (pager && list.length > 1) {
    var prev = list[(idx - 1 + list.length) % list.length];
    var next = list[(idx + 1) % list.length];
    pager.innerHTML =
      '<a href="portfolio-details.html?p=' + esc(prev.slug) + '"><i class="bi bi-arrow-left"></i> ' + esc(prev.title) + '</a>' +
      '<a href="portfolio-details.html?p=' + esc(next.slug) + '" class="text-end">' + esc(next.title) + ' <i class="bi bi-arrow-right"></i></a>';
  }

  if (typeof GLightbox === 'function') {
    GLightbox({ selector: '.pd-lightbox', touchNavigation: true, loop: false });
  }
})();
