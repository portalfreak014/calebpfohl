(() => {
  const root = document.querySelector('[data-pill-nav]');
  if (!root) return;

  // Pages differ in how they load the icon font and style it; make sure the nav always has both.
  if (!document.querySelector('link[href*="Material+Symbols+Rounded"]')) {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap';
    document.head.appendChild(fontLink);
  }

  // Works whether the page is served as arabic.html or as the extensionless /arabic URL.
  const page = (location.pathname.split('/').pop() || 'arabic').replace(/\.html$/, '') + '.html';
  const onHome = page === 'arabic.html';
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
      /* Icon styling owned by the nav so it does not depend on the host page. */
      [data-pill-nav] .material-symbols-rounded {
        font-family:"Material Symbols Rounded";font-weight:normal;font-style:normal;font-size:24px;line-height:1;
        letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;direction:ltr;
        -webkit-font-feature-settings:"liga";font-feature-settings:"liga";-webkit-font-smoothing:antialiased;
        font-variation-settings:"FILL" 0,"wght" 500,"GRAD" 0,"opsz" 24;
      }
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
      /* Center Study button: solid, fully rounded, so it reads as an action rather than a page. */
      [data-pill-nav] .study-fab {
        display:grid;place-items:center;gap:3px;min-height:52px;margin:0 3px;padding:3px 4px;
        border:0;border-radius:999px;background:var(--sf-bg);color:var(--sf-fg);opacity:1;
        font:700 .68rem/1.1 "Noto Sans","Noto Sans Arabic",system-ui,sans-serif;cursor:pointer;
        box-shadow:0 2px 8px rgb(0 0 0 / .28);
      }
      [data-pill-nav] .study-fab:hover { filter:brightness(1.06); }
      [data-pill-nav] .study-fab:focus-visible { outline:3px solid var(--sf-bg);outline-offset:3px; }
      [data-pill-nav] .study-fab .material-symbols-rounded { transition:transform 260ms ease; }
      [data-pill-nav] .study-fab[aria-expanded=true] .material-symbols-rounded { transform:rotate(90deg); }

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
      [data-pill-nav] .study-menu .bubble .material-symbols-rounded { font-size:28px; }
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
        [data-pill-nav] .nav, [data-pill-nav] .study-fab .material-symbols-rounded,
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

  document.documentElement.setAttribute('data-pill-navigation', '');
  const desktop = window.matchMedia('(min-width: 700px)');
  const nav = root.querySelector('.nav');
  const fab = root.querySelector('.study-fab');
  const menu = root.querySelector('.study-menu');
  const scrim = root.querySelector('.study-scrim');
  const fabIcon = fab.querySelector('.material-symbols-rounded');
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
    fabIcon.textContent = open ? 'close' : 'school';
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
