// Reviews carousel: scroll-snap track with arrows, dots, drag/swipe and gentle autoplay.
(function () {
  var REVIEWS = [
    { text: "The updated Affirmations are now matching my desires perfectly.", who: "unicorninmoon", product: "Custom Affirmations" },
    { text: "I listened every day for 30 days and felt calm, confident, and focused the whole time. When it came time to take the test, I passed above target the first time.", who: "Zee", product: "Custom Subliminal" },
    { text: "Her affirmations fit me perfectly, even though I told her so little about myself. Reading them makes me feel good and happy.", who: "Madame DeVaux customer", product: "Custom Affirmations" },
    { text: "This reading was extremely helpful! Pretty much everything she said resonated with me. I would definitely purchase again!", who: "Madame DeVaux customer", product: "E-Mail Guidance" },
    { text: "Madame Devaux's work is top notch and I highly recommend it to anyone, especially those trying to better themselves. The subliminal sounds amazing and I am noticing results already!", who: "Marianne Morton", product: "Custom Subliminal" },
    { text: "The reading was done within 1 day and it conveyed things which resonated with me a lot. Hannah's personality shines through even in email format.", who: "Madame DeVaux customer", product: "E-Mail Guidance" },
    { text: "It was easy for me to confide in her. Thanks to her sensitivity, we were able to get to the root of my problem.", who: "Madame DeVaux customer", product: "One-on-One Guidance" },
    { text: "Fast delivery and a friendly inquiry to clarify the details. The affirmations perfectly capture my wish for the subliminal and even help me understand it better.", who: "Madame DeVaux customer", product: "Custom Subliminal" }
  ];

  var track = document.getElementById('reviews-track');
  var dotsBox = document.getElementById('reviews-dots');
  var wrap = document.getElementById('reviews');
  if (!track || !dotsBox || !wrap) return;

  REVIEWS.forEach(function (r, i) {
    var card = document.createElement('article');
    card.className = 'review';
    var tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = r.product;
    var q = document.createElement('blockquote');
    q.textContent = '\u201C' + r.text + '\u201D';
    var who = document.createElement('div');
    who.className = 'who';
    who.textContent = '\u2014 ' + r.who;
    card.appendChild(tag);
    card.appendChild(q);
    card.appendChild(who);
    track.appendChild(card);

    var dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Go to review ' + (i + 1));
    dot.addEventListener('click', function () { goTo(i); });
    dotsBox.appendChild(dot);
  });

  var cards = track.children;
  var dots = dotsBox.children;
  var index = 0;

  function goTo(i) {
    index = (i + cards.length) % cards.length;
    var c = cards[index];
    track.scrollTo({ left: c.offsetLeft - (track.clientWidth - c.clientWidth) / 2, behavior: 'smooth' });
  }

  function syncDots() {
    var center = track.scrollLeft + track.clientWidth / 2, best = 0, bestD = Infinity;
    for (var i = 0; i < cards.length; i++) {
      var d = Math.abs(cards[i].offsetLeft + cards[i].clientWidth / 2 - center);
      if (d < bestD) { bestD = d; best = i; }
    }
    index = best;
    for (var j = 0; j < dots.length; j++) dots[j].className = j === best ? 'on' : '';
  }
  track.addEventListener('scroll', function () { window.requestAnimationFrame(syncDots); });
  syncDots();

  wrap.querySelector('.rv-prev').addEventListener('click', function () { goTo(index - 1); });
  wrap.querySelector('.rv-next').addEventListener('click', function () { goTo(index + 1); });

  // Click-and-drag for desktop
  var down = false, startX = 0, startLeft = 0;
  track.addEventListener('mousedown', function (e) { down = true; startX = e.pageX; startLeft = track.scrollLeft; track.style.scrollSnapType = 'none'; track.style.scrollBehavior = 'auto'; });
  window.addEventListener('mouseup', function () { if (!down) return; down = false; track.style.scrollSnapType = ''; track.style.scrollBehavior = ''; goTo(index); });
  window.addEventListener('mousemove', function (e) { if (down) track.scrollLeft = startLeft - (e.pageX - startX); });

  // Autoplay, paused on hover/focus or reduced-motion preference
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var paused = false;
  if (!reduce) {
    ['mouseenter', 'focusin', 'touchstart'].forEach(function (ev) { wrap.addEventListener(ev, function () { paused = true; }, { passive: true }); });
    ['mouseleave', 'focusout'].forEach(function (ev) { wrap.addEventListener(ev, function () { paused = false; }); });
    setInterval(function () { if (!paused && !document.hidden) goTo(index + 1); }, 5000);
  }
})();
