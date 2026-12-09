import { auth } from './firebase-auth.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const gate = () => window.FursaAccountAuth;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

const ERRORS = {
  'auth/invalid-email': 'That email address does not look right.',
  'auth/missing-email': 'Enter your email address.',
  'auth/missing-password': 'Enter a password.',
  'auth/weak-password': 'Use a password with at least 6 characters.',
  'auth/email-already-in-use': 'That email already has an account. Choose Log in instead. If you first signed up with Google, continue with Google, then add a password under Sign-in methods in Settings.',
  'auth/invalid-credential': 'The email or password is incorrect.',
  'auth/wrong-password': 'The email or password is incorrect.',
  'auth/user-not-found': 'The email or password is incorrect.',
  'auth/too-many-requests': 'Too many attempts. Wait a little and try again.',
  'auth/network-request-failed': 'Network problem. Check your connection and try again.',
  'auth/operation-not-allowed': 'Email sign-in is not turned on yet. The site owner needs to enable Email/Password sign-in in Firebase.',
  'auth/popup-closed-by-user': 'Sign-in cancelled.',
  'auth/cancelled-popup-request': 'Sign-in cancelled.',
  'auth/popup-blocked': 'Your browser blocked the login window. Allow popups for this site and try again.',
  'auth/credential-already-in-use': 'That login already belongs to a different account.',
  'auth/provider-already-linked': 'That sign-in method is already connected.',
  'auth/requires-recent-login': 'For security, log out and back in, then try again.',
  'auth/unauthorized-domain': 'This site domain is not authorized for Firebase login.'
};
const message = e => ERRORS[e && e.code] || ('Something went wrong (' + ((e && e.code) || 'unknown error') + '). Please try again.');

