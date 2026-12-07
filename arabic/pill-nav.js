(() => {
  const scriptBase = document.currentScript && document.currentScript.src;
  const root = document.querySelector('[data-pill-nav]');
  if (!root) return;

  // Nav icons are inline SVG (Material icon paths), so they never depend on the icon font loading or its styling.
  const ICONS = {
    home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
    menu_book: 'M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z',
    school: 'M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z',
    account_circle: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM7.07 18.28c.43-.9 3.05-1.78 4.93-1.78s4.51.88 4.93 1.78C15.57 19.36 13.86 20 12 20s-3.57-.64-4.93-1.72zm11.29-1.45c-1.43-1.74-4.9-2.33-6.36-2.33s-4.93.59-6.36 2.33C4.62 15.49 4 13.82 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8c0 1.82-.62 3.49-1.64 4.83zM12 6c-1.94 0-3.5 1.56-3.5 3.5S10.06 13 12 13s3.5-1.56 3.5-3.5S13.94 6 12 6zm0 5c-.83 0-1.5-.67-1.5-1.5S11.17 8 12 8s1.5.67 1.5 1.5S12.83 11 12 11z',
    settings: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z',
    // Material Symbols Rounded "quiz" (same glyph the home page uses); drawn on a 960-unit grid.
    quiz: 'M560-360q17 0 29.5-12.5T602-402q0-17-12.5-29.5T560-444q-17 0-29.5 12.5T518-402q0 17 12.5 29.5T560-360Zm0-128q11 0 20.5-8t11.5-21q2-12 8.5-22t23.5-27q30-30 40-48.5t10-43.5q0-45-31.5-73.5T560-760q-33 0-60 15t-43 43q-6 10-1 21t17 16q11 5 21.5 1t17.5-14q9-13 21-19.5t27-6.5q24 0 39 13.5t15 36.5q0 14-8 26.5T578-596q-29 25-37 38.5T531-518q-1 12 7.5 21t21.5 9ZM320-240q-33 0-56.5-23.5T240-320v-480q0-33 23.5-56.5T320-880h480q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H320Zm0-80h480v-480H320v480ZM160-80q-33 0-56.5-23.5T80-160v-520q0-17 11.5-28.5T120-720q17 0 28.5 11.5T160-680v520h520q17 0 28.5 11.5T720-120q0 17-11.5 28.5T680-80H160Zm160-720v480-480Z',
    style: 'M2.53 19.65l1.34.56v-9.03l-2.43 5.86c-.41 1.02.08 2.19 1.09 2.61zm19.5-3.7L17.07 3.98c-.31-.75-1.04-1.21-1.81-1.23-.26 0-.53.04-.79.15L7.1 5.95c-.75.31-1.21 1.03-1.23 1.8-.01.27.04.54.15.8l4.96 11.97c.31.76 1.05 1.22 1.83 1.23.26 0 .52-.05.77-.15l7.36-3.05c1.02-.42 1.51-1.59 1.09-2.6zM7.88 8.75c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-2 11c0 1.1.9 2 2 2h1.45l-3.45-8.34v6.34z',
    public: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z',
    close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'
  };
  const VIEWBOX = { quiz: '0 -960 960 960' };
  function svgify(scope) {
    scope.querySelectorAll('.material-symbols-rounded').forEach(el => {
      const name = el.textContent.trim();
      if (!ICONS[name]) return;
      el.className = 'pn-icon';
      el.innerHTML = '<svg viewBox="' + (VIEWBOX[name] || '0 0 24 24') + '" aria-hidden="true" focusable="false"><path d="' + ICONS[name] + '"/></svg>';
    });
  }
  const setIcon = (el, name) => {
    el.querySelector('path')?.setAttribute('d', ICONS[name]);
    el.querySelector('svg')?.setAttribute('viewBox', VIEWBOX[name] || '0 0 24 24');
  };

  // Works whether the page is served as arabic.html or as the extensionless /arabic URL.
  const page = (location.pathname.split('/').pop() || 'arabic').replace(/\.html$/, '') + '.html';
  const onHome = page === 'arabic.html';

  // Area Studies gets the same scroll-up button as the other pages.
  if (page === 'area-studies.html' && scriptBase && ![...document.scripts].some(script => /scrollup\.js/.test(script.src))) {
    const scrollScript = document.createElement('script');
    scrollScript.src = new URL('./scrollup.js', scriptBase).href;
    document.body.appendChild(scrollScript);
  }

  const before = [
    { href: 'arabic.html', icon: 'home', label: 'Home' },
    { href: 'glossary.html', icon: 'menu_book', label: 'Glossary' }
  ];
  const after = [
    { href: 'match.html', icon: 'extension', label: 'Match' }
  ];
  // Center button: fans out three study modes (left, top, right).
  const studyItems = [
    { slot: 'left', href: onHome ? '#chapter-quizzes' : 'arabic.html#chapter-quizzes', icon: 'quiz', label: 'Chapter Quizzes' },
    { slot: 'top', href: 'flashcards.html', icon: 'style', label: 'Flashcards', page: 'flashcards.html' },
    { slot: 'right', href: 'area-studies.html', icon: 'public', label: 'Area Studies', page: 'area-studies.html' }
  ];

  const link = item => {
    const active = item.href === page;
    return `<a${active ? ' class="active" aria-current="page"' : ''} href="${item.href}">
      <span class="material-symbols-rounded" aria-hidden="true">${item.icon}</span>
      ${item.label}
    </a>`;
  };

  // Settings is a placeholder (class name is checked by scripts/prepare-navigation.mjs, which skips its own insert when present).
  const settings = '<button class="fursa-settings-coming-soon" type="button" disabled aria-label="Settings — coming soon"><span class="material-symbols-rounded" aria-hidden="true">settings</span><span>Settings</span><small>Coming soon</small></button>';

  root.innerHTML = `
    <style>
      [data-pill-nav] .pn-icon { display:inline-grid;place-items:center;width:24px;height:24px;line-height:0; }
      [data-pill-nav] .pn-icon svg { display:block;width:100%;height:100%;fill:currentColor; }
      /* Study menu colors are set here (not taken from the page) so they look the same on every page. */
      [data-pill-nav] {
        --sf-bg:#6750a4; --sf-fg:#ffffff; --sc-bg:#e9ddff; --sc-fg:#21005d;
        --sl-text:#000000; --sl-shadow:0 1px 3px rgb(0 0 0 / .3); --scrim:rgb(255 255 255 / .62);
      }
      html[data-theme=dark] [data-pill-nav] {
        --sf-bg:#d0bcff; --sf-fg:#381e72; --sc-bg:#4f378b; --sc-fg:#eaddff;
        --sl-text:#ffffff; --sl-shadow:0 1px 3px rgb(0 0 0 / .8); --scrim:rgb(0 0 0 / .62);
      }
      @media (prefers-color-scheme: dark) {
        html:not([data-theme]) [data-pill-nav] {
          --sf-bg:#d0bcff; --sf-fg:#381e72; --sc-bg:#4f378b; --sc-fg:#eaddff;
          --sl-text:#ffffff; --sl-shadow:0 1px 3px rgb(0 0 0 / .8); --scrim:rgb(0 0 0 / .62);
        }
      }
      [data-pill-nav] .nav {
        opacity: 1;
        transform: translateY(0);
        transition: transform 220ms ease, opacity 220ms ease;
      }
      [data-pill-nav] .nav.is-scroll-hidden {
        opacity: 0;
        transform: translateY(calc(100% + 32px + env(safe-area-inset-bottom)));
      }
      [data-pill-nav] .nav.is-scroll-hidden .navin {
        pointer-events: none !important;
      }
      [data-pill-nav] .navin {
        grid-template-columns: repeat(5, minmax(0, 1fr));
        align-items: center;
      }
      [data-pill-nav] .navin .fursa-settings-coming-soon {
        display:grid;place-items:center;align-content:center;gap:2px;min-width:0;min-height:52px;
        padding:3px 2px;border:0;border-radius:999px;background:transparent;
        color:var(--muted,var(--v,#49454f));opacity:.5;cursor:not-allowed;
        font:700 .65rem/1.1 "Noto Sans",system-ui,sans-serif;
      }
      [data-pill-nav] .fursa-settings-coming-soon small {font-size:.5rem;font-weight:500;white-space:nowrap;}
      /* Center Study button: solid, fully rounded. Selectors are strong enough to beat the page's generic
         ".nav button:hover" rule, which otherwise turned it dark on hover/tap while keeping the dark label. */
      [data-pill-nav] .nav .navin button.study-fab,
      [data-pill-nav] .nav .navin button.study-fab:hover,
      [data-pill-nav] .nav .navin button.study-fab:focus,
      [data-pill-nav] .nav .navin button.study-fab:active {
        background:var(--sf-bg);color:var(--sf-fg);opacity:1;
      }
      [data-pill-nav] .nav .navin button.study-fab {
        display:grid;place-items:center;gap:3px;min-height:52px;margin:0 3px;padding:3px 4px;
        border:0;border-radius:999px;
        font:700 .68rem/1.1 "Noto Sans","Noto Sans Arabic",system-ui,sans-serif;cursor:pointer;
        box-shadow:0 2px 8px rgb(0 0 0 / .28);
        -webkit-tap-highlight-color:transparent;
      }
      [data-pill-nav] .nav .navin button.study-fab:hover { filter:brightness(1.06); }
      [data-pill-nav] .nav .navin button.study-fab:focus-visible { outline:3px solid var(--sf-bg);outline-offset:3px; }
      [data-pill-nav] .study-fab .pn-icon { transition:transform 260ms ease; }
      [data-pill-nav] .study-fab[aria-expanded=true] .pn-icon { transform:rotate(90deg); }

      /* Fan of three options: each starts stacked at the button, then slides up and out. */
      [data-pill-nav] .study-menu { position:absolute;left:50%;bottom:calc(100% + 8px);width:0;height:0;pointer-events:none; }
      [data-pill-nav] .study-menu a {
        position:absolute;left:-62px;bottom:0;width:124px;display:flex;flex-direction:column;align-items:center;gap:7px;
        text-decoration:none;text-align:center;pointer-events:none;opacity:0;
        transform:translate(0,34px) scale(.45) rotate(var(--rot,0deg));transform-origin:50% 100%;
        transition:opacity 160ms ease, transform 420ms cubic-bezier(.2,.9,.25,1.12);
      }
      [data-pill-nav] .study-menu a[data-slot=left]  { --tx:-112px; --ty:-6px;   --rot:-16deg; }
      [data-pill-nav] .study-menu a[data-slot=top]   { --tx:0px;    --ty:-122px; --rot:0deg; }
      [data-pill-nav] .study-menu a[data-slot=right] { --tx:112px;  --ty:-6px;   --rot:16deg; }
      [data-pill-nav] .study-menu.open a { opacity:1;pointer-events:auto;transform:translate(var(--tx),var(--ty)) scale(1) rotate(0deg); }
      [data-pill-nav] .study-menu.open a[data-slot=top]   { transition-delay:0ms; }
      [data-pill-nav] .study-menu.open a[data-slot=left]  { transition-delay:70ms; }
      [data-pill-nav] .study-menu.open a[data-slot=right] { transition-delay:140ms; }
      [data-pill-nav] .study-menu .bubble {
        display:grid;place-items:center;width:58px;height:58px;border-radius:50%;
        background:var(--sc-bg);color:var(--sc-fg);box-shadow:0 4px 14px rgb(0 0 0 / .3);
      }
      [data-pill-nav] .study-menu .bubble .pn-icon { width:28px;height:28px; }
      [data-pill-nav] .study-menu a[aria-current=page] .bubble { outline:3px solid var(--sf-bg);outline-offset:2px; }
      [data-pill-nav] .study-menu a:focus-visible .bubble { outline:3px solid var(--sf-bg);outline-offset:3px; }
      [data-pill-nav] .study-menu .lbl {
        color:var(--sl-text);text-shadow:var(--sl-shadow);
        font:700 .86rem/1.15 "Noto Sans","Noto Sans Arabic",system-ui,sans-serif;
      }
      [data-pill-nav] .study-scrim {
        position:fixed;inset:0;z-index:9;background:var(--scrim);opacity:0;pointer-events:none;
        -webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);transition:opacity 200ms ease;
      }
      [data-pill-nav] .study-scrim.open { opacity:1;pointer-events:auto; }
      html[data-pill-navigation] [data-menu-button],
      html[data-pill-navigation] [data-hamburger-menu] {
        display: none !important;
      }
      @media (min-width: 700px) {
        [data-pill-nav] { display: none !important; }
        html[data-pill-navigation] [data-menu-button] { display: grid !important; }
        html[data-pill-navigation] [data-hamburger-menu] { display: block !important; }
      }
      @media (prefers-reduced-motion: reduce) {
        [data-pill-nav] .nav, [data-pill-nav] .study-fab .pn-icon,
        [data-pill-nav] .study-menu a, [data-pill-nav] .study-scrim { transition: none; }
      }
    </style>
    <div class="study-scrim"></div>
    <nav class="nav" aria-label="Primary navigation">
      <div class="study-menu" id="study-menu" role="menu" aria-label="Study modes">
        ${studyItems.map(item => `<a role="menuitem" data-slot="${item.slot}" href="${item.href}"${item.page === page ? ' aria-current="page"' : ''}>
          <span class="bubble"><span class="material-symbols-rounded" aria-hidden="true">${item.icon}</span></span><span class="lbl">${item.label}</span>
        </a>`).join('')}
      </div>
      <div class="navin">
        ${before.map(link).join('')}
        <button class="study-fab" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="study-menu" aria-label="Study modes">
          <span class="material-symbols-rounded" aria-hidden="true">school</span>
          Study
        </button>
        ${after.map(link).join('')}
        ${settings}
      </div>
    </nav>
  `;

  svgify(root);
  // The account button is swapped in by another script after this one runs; convert its icon too.
  new MutationObserver(() => svgify(root)).observe(root, { childList: true, subtree: true });

  document.documentElement.setAttribute('data-pill-navigation', '');
  const desktop = window.matchMedia('(min-width: 700px)');
  const nav = root.querySelector('.nav');
  const fab = root.querySelector('.study-fab');
  const menu = root.querySelector('.study-menu');
  const scrim = root.querySelector('.study-scrim');
  const fabIcon = fab.querySelector('.pn-icon');
  let hidden = false;
  let frame = null;
  let direction = 0;
  let distance = 0;
  const scrollPosition = () => Math.max(0, Math.min(window.scrollY, Math.max(0, document.documentElement.scrollHeight - window.innerHeight)));
  let lastY = scrollPosition();

  function setMenu(open, { restoreFocus = false } = {}) {
    menu.classList.toggle('open', open);
    scrim.classList.toggle('open', open);
    fab.setAttribute('aria-expanded', String(open));
    setIcon(fabIcon, open ? 'close' : 'school');
    if (open) menu.querySelector('[data-slot=top]')?.focus();
    else if (restoreFocus) fab.focus();
  }
  const menuOpen = () => menu.classList.contains('open');

  fab.addEventListener('click', () => setMenu(!menuOpen()));
  scrim.addEventListener('click', () => setMenu(false));
  menu.addEventListener('click', event => {
    const item = event.target.closest('a');
    if (!item) return;
    // Already on the home page: no reload, just open the quizzes and scroll to them.
    if (onHome && item.dataset.slot === 'left') {
      event.preventDefault();
      const section = document.getElementById('chapter-quizzes');
      const group = document.getElementById('chapter-quizzes-group');
      if (group && !group.open && !window.__umbrellaAccordion) group.open = true;
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      try { history.replaceState(null, '', '#chapter-quizzes'); } catch (e) {}
    }
    setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuOpen()) { event.stopPropagation(); setMenu(false, { restoreFocus: true }); }
  }, true);
  menu.addEventListener('keydown', event => {
    const order = ['left', 'top', 'right'].map(slot => menu.querySelector('[data-slot=' + slot + ']'));
    const index = order.indexOf(document.activeElement);
    let next = -1;
    if (event.key === 'ArrowRight') next = (index + 1) % order.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + order.length) % order.length;
    else return;
    event.preventDefault();
    order[next].focus();
  });

  function setHidden(next) {
    if (next && nav.contains(document.activeElement) && document.activeElement.matches(':focus-visible')) return;
    if (hidden === next) return;
    hidden = next;
    nav.classList.toggle('is-scroll-hidden', hidden);
    nav.inert = hidden;
    if (hidden) { nav.setAttribute('aria-hidden', 'true'); setMenu(false); }
    else nav.removeAttribute('aria-hidden');
  }

  function resetScrollState() {
    lastY = scrollPosition();
    direction = 0;
    distance = 0;
    setHidden(false);
  }

  root.addEventListener('pill-nav:reset', resetScrollState);

  function syncNavigation() {
    resetScrollState();
    setMenu(false);
    if (desktop.matches) {
      if (root.contains(document.activeElement)) document.querySelector('[data-menu-button]')?.focus();
      return;
    }
    const menuButton = document.querySelector('[data-menu-button]');
    const menuRoot = document.querySelector('[data-hamburger-menu]');
    const restoreFocus = document.activeElement === menuButton || menuRoot?.contains(document.activeElement);
    window.SharedHamburgerMenu?.close({restoreFocus:false});
    if (restoreFocus) root.querySelector('a')?.focus();
  }

  function updateVisibility() {
    frame = null;
    const y = scrollPosition();
    const delta = y - lastY;
    lastY = y;
    if (desktop.matches || y <= 24) {
      direction = 0;
      distance = 0;
      setHidden(false);
      return;
    }
    if (!delta) return;
    const nextDirection = Math.sign(delta);
    if (nextDirection !== direction) {
      direction = nextDirection;
      distance = 0;
    }
    distance = Math.min(8, distance + Math.abs(delta));
    if (distance < 8) return;
    if (direction < 0) setHidden(false);
    else if (y > 64) setHidden(true);
  }

  desktop.addEventListener('change', syncNavigation);
  window.addEventListener('scroll', () => {
    if (frame === null) frame = requestAnimationFrame(updateVisibility);
  }, {passive:true});
  window.addEventListener('pageshow', resetScrollState);
  window.addEventListener('resize', resetScrollState);
  window.addEventListener('keydown', event => {
    if (event.key === 'Tab') resetScrollState();
  }, true);
  nav.addEventListener('focusin', () => setHidden(false));
  syncNavigation();

  // Arriving from another page with #chapter-quizzes: open that section on the home page.
  if (onHome && location.hash === '#chapter-quizzes') {
    const open = () => {
      const group = document.getElementById('chapter-quizzes-group');
      if (group && !group.open) group.open = true;
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', open, { once: true });
    else open();
  }
})();
