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

  // Set FORM_ENDPOINT to your email provider's form URL to start collecting signups.
  var FORM_ENDPOINT = '';
  var form = document.getElementById('signup');
  var msg = document.getElementById('form-msg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!FORM_ENDPOINT) {
      msg.textContent = 'Signups are opening shortly. Please check back soon.';
      return;
    }
    var data = new FormData(form);
    fetch(FORM_ENDPOINT, { method: 'POST', body: data, mode: 'no-cors' })
      .then(function () { form.reset(); msg.textContent = 'Check your inbox for your free e-book.'; })
      .catch(function () { msg.textContent = 'Something went wrong. Please try again.'; });
  });
})();