const style = document.createElement('style');
style.textContent = `
  #fursa-auth-card{box-sizing:border-box;width:min(420px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;padding:26px 24px 22px;border:1px solid var(--outline-variant,var(--ov,#cac4d0));border-radius:28px;background:var(--surface,var(--s,#fffbfe));color:var(--text,var(--ink,#1c1b1f));font:16px/1.5 'Noto Sans','Noto Sans Arabic',system-ui,sans-serif;box-shadow:0 24px 80px #0006;opacity:0;transform:translateY(22px) scale(.94);transition:opacity .2s ease,transform .26s ease;}
  #fursa-auth-card.fa-open{opacity:1;transform:none;transition:opacity .2s ease,transform .45s cubic-bezier(.2,.9,.25,1.1);}
  #fursa-auth-card::backdrop{background:#0006;opacity:0;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);transition:opacity .22s ease;}
  #fursa-auth-card.fa-open::backdrop{opacity:1;}
  @media (prefers-reduced-motion:reduce){#fursa-auth-card,#fursa-auth-card.fa-open{transform:none;transition:opacity .12s ease;}#fursa-auth-card::backdrop{transition:none;}}
  #fursa-auth-card h2{margin:0 44px 12px 0;font-size:1.4rem;line-height:1.25;}
  #fursa-auth-card p{margin:0;overflow-wrap:anywhere;}
  #fa-close{position:absolute;top:12px;right:12px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:inherit;font:26px/1 system-ui;cursor:pointer;}
  #fa-close:hover{background:rgb(127 127 127 / .2);}
  .fa-tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:0 0 14px;padding:4px;border-radius:999px;background:var(--surface-container,var(--sl,#f7f2fa));}
  .fa-tabs button{padding:9px 10px;border:0;border-radius:999px;background:transparent;color:var(--muted,var(--v,#49454f));font:700 .88rem system-ui;cursor:pointer;}
  .fa-tabs button[aria-selected=true]{background:var(--primary-container,var(--pc,#e9ddff));color:var(--on-primary-container,var(--opc,#21005d));}
  .fa-lead{margin:0 0 16px !important;font-size:.9rem;color:var(--muted,var(--v,#49454f));}
  .fa-google{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:48px;border:1.5px solid var(--outline-variant,var(--ov,#cac4d0));border-radius:999px;background:transparent;color:inherit;font:700 .95rem system-ui;cursor:pointer;}
  .fa-google:hover{background:var(--surface-container,var(--sl,#f7f2fa));}
  .fa-g{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#fff;color:#4285f4;font:800 .8rem system-ui;}
  .fa-or{display:flex;align-items:center;gap:12px;margin:16px 0;color:var(--muted,var(--v,#49454f));font-size:.78rem;}
  .fa-or::before,.fa-or::after{content:'';flex:1;height:1px;background:var(--outline-variant,var(--ov,#cac4d0));}
  .fa-form{display:grid;gap:12px;}
  .fa-label{display:grid;gap:5px;font-size:.8rem;font-weight:700;color:var(--muted,var(--v,#49454f));}
  .fa-label input{box-sizing:border-box;width:100%;min-height:46px;padding:10px 14px;border:1.5px solid var(--outline-variant,var(--ov,#cac4d0));border-radius:14px;background:var(--surface,var(--s,#fffbfe));color:var(--text,var(--ink,#1c1b1f));font:400 1rem 'Noto Sans',system-ui,sans-serif;}
  .fa-label input:focus{outline:none;border-color:var(--primary,var(--p,#6750a4));box-shadow:0 0 0 1px var(--primary,var(--p,#6750a4));}
  .fa-pw{position:relative;display:block;}
  .fa-pw input{padding-right:48px;}
  .fa-pw button{position:absolute;top:2px;right:2px;display:grid;place-items:center;width:42px;height:42px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--muted,var(--v,#49454f));cursor:pointer;}
  .fa-submit{min-height:48px;padding:10px 16px;border:0;border-radius:999px;background:var(--primary,var(--p,#6750a4));color:var(--on-primary,#fff);font:700 .95rem system-ui;cursor:pointer;}
  .fa-submit:disabled,.fa-google:disabled,.fa-small:disabled{opacity:.55;cursor:wait;}
  .fa-link{justify-self:center;padding:4px 8px;border:0;background:transparent;color:var(--primary,var(--p,#6750a4));font:700 .85rem system-ui;cursor:pointer;}
  .fa-status{min-height:1.4em;margin-top:12px !important;font-size:.85rem;}
  .fa-status.err{color:#c62828;}
  .fa-status.ok{color:#2e7d32;}
  html[data-theme=dark] .fa-status.err{color:#ef9a9a;}
  html[data-theme=dark] .fa-status.ok{color:#81c784;}
  .fa-note{margin-top:14px !important;font-size:.75rem;color:var(--muted,var(--v,#49454f));}
  .fa-methods{display:grid;gap:10px;margin:0 0 16px;padding:0;list-style:none;}
  .fa-methods li{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1.5px solid var(--outline-variant,var(--ov,#cac4d0));border-radius:16px;}
  .fa-methods li > div{flex:1;min-width:0;}
  .fa-methods b{display:block;font-size:.92rem;}
  .fa-methods small{display:block;overflow:hidden;text-overflow:ellipsis;color:var(--muted,var(--v,#49454f));}
  .fa-mi{display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:50%;background:var(--primary-container,var(--pc,#e9ddff));color:var(--on-primary-container,var(--opc,#21005d));font:800 .9rem system-ui;}
  .fa-mi.material-symbols-rounded{font-size:20px;}
  .fa-ok{font-size:.75rem;font-weight:800;color:var(--primary,var(--p,#6750a4));}
  .fa-small{padding:8px 14px;border:0;border-radius:999px;background:var(--primary,var(--p,#6750a4));color:var(--on-primary,#fff);font:700 .82rem system-ui;cursor:pointer;}
  #fursa-auth-card button:focus-visible,#fursa-auth-card input:focus-visible{outline:3px solid var(--primary,var(--p,#6750a4));outline-offset:2px;}
`;
document.head.append(style);

let dialog = null, body = null, opener = null, closing = false, closeTimer = 0, doneTimer = 0;
let mode = 'signup', busy = false, note = '', prefill = '';
let msg = { text: '', kind: '' };

const field = (label, name, type, extra) => `<label class='fa-label'>${label}<input name='${name}' type='${type}' ${extra || ''}></label>`;
const statusLine = () => `<p class='fa-status ${msg.kind}' role='status' aria-live='polite'>${esc(msg.text)}</p>`;

