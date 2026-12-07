(() => {
  const root = document.querySelector('[data-pill-nav]');
  if (!root) return;

  const page = location.pathname.split('/').pop() || 'arabic.html';
  const before = [
    { href: 'arabic.html', icon: 'home', label: 'Home' },
    { href: 'glossary.html', icon: 'menu_book', label: 'Glossary' }
  ];
  const after = [
    { href: 'match.html', icon: 'extension', label: 'Match' }
  ];
  // Center button: opens a small menu of study modes.
  const studyItems = [
    { href: page === 'arabic.html' ? '#chapter-quizzes' : 'arabic.html#chapter-quizzes', icon: 'quiz', label: 'Chapter Quizzes' },
    { href: 'flashcards.html', icon: 'style', label: 'Flashcards', page: 'flashcards.html' },
    { href: 'area-studies.html', icon: 'public', label: 'Area Studies', page: 'area-studies.html' }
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
      /* Center Study button: filled primary so it reads as an action, not a page. */
      [data-pill-nav] .study-fab {
        display:grid;place-items:center;gap:3px;min-height:52px;margin:0 4px;padding:3px 4px;
        border:0;border-radius:20px;background:var(--primary,var(--p,#6750a4));color:var(--on-primary,#fff);
        font:700 .68rem/1.1 "Noto Sans","Noto Sans Arabic",system-ui,sans-serif;cursor:pointer;
        box-shadow:0 2px 8px rgb(0 0 0 / .22);
        transition:border-radius 200ms ease, background-color 200ms ease;
      }
      html[data-theme=dark] [data-pill-nav] .study-fab { color:var(--on-primary,#381e72); }
      [data-pill-nav] .study-fab:hover { filter:brightness(1.06); }
      [data-pill-nav] .study-fab:focus-visible { outline:3px solid var(--primary,var(--p,#6750a4));outline-offset:3px; }
      [data-pill-nav] .study-fab .material-symbols-rounded { transition:transform 220ms ease; }
      [data-pill-nav] .study-fab[aria-expanded=true] { border-radius:999px; }
      [data-pill-nav] .study-fab[aria-expanded=true] .material-symbols-rounded { transform:rotate(90deg); }
      [data-pill-nav] .study-menu {
        position:absolute;left:50%;bottom:calc(100% + 12px);display:flex;flex-direction:column;align-items:stretch;
        gap:8px;width:max-content;min-width:200px;transform:translateX(-50%);pointer-events:none;
      }
      [data-pill-nav] .study-menu a {
        display:flex;place-items:unset;align-items:center;justify-content:flex-start;gap:12px;min-height:52px;padding:0 22px 0 18px;
        border-radius:999px;background:var(--primary-container,var(--pc,#e9ddff));color:var(--on-primary-container,var(--opc,#21005d));
        font:700 .9rem/1.1 "Noto Sans","Noto Sans Arabic",system-ui,sans-serif;text-decoration:none;white-space:nowrap;
        box-shadow:0 3px 12px rgb(0 0 0 / .22);
        opacity:0;transform:translateY(14px) scale(.92);transform-origin:bottom center;pointer-events:none;
        transition:opacity 180ms ease, transform 220ms cubic-bezier(.22,1,.36,1);
      }
      [data-pill-nav] .study-menu a:hover { filter:brightness(.96); }
      [data-pill-nav] .study-menu a .material-symbols-rounded { font-size:24px; }
      [data-pill-nav] .study-menu a[aria-current=page] { outline:2px solid var(--primary,var(--p,#6750a4));outline-offset:-2px; }
      [data-pill-nav] .study-menu.open a { opacity:1;transform:none;pointer-events:auto; }
      [data-pill-nav] .study-menu.open a:nth-child(3) { transition-delay:0ms; }
      [data-pill-nav] .study-menu.open a:nth-child(2) { transition-delay:45ms; }
      [data-pill-nav] .study-menu.open a:nth-child(1) { transition-delay:90ms; }
      [data-pill-nav] .study-scrim { position:fixed;inset:0;z-index:9;background:rgb(0 0 0 / .18);opacity:0;pointer-events:none;transition:opacity 180ms ease; }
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
        [data-pill-nav] .nav, [data-pill-nav] .study-fab, [data-pill-nav] .study-fab .material-symbols-rounded,
        [data-pill-nav] .study-menu a, [data-pill-nav] .study-scrim { transition: none; }
      }
    </style>
    <div class="study-scrim"></div>
    <nav class="nav" aria-label="Primary navigation">
      <div class="study-menu" id="study-menu" role="menu" aria-label="Study modes">
        ${studyItems.map(item => `<a role="menuitem" href="${item.href}"${item.page === page ? ' aria-current="page"' : ''}>
          <span class="material-symbols-rounded" aria-hidden="true">${item.icon}</span>${item.label}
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
    if (open) menu.querySelector('a')?.focus();
    else if (restoreFocus) fab.focus();
  }
  const menuOpen = () => menu.classList.contains('open');

  fab.addEventListener('click', () => setMenu(!menuOpen()));
  scrim.addEventListener('click', () => setMenu(false));
  menu.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuOpen()) { event.stopPropagation(); setMenu(false, { restoreFocus: true }); }
  }, true);
  menu.addEventListener('keydown', event => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const links = [...menu.querySelectorAll('a')];
    const index = links.indexOf(document.activeElement);
    const next = event.key === 'ArrowDown' ? (index + 1) % links.length : (index - 1 + links.length) % links.length;
    links[next].focus();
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
  if (page === 'arabic.html' && location.hash === '#chapter-quizzes') {
    const open = () => {
      const group = document.getElementById('chapter-quizzes-group');
      if (group && !group.open) group.open = true;
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', open, { once: true });
    else open();
  }
})();
