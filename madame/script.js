(function () {
  var form = document.getElementById('signup');
  var msg = document.getElementById('form-msg');
  var cfg = document.getElementById('download-config');
  var DOWNLOAD_URL = cfg ? cfg.getAttribute('data-download') : '';
  // Static (non-Shopify) hosting only: set to an email provider form URL.
  var FORM_ENDPOINT = '';

  function addLink(text, href, blank) {
    var a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    a.className = 'next-step';
    if (blank) { a.target = '_blank'; a.rel = 'noopener'; }
    msg.appendChild(document.createElement('br'));
    msg.appendChild(a);
  }

  function nextStep() {
    addLink("Next: explore Madame DeVaux's subliminals, affirmations & guidance \u2192", 'https://madamedevaux.com', false);
  }

  function showFallbackLink() {
    msg.textContent = 'Thank you!';
    addLink('Click here to download your e-book.', DOWNLOAD_URL, true);
    nextStep();
  }

  function startDownload() {
    if (!DOWNLOAD_URL || !msg) return;
    var name = decodeURIComponent(DOWNLOAD_URL.split('?')[0].split('/').pop()) || 'ebook.pdf';
    msg.textContent = 'Thank you! Your download is starting...';
    fetch(DOWNLOAD_URL)
      .then(function (r) { if (!r.ok) throw new Error('bad'); return r.blob(); })
      .then(function (blob) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        msg.textContent = 'Thank you! Your download has started. Check your downloads folder.';
        nextStep();
      })
      .catch(showFallbackLink);
  }

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = form.querySelector('input[type=email]');
    if (!email.checkValidity()) { email.reportValidity(); return; }
    var btn = form.querySelector('button[type=submit]');

    if (DOWNLOAD_URL) {
      // Shopify: save the email as a customer, then start the download.
      btn.disabled = true;
      msg.textContent = 'Sending...';
      fetch(form.action, { method: 'POST', body: new FormData(form), credentials: 'same-origin' })
        .then(function (res) {
          if (res.url && res.url.indexOf('/challenge') > -1) { form.submit(); return; }
          form.reset();
          btn.disabled = false;
          startDownload();
        })
        .catch(function () { form.submit(); });
      return;
    }

    if (!FORM_ENDPOINT) {
      msg.textContent = 'Signups are opening shortly. Please check back soon.';
      return;
    }
    fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), mode: 'no-cors' })
      .then(function () { form.reset(); msg.textContent = 'Check your inbox for your free e-book.'; nextStep(); })
      .catch(function () { msg.textContent = 'Something went wrong. Please try again.'; });
  });

  // After a native Shopify redirect (captcha fallback), start the download.
  if (DOWNLOAD_URL && /[?&]thanks=1/.test(window.location.search)) startDownload();
})();
