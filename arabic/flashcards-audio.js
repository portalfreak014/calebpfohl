(function () {
  // flashcards.html loads the icon font but never defines the .material-symbols-rounded class outside the pill nav,
  // so icon names (close, style, groups, volume_up) showed up as text. Define it once here.
  // No display rule on purpose: .chapter-icon and the buttons center their icon with display:grid.
  var iconStyle = document.createElement('style');
  iconStyle.textContent =
    '.material-symbols-rounded{font-family:"Material Symbols Rounded";font-weight:normal;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;white-space:nowrap;direction:ltr;-webkit-font-feature-settings:"liga";font-feature-settings:"liga";-webkit-font-smoothing:antialiased;}';
  document.head.appendChild(iconStyle);

  var voiceReady = import('./tts-voice.js').catch(function () {});
  var hasSynth = 'speechSynthesis' in window;

  var voice = null;
  function pickVoice() {
    if (!hasSynth) return;
    voice = speechSynthesis.getVoices().find(function (v) { return /^ar(-|_|$)/i.test(v.lang); }) || null;
  }
  if (hasSynth) {
    pickVoice();
    speechSynthesis.addEventListener('voiceschanged', pickVoice);
  }

  function legacySpeak(text) {
    if (!hasSynth) return;
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'ar-SA';
    if (voice) u.voice = voice;
    u.rate = 0.85;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  // Uses the shared voice helper (remembered voice, retry, install help); falls back to the basic path.
  function speak(text) {
    if (!text) return;
    if (window.FursaVoice) { window.FursaVoice.speak(text); return; }
    voiceReady.then(function () {
      if (window.FursaVoice) window.FursaVoice.speak(text);
      else legacySpeak(text);
    });
  }
  function clean(text) { return String(text || '').trim().replace(/\s*\/\s*/g, '، '); }

  // Direction shared with the home page selector (and the chapter quizzes).
  var DIR_KEY = 'arabicStudy.quizDirection';
  function savedDirection() {
    try { return localStorage.getItem(DIR_KEY) === 'en-to-ar' ? 'en-to-ar' : 'ar-to-en'; } catch (e) { return 'ar-to-en'; }
  }

  // Close (X) button belongs in the top right for easy thumb reach.
  function moveCloseButton() {
    var bar = document.querySelector('.topbar');
    if (!bar) return;
    var close = bar.querySelector('a.icon-button');
    var spacer = bar.querySelector(':scope > span');
    if (!close || !spacer || bar.lastElementChild === close) return;
    bar.insertBefore(spacer, bar.firstElementChild);
    bar.appendChild(close);
  }

  function init() {
    moveCloseButton();
    var term = document.getElementById('arabic-term');
    var english = document.getElementById('english-meaning');
    var overlay = document.getElementById('deck-overlay');
    var card = document.getElementById('card');
    if (!term || !english || !overlay || !card) return;

    var swapped = false;
    var introText = document.querySelector('.intro p');

    // English-to-Arabic: English on the front, Arabic on the back. The elements keep their ids, so the page's own code still fills them.
    function applyDirection(mode) {
      var want = mode === 'en-to-ar';
      if (want === swapped) return;
      var faces = card.querySelectorAll('.face');
      var front = faces[0], back = faces[1];
      var markA = document.createComment(''), markE = document.createComment('');
      term.replaceWith(markA);
      english.replaceWith(markE);
      markA.replaceWith(english);
      markE.replaceWith(term);
      front.querySelector('.label').textContent = want ? 'English' : 'Arabic';
      back.querySelector('.label').textContent = want ? 'Arabic' : 'English';
      front.querySelector('.hint').textContent = want ? 'Select to reveal Arabic' : 'Select to reveal meaning';
      back.querySelector('.hint').textContent = want ? 'Select to see English' : 'Select to see Arabic';
      if (introText) introText.textContent = want ? 'Study English-to-Arabic vocabulary one card at a time.' : 'Study Arabic-to-English vocabulary one card at a time.';
      swapped = want;
    }
    applyDirection(savedDirection());

    var style = document.createElement('style');
    style.textContent =
      '.card-audio{position:absolute;top:10px;right:10px;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--primary,#6750a4);cursor:pointer;pointer-events:auto}' +
      '.card-audio:hover{background:rgb(103 80 164 / .12)}' +
      '.card-audio:focus-visible{outline:3px solid var(--primary,#6750a4);outline-offset:2px}' +
      '.fc-dir{display:inline-grid;grid-template-columns:1fr 1fr;margin-top:6px;padding:3px;border:1px solid var(--outline-variant,#cac4d0);border-radius:999px;background:var(--surface-low,#f7f2fa)}' +
      '.fc-dir button{min-height:40px;padding:0 16px;border:0;border-radius:999px;background:transparent;color:var(--variant,#49454f);font:inherit;font-size:.82rem;font-weight:700;cursor:pointer;white-space:nowrap}' +
      '.fc-dir button.active{background:var(--primary-container,#e9ddff);color:var(--on-primary-container,#21005d)}';
    document.head.appendChild(style);

    // Direction toggle on the set picker.
    var intro = document.querySelector('.intro');
    if (intro) {
      var toggle = document.createElement('div');
      toggle.className = 'fc-dir';
      toggle.setAttribute('role', 'group');
      toggle.setAttribute('aria-label', 'Study direction');
      var options = [['ar-to-en', '\u0639 to English'], ['en-to-ar', 'English to \u0639']];
      var buttons = options.map(function (o) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = o[1];
        b.addEventListener('click', function () {
          try { localStorage.setItem(DIR_KEY, o[0]); } catch (e) {}
          applyDirection(o[0]);
          refresh();
        });
        toggle.appendChild(b);
        return b;
      });
      var refresh = function () {
        buttons.forEach(function (b, i) {
          var on = options[i][0] === (swapped ? 'en-to-ar' : 'ar-to-en');
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
      };
      refresh();
      intro.appendChild(toggle);
    }

    function current() { return clean(term.textContent); }

    function addButton(face) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card-audio';
      btn.setAttribute('aria-label', 'Listen to pronunciation');
      btn.innerHTML = '<span class="material-symbols-rounded" aria-hidden="true">volume_up</span>';
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        speak(current());
      });
      btn.addEventListener('keydown', function (e) { e.stopPropagation(); });
      face.appendChild(btn);
    }
    addButton(term.parentElement);
    addButton(english.parentElement);

    // Arabic-to-English: say the word as each card appears. English-to-Arabic: say it when the card is flipped, so the answer is not given away.
    new MutationObserver(function () {
      if (swapped) return;
      if (!overlay.classList.contains('is-open') || !current()) return;
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      setTimeout(function () { speak(current()); }, 250);
    }).observe(term, { childList: true, characterData: true, subtree: true });

    new MutationObserver(function () {
      if (!swapped || !card.classList.contains('flipped') || !overlay.classList.contains('is-open')) return;
      speak(current());
    }).observe(card, { attributes: true, attributeFilter: ['class'] });

    // "Take quiz" follows the same direction.
    var quizLink = document.getElementById('take-quiz');
    if (quizLink) {
      quizLink.addEventListener('click', function () {
        var href = quizLink.getAttribute('href') || '';
        if (swapped && href && !/[?&]mode=/.test(href)) quizLink.setAttribute('href', href + '&mode=en-to-ar');
        else if (!swapped && /[?&]mode=en-to-ar/.test(href)) quizLink.setAttribute('href', href.replace(/&mode=en-to-ar/, ''));
      }, true);
    }

    var back = document.getElementById('back-to-sets');
    if (back) back.addEventListener('click', function () { if (hasSynth) speechSynthesis.cancel(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
