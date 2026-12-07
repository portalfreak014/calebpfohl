(function () {
  // flashcards.html loads the icon font but never defines the .material-symbols-rounded class outside the pill nav,
  // so icon names (close, style, groups, volume_up) showed up as text. Define it once here.
  var iconStyle = document.createElement('style');
  iconStyle.textContent =
    '.material-symbols-rounded{font-family:"Material Symbols Rounded";font-weight:normal;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";font-feature-settings:"liga";-webkit-font-smoothing:antialiased;overflow:hidden;}';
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

  function init() {
    var term = document.getElementById('arabic-term');
    var english = document.getElementById('english-meaning');
    var overlay = document.getElementById('deck-overlay');
    if (!term || !english || !overlay) return;

    var style = document.createElement('style');
    style.textContent =
      '.card-audio{position:absolute;top:10px;right:10px;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--primary,#6750a4);cursor:pointer;pointer-events:auto}' +
      '.card-audio:hover{background:rgb(103 80 164 / .12)}' +
      '.card-audio:focus-visible{outline:3px solid var(--primary,#6750a4);outline-offset:2px}';
    document.head.appendChild(style);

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

    new MutationObserver(function () {
      if (!overlay.classList.contains('is-open') || !current()) return;
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      setTimeout(function () { speak(current()); }, 250);
    }).observe(term, { childList: true, characterData: true, subtree: true });

    var back = document.getElementById('back-to-sets');
    if (back) back.addEventListener('click', function () { if (hasSynth) speechSynthesis.cancel(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
