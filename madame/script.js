// Fake-urgency countdown: counts down to local midnight, resets daily.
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

  // TODO: replace with real email-provider submit (see README).
  document.getElementById('signup').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Placeholder: connect this form to your email provider.');
  });
})();
