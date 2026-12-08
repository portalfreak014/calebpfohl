// Settings panel: font choice and account (log in / log out). Opened from the pill nav and the menu drawer.
// Loaded by theme.js on every page. The font itself is applied and saved to the account by theme.js.
(() => {
  if (window.FursaSettings) return;

  const style = document.createElement('style');
  style.textContent = `
    /* The one font rule for the whole site (settings preview and podcast transcript included).
       English always uses Noto Sans. Arabic letters are not in Noto Sans, so the browser falls through to the next family,
       and that is the only thing the Font setting changes. Specificity is high on purpose: it beats page-level
       font rules (glossary, match, quiz) and the older system-font rule in theme.js. Icon fonts are excluded.
       Default names real device Arabic fonts (Apple, Windows, Android) instead of system-ui, because system-ui's Arabic font
       is a clean sans on many devices that looks almost the same as Noto Sans Arabic. */
    :root {--fursa-font-stack:"Noto Sans","Noto Sans Arabic",system-ui,sans-serif;}
    html[data-font=system] {--fursa-font-stack:"Noto Sans","Geeza Pro","Segoe UI",Tahoma,"Noto Naskh Arabic","Droid Arabic Naskh",sans-serif;}
    html[data-font] body,
    html[data-font] body *:not([class*=material-symbols]):not(code):not(pre):not(kbd) {font-family:var(--fursa-font-stack)!important;}
    /* The home-page hero wordmark always stays Noto Sans Arabic, whatever the setting. */
    html[data-font] body #fursa-title [lang=ar] {font-family:"Noto Sans Arabic",sans-serif!important;}
    /* Pop-out: the panel grows out of the button that opened it (same spring and blur as the Study fan) and shrinks back on close.
       --fs-dx / --fs-dy are set in JS to the distance from the panel's centre to the button's centre. */
    #fursa-settings-dialog {box-sizing:border-box;width:min(460px,calc(100vw - 32px));max-height:calc(100dvh - 40px);overflow:auto;padding:24px;border:1px solid var(--outline-variant,var(--ov,#cac4d0));border-radius:24px;background:var(--surface,var(--s,#fffbfe));color:var(--text,var(--ink,#1c1b1f));font-size:16px;line-height:1.5;box-shadow:0 20px 80px #0005;
      opacity:0;transform:translate(var(--fs-dx,0px),var(--fs-dy,0px)) scale(.4);transform-origin:50% 50%;transition:opacity 180ms ease,transform 260ms ease;}
    #fursa-settings-dialog.fs-open {opacity:1;transform:none;transition:opacity 160ms ease,transform 420ms cubic-bezier(.2,.9,.25,1.12);}
    #fursa-settings-dialog::backdrop {background:#0006;opacity:0;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);transition:opacity 220ms ease;}
    #fursa-settings-dialog.fs-open::backdrop {opacity:1;}
    @media (prefers-reduced-motion:reduce) {
      #fursa-settings-dialog,#fursa-settings-dialog.fs-open {transform:none;transition:opacity 120ms ease;}
      #fursa-settings-dialog::backdrop {transition:none;}
      [data-settings-open] .pn-icon,[data-settings-open] .material-symbols-rounded {transition:none!important;}
    }
    /* Gear turns a bit while Settings is open, like the Study icon does. */
    [data-settings-open] .pn-icon,[data-settings-open] .material-symbols-rounded {transition:transform 420ms cubic-bezier(.2,.9,.25,1.12);}
    [data-settings-open].fs-gear-turned .pn-icon,[data-settings-open].fs-gear-turned .material-symbols-rounded {transform:rotate(60deg);}
    #fursa-settings-dialog h2 {margin:0 48px 6px 0;font-size:1.35rem;}
    #fursa-settings-dialog h3 {margin:22px 0 8px;font-size:.78rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--muted,var(--v,#49454f));}
    #fursa-settings-dialog p {margin:0 0 8px;overflow-wrap:anywhere;}
    #fursa-settings-dialog .fs-note {font-size:.82rem;color:var(--muted,var(--v,#49454f));}
    #fursa-settings-close {position:absolute;top:12px;right:12px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:inherit;font-size:26px;cursor:pointer;}
    #fursa-settings-dialog .fs-options {display:grid;gap:8px;}
    #fursa-settings-dialog .fs-opt {display:flex;align-items:center;gap:12px;padding:12px 14px;border:1.5px solid var(--outline-variant,var(--ov,#cac4d0));border-radius:16px;cursor:pointer;}
    #fursa-settings-dialog .fs-opt:has(input:checked) {border-color:var(--primary,var(--p,#6750a4));box-shadow:inset 0 0 0 1px var(--primary,var(--p,#6750a4));}
    #fursa-settings-dialog .fs-opt input {width:20px;height:20px;margin:0;accent-color:var(--primary,var(--p,#6750a4));flex-shrink:0;}
    #fursa-settings-dialog .fs-opt b {display:block;font-size:.95rem;}
    #fursa-settings-dialog .fs-opt small {display:block;font-size:.78rem;color:var(--muted,var(--v,#49454f));}
    #fursa-settings-dialog .fs-preview {margin-top:12px;padding:14px 16px;border:1px dashed var(--outline-variant,var(--ov,#cac4d0));border-radius:16px;background:var(--surface-container,var(--sl,#f7f2fa));}
    #fursa-settings-dialog .fs-preview-label {display:block;margin-bottom:6px;font-size:.72rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--muted,var(--v,#49454f));}
    #fursa-settings-dialog .fs-preview-ar {margin:0;font-size:1.5rem;line-height:1.9;text-align:right;}
    #fursa-settings-dialog .fs-preview-en {margin:4px 0 0;font-size:.95rem;}
    #fursa-settings-auth {width:100%;min-height:48px;padding:10px 16px;border:0;border-radius:999px;background:var(--primary,var(--p,#6750a4));color:var(--on-primary,#fff);font-size:15px;font-weight:700;cursor:pointer;}
    #fursa-settings-auth:disabled {opacity:.55;cursor:wait;}
    #fursa-settings-status {min-height:1.5em;font-size:.85rem;}
    #fursa-settings-dialog button:focus-visible,#fursa-settings-dialog input:focus-visible,[data-settings-open]:focus-visible {outline:3px solid var(--primary,var(--p,#6750a4));outline-offset:3px;}
    [data-pill-nav] .nav button.fursa-settings-btn,[data-pill-nav] .nav button.fursa-unknown-soon {display:grid;place-items:center;align-content:center;gap:3px;min-width:0;min-height:52px;padding:3px 2px;border:0;border-radius:999px;background:transparent;color:var(--muted,var(--v,#49454f));font-size:.65rem;font-weight:700;line-height:1.1;cursor:pointer;}
    [data-pill-nav] .nav button.fursa-settings-btn:hover {background:var(--surface-container,var(--sl,#f7f2fa));}
    [data-pill-nav] .nav button.fursa-unknown-soon {opacity:.5;cursor:not-allowed;}
    [data-pill-nav] .nav button.fursa-unknown-soon small {font-size:.5rem;font-weight:500;white-space:nowrap;}
    [data-pill-nav] .nav button.fursa-unknown-soon svg {width:24px;height:24px;fill:currentColor;}
  `;
  document.head.append(style);

  const HELP_ICON = 'M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z';
  const FONT_NAMES = {system: 'Default', noto: 'Noto Sans Arabic'};
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  let dialog = null, radios = [], authButton = null, statusEl = null, accountEl = null, whereEl = null, previewLabel = null, opener = null;
  let account = null, ready = false, busy = false, failed = false, closing = false, closeTimer = 0;

  const currentFont = () => (window.UADTheme && window.UADTheme.getFont ? window.UADTheme.getFont() : (document.documentElement.dataset.font || 'noto'));
  function syncRadios() {
    const f = currentFont();
    radios.forEach(r => { r.checked = r.value === f; });
    if (previewLabel) previewLabel.textContent = 'Preview \u00b7 Arabic in ' + (FONT_NAMES[f] || f);
  }

  function renderAccount() {
    if (!dialog) return;
    whereEl.textContent = account ? 'Settings are saved to your account.' : 'Settings are saved on this device. Log in to save them to your account.';
    accountEl.textContent = account ? 'Signed in as ' + (account.email || account.displayName || 'your account') + '.' : 'You are not signed in.';
    authButton.textContent = busy ? 'Please wait\u2026' : failed ? 'Sign-in unavailable' : !ready ? 'Loading sign-in\u2026' : account ? 'Log out' : 'Log in with Google';
    authButton.disabled = busy || !ready || failed;
  }

  const setGear = on => { if (opener && opener.isConnected) opener.classList.toggle('fs-gear-turned', on); };

  // Animated close: shrink back into the button, then really close the dialog.
  function closeDialog() {
    if (!dialog || !dialog.open || closing) return;
    closing = true;
    dialog.classList.remove('fs-open');
    setGear(false);
    const finish = () => { clearTimeout(closeTimer); if (!closing) return; closing = false; if (dialog.open) dialog.close(); };
    if (reduceMotion.matches) finish();
    else closeTimer = setTimeout(finish, 280);
  }

  function build() {
    if (dialog) return;
    dialog = document.createElement('dialog');
    dialog.id = 'fursa-settings-dialog';
    dialog.setAttribute('aria-labelledby', 'fursa-settings-title');
    dialog.innerHTML = `
      <button id="fursa-settings-close" type="button" aria-label="Close settings">\u00d7</button>
      <h2 id="fursa-settings-title">Settings</h2>
      <p class="fs-note" id="fursa-settings-where"></p>
      <h3>Arabic font</h3>
      <div class="fs-options" role="radiogroup" aria-label="Arabic font">
        <label class="fs-opt"><input type="radio" name="fursa-font" value="system"><span><b>Default</b><small>The Arabic font your device normally uses</small></span></label>
        <label class="fs-opt"><input type="radio" name="fursa-font" value="noto"><span><b>Noto Sans Arabic</b><small>Google's Arabic font</small></span></label>
      </div>
      <div class="fs-preview" aria-live="polite">
        <span class="fs-preview-label" id="fursa-settings-preview-label">Preview</span>
        <p class="fs-preview-ar" lang="ar" dir="rtl">مرحباً بكم في فرصة العربية. هذا المستشفي يضم نخبة من أفضل الأطبَّاء.</p>
        <p class="fs-preview-en">English text stays the same: the quick brown fox jumps over the lazy dog.</p>
      </div>
      <h3>Account</h3>
      <p id="fursa-settings-account"></p>
      <button id="fursa-settings-auth" type="button" disabled>Loading sign-in\u2026</button>
      <p id="fursa-settings-status" role="status" aria-live="polite"></p>`;
    document.body.append(dialog);
    radios = [...dialog.querySelectorAll('input[name=fursa-font]')];
    authButton = dialog.querySelector('#fursa-settings-auth');
    statusEl = dialog.querySelector('#fursa-settings-status');
    accountEl = dialog.querySelector('#fursa-settings-account');
    whereEl = dialog.querySelector('#fursa-settings-where');
    previewLabel = dialog.querySelector('#fursa-settings-preview-label');

    radios.forEach(r => r.addEventListener('change', () => {
      if (!r.checked) return;
      if (window.UADTheme && window.UADTheme.setFont) window.UADTheme.setFont(r.value);
      else {
        try { localStorage.setItem('uad-font', r.value); } catch (e) {}
        document.documentElement.dataset.font = r.value;
      }
      syncRadios();
    }));
    window.addEventListener('uad-font-change', syncRadios);

    dialog.querySelector('#fursa-settings-close').addEventListener('click', closeDialog);
    dialog.addEventListener('cancel', event => { event.preventDefault(); closeDialog(); });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog();
    });
    dialog.addEventListener('close', () => {
      closing = false; clearTimeout(closeTimer);
      dialog.classList.remove('fs-open');
      setGear(false);
      if (opener && opener.isConnected) opener.focus();
    });

    authButton.addEventListener('click', async () => {
      if (!ready || busy || !window.FursaAccountAuth) return;
      busy = true; statusEl.textContent = ''; renderAccount();
      try {
        if (account) await window.FursaAccountAuth.signOut();
        else await window.FursaAccountAuth.signIn();
      } catch (error) {
        console.error('Settings account action failed:', error);
        statusEl.textContent = error.code === 'auth/popup-closed-by-user' ? 'Sign-in cancelled.' : error.code === 'auth/popup-blocked' ? 'Your browser blocked the login window. Allow popups for this site and try again.' : 'Could not complete that. Please try again.';
      } finally { busy = false; renderAccount(); }
    });
    syncRadios();
    renderAccount();
  }

  function open(from) {
    build();
    if (dialog.open) return;
    opener = from || null;
    // Measure the button before the menu drawer (desktop) starts sliding away.
    const origin = opener && opener.isConnected ? opener.getBoundingClientRect() : null;
    if (window.SharedHamburgerMenu) window.SharedHamburgerMenu.close({ restoreFocus: false });
    syncRadios();
    renderAccount();
    dialog.classList.remove('fs-open');
    dialog.showModal();
    // Work out where the panel should grow from: its own centre to the button's centre.
    dialog.style.transition = 'none';
    dialog.style.transform = 'none';
    const box = dialog.getBoundingClientRect();
    const ox = origin ? origin.left + origin.width / 2 : innerWidth / 2;
    const oy = origin ? origin.top + origin.height / 2 : innerHeight;
    dialog.style.setProperty('--fs-dx', (ox - (box.left + box.width / 2)) + 'px');
    dialog.style.setProperty('--fs-dy', (oy - (box.top + box.height / 2)) + 'px');
    dialog.style.removeProperty('transform');
    void dialog.offsetWidth;
    dialog.style.removeProperty('transition');
    void dialog.offsetWidth;
    dialog.classList.add('fs-open');
    setGear(true);
  }
  window.FursaSettings = { open, close: closeDialog };

  document.addEventListener('click', event => {
    const button = event.target.closest && event.target.closest('[data-settings-open]');
    if (!button) return;
    event.preventDefault();
    open(button);
  });

  // Swap the old placeholders: Settings becomes a working button (pill nav and menu drawer),
  // and the pill-nav login button becomes an "Unknown, coming soon" placeholder (login now lives in Settings).
  function fixNavigation() {
    document.querySelectorAll('[data-pill-nav] .fursa-settings-coming-soon').forEach(old => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'fursa-settings-btn';
      b.setAttribute('data-settings-open', '');
      b.setAttribute('aria-haspopup', 'dialog');
      b.setAttribute('aria-label', 'Open settings');
      b.innerHTML = '<span class="material-symbols-rounded" aria-hidden="true">settings</span><span>Settings</span>';
      old.replaceWith(b);
    });
    document.querySelectorAll('[data-pill-nav] .nav button[data-account-open]').forEach(old => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'fursa-unknown-soon';
      b.disabled = true;
      b.setAttribute('aria-label', 'Unknown \u2014 coming soon');
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + HELP_ICON + '"/></svg><span>Unknown</span><small>Coming soon</small>';
      old.replaceWith(b);
    });
    const drawerSettings = document.getElementById('settings-menu-button');
    if (drawerSettings) {
      if (drawerSettings.disabled || !drawerSettings.hasAttribute('data-settings-open')) {
        drawerSettings.disabled = false;
        drawerSettings.setAttribute('data-settings-open', '');
        drawerSettings.innerHTML = '<span class="material-symbols-rounded" aria-hidden="true">settings</span><span>Settings</span>';
      }
    } else {
      const progress = document.getElementById('progress-menu-button');
      if (progress) {
        const b = document.createElement('button');
        b.id = 'settings-menu-button';
        b.type = 'button';
        b.setAttribute('data-settings-open', '');
        b.innerHTML = '<span class="material-symbols-rounded" aria-hidden="true">settings</span><span>Settings</span>';
        progress.after(b);
      }
    }
  }

  function init() {
    fixNavigation();
    new MutationObserver(fixNavigation).observe(document.body, { childList: true, subtree: true });
    Promise.all([import('./firebase-auth.js'), import('https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js')])
      .then(([firebase, api]) => {
        api.onAuthStateChanged(firebase.auth, user => { account = user; ready = true; renderAccount(); },
          () => { failed = true; renderAccount(); });
      })
      .catch(error => { failed = true; renderAccount(); console.warn('Settings: sign-in could not load.', error); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
