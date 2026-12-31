/**
 * Contact form -> email via FormSubmit (https://formsubmit.co), no server needed.
 * NOTE: the very first submission triggers an activation email from FormSubmit
 * to the receiving address. Click the link in it once and the form is live.
 */
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  var EMAIL = 'sanjhsuri449@gmail.com';
  var ENDPOINT = 'https://formsubmit.co/ajax/' + EMAIL;

  var loading = form.querySelector('.loading');
  var errorBox = form.querySelector('.error-message');
  var sentBox = form.querySelector('.sent-message');
  var button = form.querySelector('button[type="submit"]');

  function show(el) { el.classList.add('d-block'); }
  function hide(el) { el.classList.remove('d-block'); }

  function fail(msg) {
    hide(loading);
    errorBox.innerHTML = msg + ' You can also email me directly at <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.';
    show(errorBox);
    button.disabled = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    hide(errorBox); hide(sentBox);

    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });

    if (data._honey) return; // bot
    if (!data.name || !data.email || !data.subject || !data.message) {
      fail('Please fill in every field.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      fail('Please enter a valid email address.');
      return;
    }

    delete data._next; // only used by the no-JavaScript fallback
    show(loading);
    button.disabled = true;

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, body: j }; }); })
      .then(function (res) {
        if (res.ok && String(res.body.success) !== 'false') {
          hide(loading);
          show(sentBox);
          form.reset();
          button.disabled = false;
        } else {
          fail('Sorry, the message could not be sent.');
        }
      })
      .catch(function () { fail('Sorry, the message could not be sent.'); });
  });
})();