function viewAuth() {
  const signup = mode === 'signup';
  const lead = note || (signup
    ? 'Make an account to keep your progress safe and use it on any device. Everything you have done on this device so far comes with you.'
    : 'Welcome back. Log in to pick up where you left off. Anything you did on this device is added to your account.');
  return `
    <h2 id='fursa-auth-title'>${signup ? 'Create your account' : 'Log in'}</h2>
    <div class='fa-tabs' role='tablist'>
      <button type='button' role='tab' data-act='tab-signup' aria-selected='${signup}'>Sign up</button>
      <button type='button' role='tab' data-act='tab-login' aria-selected='${!signup}'>Log in</button>
    </div>
    <p class='fa-lead'>${esc(lead)}</p>
    <button type='button' class='fa-google' data-act='google'><span class='fa-g' aria-hidden='true'>G</span>Continue with Google</button>
    <div class='fa-or'><span>or with email</span></div>
    <form class='fa-form' data-form='${signup ? 'signup' : 'login'}' novalidate>
      ${signup ? field('Name (optional)', 'name', 'text', "autocomplete='name'") : ''}
      ${field('Email', 'email', 'email', "autocomplete='email' inputmode='email' value='" + esc(prefill) + "'")}
      <label class='fa-label'>Password<span class='fa-pw'><input name='password' type='password' autocomplete='${signup ? 'new-password' : 'current-password'}'><button type='button' data-act='toggle-pw' aria-label='Show password'><span class='material-symbols-rounded' aria-hidden='true'>visibility</span></button></span></label>
      <button class='fa-submit' type='submit'>${signup ? 'Create account' : 'Log in'}</button>
      ${signup ? '' : "<button type='button' class='fa-link' data-act='reset'>Forgot password?</button>"}
    </form>
    ${statusLine()}`;
}

function viewReset() {
  return `
    <h2 id='fursa-auth-title'>Reset password</h2>
    <p class='fa-lead'>Enter your email and we will send you a link to choose a new password.</p>
    <form class='fa-form' data-form='reset' novalidate>
      ${field('Email', 'email', 'email', "autocomplete='email' inputmode='email' value='" + esc(prefill) + "'")}
      <button class='fa-submit' type='submit'>Send reset link</button>
      <button type='button' class='fa-link' data-act='tab-login'>Back to log in</button>
    </form>
    ${statusLine()}`;
}

function viewManage(user) {
  const google = user.providerData.find(p => p.providerId === 'google.com');
  const pw = user.providerData.find(p => p.providerId === 'password');
  return `
    <h2 id='fursa-auth-title'>Sign-in methods</h2>
    <p class='fa-lead'>One account, more than one way in. Everything you study stays under this one account. ${esc(user.email || '')}</p>
    <ul class='fa-methods'>
      <li><span class='fa-mi' aria-hidden='true'>G</span><div><b>Google</b><small>${google ? esc(google.email || 'Connected') : 'Not connected'}</small></div>${google ? "<span class='fa-ok'>Connected</span>" : "<button type='button' class='fa-small' data-act='link-google'>Connect</button>"}</li>
      <li><span class='fa-mi material-symbols-rounded' aria-hidden='true'>mail</span><div><b>Email and password</b><small>${pw ? esc(pw.email || 'Connected') : 'Not set up'}</small></div>${pw ? "<span class='fa-ok'>Connected</span>" : ''}</li>
    </ul>
    ${pw ? '' : `<form class='fa-form' data-form='link-email' novalidate>
      ${field('Email', 'email', 'email', "autocomplete='email' inputmode='email' value='" + esc(prefill || user.email || '') + "'")}
      <label class='fa-label'>New password<span class='fa-pw'><input name='password' type='password' autocomplete='new-password'><button type='button' data-act='toggle-pw' aria-label='Show password'><span class='material-symbols-rounded' aria-hidden='true'>visibility</span></button></span></label>
      <button class='fa-submit' type='submit'>Add email and password</button>
    </form>`}
    ${statusLine()}`;
}

function lock(on) {
  if (!dialog) return;
  dialog.querySelectorAll('#fa-body button, #fa-body input').forEach(el => { el.disabled = on; });
}

function render() {
  const user = auth.currentUser;
  if (user) mode = 'manage';
  else if (mode === 'manage') mode = 'signup';
  body.innerHTML = mode === 'manage' ? viewManage(user) : mode === 'reset' ? viewReset() : viewAuth();
  lock(busy);
}

function say(text, kind) {
  msg = { text: text || '', kind: kind || '' };
  const el = dialog && dialog.querySelector('.fa-status');
  if (el) { el.textContent = msg.text; el.className = 'fa-status ' + msg.kind; }
}

async function run(task, onOk) {
  busy = true; lock(true); say('', '');
  try { await task(); if (onOk) onOk(); }
  catch (error) { handleError(error); }
  finally { busy = false; lock(false); }
}

