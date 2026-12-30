// Countdown to local midnight, resets daily.
(function () {
  var pad = function (x) { return String(x).padStart(2, '0'); };
  function tick() {
    var now = new Date(), end = new Date(now);
    end.setHours(24, 0, 0, 0);
    var d = end - now;
    document.getElementById('h').textContent = pad(Math.floor(d / 36e5));
    document.getElementById('m').textContent = pad(Math.floor(d % 36e5 / 6e4));
    document.getElementById('s').textContent = pad(Math.floor(d % 6e4 / 1e3));
  }
  tick();
  setInterval(tick, 1000);

  var form = document.getElementById('signup');
  var msg = document.getElementById('form-msg');
  var cfg = document.getElementById('download-config');
  var DOWNLOAD_URL = cfg ? cfg.getAttribute('data-download') : '';
  // Static (non-Shopify) hosting only: set to an email provider form URL.
  var FORM_ENDPOINT = '';

  function showFallbackLink() {
    msg.textContent = 'Thank you! ';
    var a = document.createElement('a');
    a.href = DOWNLOAD_URL;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = 'Click here to download your e-book.';
    a.style.color = 'inherit';
    a.style.fontWeight = '800';
    msg.appendChild(a);
  }

  function startDownload() {
    if (!DOWNLOAD_URL) return;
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
      .then(function () { form.reset(); msg.textContent = 'Check your inbox for your free e-book.'; })
      .catch(function () { msg.textContent = 'Something went wrong. Please try again.'; });
  });

  // After a native Shopify redirect (captcha fallback), start the download.
  if (DOWNLOAD_URL && /[?&]thanks=1/.test(window.location.search)) startDownload();
})();
