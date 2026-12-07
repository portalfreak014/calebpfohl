(() => {
  'use strict';
  // The home page loads the icon font with its variable axes (FILL, wght, GRAD, opsz), and the nav styling asks for them.
  // flashcards.html loads the bare font, so match the home page's request here.
  const fontLink = [...document.querySelectorAll('link[href*="fonts.googleapis.com"]')].find(link => /Material\+Symbols\+Rounded/.test(link.href));
  if (fontLink && !/FILL/.test(fontLink.href)) {
    fontLink.href = fontLink.href.replace('family=Material+Symbols+Rounded', 'family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200');
  }

  const root = document.querySelector('[data-pill-nav]');
  const overlay = document.getElementById('deck-overlay');
  if (!root || !overlay) return;
  let previous;
  function sync() {
    const open = overlay.classList.contains('is-open');
    if (open === previous) return;
    previous = open;
    if (open) {
      if (root.contains(document.activeElement)) document.getElementById('back-to-sets')?.focus({preventScroll:true});
      root.inert = true;
      root.hidden = true;
      root.setAttribute('aria-hidden', 'true');
    } else {
      root.dispatchEvent(new Event('pill-nav:reset'));
      root.inert = false;
      root.hidden = false;
      root.removeAttribute('aria-hidden');
    }
  }
  new MutationObserver(sync).observe(overlay, {attributes:true, attributeFilter:['class']});
  window.addEventListener('pageshow', sync);
  sync();
})();
