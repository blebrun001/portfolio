(() => {
  const artwork = document.querySelector('.artwork');
  const images = window.portfolioBloomImages || [];
  if (!artwork || !images.length) return;

  const layer = document.createElement('div');
  layer.className = 'bloom-layer';
  document.body.append(layer);
  const step = document.querySelector('.portfolio-step');
  const main = artwork.closest('main');
  step.addEventListener('click', () => { if (!active) artwork.click(); });
  const blooms = [];
  let active = false;
  let lastPoint = null;
  let lastTime = 0;
  let queue = [];

  function nextImage() {
    if (!queue.length) {
      queue = images.slice();
      for (let i = queue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [queue[i], queue[j]] = [queue[j], queue[i]];
      }
    }
    return queue.pop();
  }
  function removeBloom(bloom) {
    if (bloom.removing) return;
    bloom.removing = true;
    clearTimeout(bloom.timer);
    bloom.element.classList.add('is-leaving');
    const index = blooms.indexOf(bloom);
    if (index !== -1) blooms.splice(index, 1);
    setTimeout(() => bloom.element.remove(), 240);
  }
  function scheduleRemoval(bloom) {
    clearTimeout(bloom.timer);
    bloom.timer = setTimeout(() => removeBloom(bloom), 3000);
  }
  function createBloom(x, y) {
    if (blooms.length >= 5) {
      const oldest = blooms.find(bloom => !bloom.pinned);
      if (!oldest) return;
      removeBloom(oldest);
    }
    const item = nextImage();
    const link = document.createElement('div');
    link.className = 'bloom-image';
    link.style.left = `${x}px`;
    link.style.top = `${y}px`;
    const driftAngle = Math.random() * Math.PI * 2;
    const driftDistance = 8 + Math.random() * 6;
    link.style.setProperty('--drift-x', `${Math.cos(driftAngle) * driftDistance}px`);
    link.style.setProperty('--drift-y', `${Math.sin(driftAngle) * driftDistance}px`);
    const image = document.createElement('img');
    image.src = item.src;
    image.alt = window.portfolioCaptions?.[window.portfolioI18n.lang]?.[images.indexOf(item)] || item.alt;
    image.draggable = false;
    link.append(image);
    layer.append(link);
    const bloom = { element: link, timer: null, pinned: false, removing: false };
    blooms.push(bloom);
    const pin = () => { bloom.pinned = true; clearTimeout(bloom.timer); };
    const unpin = () => {
      if (link.matches(':hover') || link.matches(':focus')) return;
      bloom.pinned = false;
      scheduleRemoval(bloom);
    };
    link.addEventListener('pointerenter', pin);
    link.addEventListener('pointerleave', unpin);
    link.addEventListener('focus', pin);
    link.addEventListener('blur', unpin);
    requestAnimationFrame(() => requestAnimationFrame(() => link.classList.add('is-open')));
    scheduleRemoval(bloom);
  }
  document.addEventListener('click', event => {
    if (!active || document.querySelector('dialog[open]') ||
        event.target.closest('header, footer, dialog')) return;
    active = false;
    document.body.classList.remove('bloom-active');
    lastPoint = null;
    blooms.slice().forEach(removeBloom);
    const categories = document.querySelector('.portfolio-categories');
    const artworkHadFocus = document.activeElement === artwork;
    categories.hidden = false;
    document.body.classList.add('categories-open');
    categories.dispatchEvent(new Event('categories-open'));
    if (artworkHadFocus || document.activeElement === step) categories.querySelector('button')?.focus({ preventScroll: true });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      categories.animate([
        { opacity: 0, transform: 'translateY(18px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 650, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    }
    // Prevent the bust's own click handler from immediately activating the mode again.
    if (artwork.contains(event.target) || step.contains(event.target)) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
  artwork.addEventListener('click', () => {
    // The existing bust handler ignores touch drags; activate only after a real click.
    if (!artwork.classList.contains('is-reduced')) return;
    active = true;
    document.body.classList.add('bloom-active');
    document.querySelector('.portfolio-categories').hidden = true;
    document.body.classList.remove('categories-open');
    lastPoint = null;
    if (getComputedStyle(step).display !== 'none') {
      const area = main.getBoundingClientRect();
      createBloom(area.left + area.width * .23, area.top + area.height * .18);
      createBloom(area.left + area.width * .77, area.top + area.height * .72);
    }
  });
  window.addEventListener('pointermove', event => {
    if (!active || document.querySelector('dialog[open]')) return;
    if (event.pointerType === 'touch' && !main.contains(event.target)) return;
    const now = performance.now();
    if (!lastPoint) { lastPoint = { x: event.clientX, y: event.clientY }; lastTime = now; return; }
    const distance = Math.hypot(event.clientX - lastPoint.x, event.clientY - lastPoint.y);
    if (distance < 110 || now - lastTime < 500) return;
    lastPoint = { x: event.clientX, y: event.clientY };
    lastTime = now;
    createBloom(event.clientX, event.clientY);
  });
  const mobile = matchMedia('(max-width: 700px), (pointer: coarse) and (max-width: 1024px)');
  const hero = document.createElement('div');
  hero.className = 'scroll-hero';
  const stage = document.createElement('div');
  stage.className = 'scroll-stage';
  hero.append(stage);
  const header = document.querySelector('.page > header');
  const list = document.querySelector('.portfolio-categories');
  let bloomTimer;
  function autoBloom() {
    const x = stage.clientWidth * (.15 + Math.random() * .7);
    const y = stage.clientHeight * ((Math.random() < .5 ? .08 : .74) + Math.random() * .17);
    createBloom(x, y);
    bloomTimer = setTimeout(autoBloom, 850 + Math.random() * 750);
  }
  function syncScroll() {
    const reduced = scrollY > Math.min(64, innerHeight * .08);
    artwork.classList.toggle('is-reduced', reduced);
    const label = reduced ? window.portfolioI18n.t('reduced') : document.querySelector('#bust').alt;
    if (artwork.getAttribute('aria-label') !== label) artwork.setAttribute('aria-label', label);
    const blooming = reduced && hero.getBoundingClientRect().bottom >= innerHeight &&
      !document.hidden && !document.querySelector('dialog[open]');
    if (blooming && !bloomTimer) autoBloom();
    if (!blooming && bloomTimer) {
      clearTimeout(bloomTimer);
      bloomTimer = null;
      blooms.slice().forEach(removeBloom);
    }
  }
  function measureHeader() {
    main.style.setProperty('--header-height', header.offsetHeight + 'px');
    syncScroll();
  }
  const headerObserver = new ResizeObserver(measureHeader);
  const dialogObserver = new MutationObserver(syncScroll);
  function syncLayout() {
    if (mobile.matches) {
      active = false;
      document.body.classList.remove('bloom-active', 'categories-open');
      blooms.slice().forEach(removeBloom);
      list.hidden = true;
      artwork.before(hero);
      stage.append(artwork, layer);
      artwork.disabled = true;
      headerObserver.observe(header);
      document.querySelectorAll('dialog').forEach(dialog => dialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] }));
      window.addEventListener('scroll', syncScroll, { passive: true });
      window.addEventListener('resize', measureHeader);
      document.addEventListener('visibilitychange', syncScroll);
      document.addEventListener('languagechange', syncScroll);
      measureHeader();
    } else if (hero.isConnected) {
      window.removeEventListener('scroll', syncScroll);
      window.removeEventListener('resize', measureHeader);
      document.removeEventListener('visibilitychange', syncScroll);
      document.removeEventListener('languagechange', syncScroll);
      headerObserver.disconnect();
      dialogObserver.disconnect();
      clearTimeout(bloomTimer);
      bloomTimer = null;
      blooms.slice().forEach(removeBloom);
      hero.replaceWith(artwork);
      document.body.append(layer);
      artwork.disabled = false;
      artwork.classList.remove('is-reduced');
      artwork.setAttribute('aria-label', window.portfolioI18n.t('reduce'));
      list.hidden = true;
    }
  }
  syncLayout();
  mobile.addEventListener('change', syncLayout);
})();