function handleError(error) {
  console.error('Account action failed:', error);
  if (error && error.code === 'auth/account-exists-with-different-credential') {
    const email = gate() && gate().pendingLinkEmail ? gate().pendingLinkEmail() : '';
    mode = 'login';
    prefill = email || '';
    note = 'You already have an account' + (email ? ' for ' + email : '') + '. Log in with your password and Google will be connected to that same account.';
    msg = { text: '', kind: '' };
    render();
    return;
  }
  say(message(error), 'err');
}

function signedIn() {
  say('You are in. Moving your progress into your account...', 'ok');
  clearTimeout(doneTimer);
  doneTimer = setTimeout(closeAuthCard, 2500);
}

function build() {
  if (dialog) return;
  dialog = document.createElement('dialog');
  dialog.id = 'fursa-auth-card';
  dialog.setAttribute('aria-labelledby', 'fursa-auth-title');
  dialog.innerHTML = "<button id='fa-close' type='button' aria-label='Close'>\u00d7</button><div id='fa-body'></div>";
  document.body.append(dialog);
  body = dialog.querySelector('#fa-body');

  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeAuthCard();
      return;
    }
    if (event.target.closest('#fa-close')) { closeAuthCard(); return; }
    const t = event.target.closest('[data-act]');
    if (!t || busy) return;
    const act = t.dataset.act;
    if (act === 'tab-signup' || act === 'tab-login') { mode = act === 'tab-signup' ? 'signup' : 'login'; note = ''; msg = { text: '', kind: '' }; render(); return; }
    if (act === 'reset') { const e = dialog.querySelector("input[name='email']"); prefill = e ? e.value.trim() : prefill; mode = 'reset'; msg = { text: '', kind: '' }; render(); return; }
    if (act === 'toggle-pw') {
      const input = t.parentElement.querySelector('input');
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      t.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      t.firstChild.textContent = show ? 'visibility_off' : 'visibility';
      return;
    }
    if (act === 'google') { run(() => gate().signInWithGoogle(), signedIn); return; }
    if (act === 'link-google') { run(() => gate().linkGoogle(), () => { msg = { text: 'Google is now connected to your account.', kind: 'ok' }; render(); }); }
  });

  dialog.addEventListener('submit', event => {
    event.preventDefault();
    if (busy) return;
    const form = event.target;
    const kind = form.dataset.form;
    const data = Object.fromEntries(new FormData(form));
    const email = String(data.email || '').trim();
    const password = String(data.password || '');
    const name = String(data.name || '').trim();
    prefill = email;
    if (!email) { say('Enter your email address.', 'err'); return; }
    if (kind === 'reset') {
      run(() => gate().resetPassword(email), () => say('If that email has an account, a reset link is on its way. Check your inbox.', 'ok'));
      return;
    }
    if (!password) { say('Enter a password.', 'err'); return; }
    if (kind === 'signup') { run(() => gate().signUpWithEmail(email, password, name), signedIn); return; }
    if (kind === 'login') { run(() => gate().signInWithEmail(email, password), signedIn); return; }
    if (kind === 'link-email') { run(() => gate().linkEmail(email, password), () => { msg = { text: 'Email and password added. You can now log in either way.', kind: 'ok' }; render(); }); }
  });

  dialog.addEventListener('cancel', event => { event.preventDefault(); closeAuthCard(); });
  dialog.addEventListener('close', () => {
    closing = false; clearTimeout(closeTimer); dialog.classList.remove('fa-open');
    if (opener && opener.isConnected) opener.focus();
  });
}

export function closeAuthCard() {
  if (!dialog || !dialog.open || closing) return;
  closing = true;
  clearTimeout(doneTimer);
  dialog.classList.remove('fa-open');
  const finish = () => { clearTimeout(closeTimer); if (!closing) return; closing = false; if (dialog.open) dialog.close(); };
  if (reduceMotion.matches) finish(); else closeTimer = setTimeout(finish, 260);
}

export function openAuthCard(opts = {}) {
  build();
  opener = opts.source || null;
  mode = opts.mode === 'login' ? 'login' : 'signup';
  note = ''; prefill = ''; msg = { text: '', kind: '' };
  render();
  if (dialog.open) return;
  dialog.classList.remove('fa-open');
  dialog.showModal();
  void dialog.offsetWidth;
  dialog.classList.add('fa-open');
}

window.FursaAuthCard = { open: openAuthCard, close: closeAuthCard };
