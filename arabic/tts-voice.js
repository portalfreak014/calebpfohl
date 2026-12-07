(() => {
  'use strict';
  if (window.FursaVoice) return;

  const VOICE_KEY = 'fursa-tts-voice';
  const HELP_KEY = 'fursa-tts-help-until';
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let voice = null;
  let listLoaded = false;
  let helpOpen = false;

  const readSaved = () => { try { return JSON.parse(localStorage.getItem(VOICE_KEY) || 'null'); } catch (e) { return null; } };
  const writeSaved = v => { try { localStorage.setItem(VOICE_KEY, JSON.stringify({ voiceURI: v.voiceURI, name: v.name, lang: v.lang })); } catch (e) {} };
  const isArabic = v => /^ar([-_]|$)/i.test(v.lang || '');

  // Picks the Arabic voice, preferring the one remembered from last time so the same voice is used every visit.
  function pickVoice() {
    if (!synth) return null;
    const list = synth.getVoices();
    listLoaded = list.length > 0;
    if (!listLoaded) return voice;
    const arabic = list.filter(isArabic);
    if (!arabic.length) { voice = null; return null; }
    const saved = readSaved();
    let found = saved && arabic.find(v => v.voiceURI === saved.voiceURI && v.name === saved.name);
    if (!found) found = arabic.find(v => /^ar[-_]SA$/i.test(v.lang)) || arabic[0];
    voice = found;
    if (!saved || saved.voiceURI !== found.voiceURI || saved.name !== found.name) writeSaved(found);
    return voice;
  }

  if (synth) {
    pickVoice();
    synth.addEventListener('voiceschanged', pickVoice);
    // Some browsers fill the voice list late without firing an event.
    let tries = 0;
    const poll = setInterval(() => { pickVoice(); if (voice || ++tries >= 10) clearInterval(poll); }, 400);
  }

  function helpSnoozed() {
    try { return Number(localStorage.getItem(HELP_KEY) || 0) > Date.now(); } catch (e) { return false; }
  }

  function showHelp(kind) {
    if (helpOpen || helpSnoozed() || !document.body) return;
    helpOpen = true;
    const style = document.createElement('style');
    style.textContent = '.fursa-voice-help{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));z-index:60;width:min(calc(100% - 24px),440px);transform:translateX(-50%);padding:16px;border:1px solid var(--outline-variant,var(--ov,#cac4d0));border-radius:20px;background:var(--surface,var(--s,#fffbfe));color:var(--text,var(--ink,#1c1b1f));box-shadow:0 8px 28px rgb(0 0 0 / .22);font:400 .85rem/1.5 "Noto Sans",system-ui,sans-serif;}.fursa-voice-help h2{margin:0 0 6px;font-size:1rem;}.fursa-voice-help p{margin:0 0 10px;}.fursa-voice-help .row{display:flex;flex-wrap:wrap;gap:8px;}.fursa-voice-help a,.fursa-voice-help button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border:1px solid var(--primary,var(--p,#6750a4));border-radius:999px;background:var(--primary,var(--p,#6750a4));color:#fff;font:700 .82rem/1 "Noto Sans",system-ui,sans-serif;text-decoration:none;cursor:pointer;}.fursa-voice-help .alt{background:transparent;color:var(--primary,var(--p,#6750a4));}';
    document.head.append(style);

    const box = document.createElement('div');
    box.className = 'fursa-voice-help';
    box.setAttribute('role', 'alertdialog');
    box.setAttribute('aria-label', 'Arabic audio help');
    const title = document.createElement('h2');
    const body = document.createElement('p');
    const row = document.createElement('div');
    row.className = 'row';

    const noSupport = kind === 'unsupported';
    title.textContent = noSupport ? 'Audio is not available in this browser' : (kind === 'novoice' ? 'No Arabic voice found on this device' : 'Audio did not play');
    if (noSupport) {
      body.textContent = 'This browser cannot read Arabic aloud. Try Chrome, Edge or Safari outside of an in-app browser.';
    } else if (isAndroid) {
      body.textContent = 'Install the Arabic voice for your phone\'s text-to-speech, then reload this page. If the buttons do nothing: Settings, Accessibility, Text-to-speech output, tap the gear, Install voice data, Arabic.';
      const install = document.createElement('a');
      install.href = 'intent:#Intent;action=android.speech.tts.engine.INSTALL_TTS_DATA;end';
      install.textContent = 'Install Arabic voice';
      const settings = document.createElement('a');
      settings.className = 'alt';
      settings.href = 'intent:#Intent;action=com.android.settings.TTS_SETTINGS;end';
      settings.textContent = 'Voice settings';
      row.append(install, settings);
    } else if (isIOS) {
      body.textContent = 'Add an Arabic voice: Settings, Accessibility, Spoken Content, Voices, Arabic, then download one. Also check the silent switch and volume, then reload this page.';
    } else {
      body.textContent = 'Add an Arabic voice in your system settings (Windows: Settings, Time & language, Speech, Add voices; Mac: System Settings, Accessibility, Spoken Content), restart the browser, then reload this page.';
    }

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'alt';
    close.textContent = 'Dismiss';
    close.addEventListener('click', () => {
      try { localStorage.setItem(HELP_KEY, String(Date.now() + 14 * 24 * 3600 * 1000)); } catch (e) {}
      box.remove();
      helpOpen = false;
    });
    row.append(close);
    box.append(title, body, row);
    document.body.append(box);
  }

  function noteFailure() {
    pickVoice();
    if (listLoaded && !voice) showHelp('novoice');
    else showHelp('silent');
  }

  function attempt(text, n) {
    const utterance = new SpeechSynthesisUtterance(text);
    const chosen = voice;
    if (chosen) { utterance.voice = chosen; utterance.lang = chosen.lang; }
    else utterance.lang = isAndroid ? 'ar_SA' : 'ar-SA';
    utterance.rate = 0.85;
    let started = false;
    utterance.onstart = () => { started = true; };
    utterance.onend = () => { started = true; };
    utterance.onerror = event => {
      if (event.error === 'canceled' || event.error === 'interrupted') return;
      started = true;
      if (n < 1) setTimeout(() => attempt(text, n + 1), 250);
      else noteFailure();
    };
    const busy = synth.speaking || synth.pending;
    if (busy) synth.cancel();
    const go = () => {
      try { synth.resume(); } catch (e) {}
      synth.speak(utterance);
      // If nothing starts, reset the engine once and try again before telling the user.
      setTimeout(() => {
        if (started || synth.speaking) return;
        synth.cancel();
        if (n < 1) attempt(text, n + 1);
        else noteFailure();
      }, 2000);
    };
    if (busy) setTimeout(go, 60); else go();
  }

  function speak(text) {
    if (!text) return;
    if (!synth) { showHelp('unsupported'); return; }
    pickVoice();
    attempt(text, 0);
  }

  window.FursaVoice = {
    speak,
    cancel() { if (synth) synth.cancel(); },
    hasArabicVoice() { return Boolean(pickVoice()); },
    isSupported: Boolean(synth)
  };
})();
