(() => {
  const artwork = document.querySelector('.artwork');
  const images = window.portfolioBloomImages || [];
  if (!artwork || !images.length) return;

  const layer = document.createElement('div');
  layer.className = 'bloom-layer';
  document.body.append(layer);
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
    if (!active) return;
    active = false;
    document.body.classList.remove('bloom-active');
    lastPoint = null;
    blooms.slice().forEach(removeBloom);
    const categories = document.querySelector('.portfolio-categories');
    const artworkHadFocus = document.activeElement === artwork;
    categories.hidden = false;
    document.body.classList.add('categories-open');
    categories.dispatchEvent(new Event('categories-open'));
    if (artworkHadFocus) categories.querySelector('button')?.focus();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      categories.animate([
        { opacity: 0, transform: 'translateY(18px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 650, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    }
    // Prevent the bust's own click handler from immediately activating the mode again.
    if (artwork.contains(event.target)) {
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
  });
  window.addEventListener('pointermove', event => {
    if (!active || event.pointerType !== 'mouse' || document.querySelector('dialog[open]')) return;
    const now = performance.now();
    if (!lastPoint) { lastPoint = { x: event.clientX, y: event.clientY }; lastTime = now; return; }
    const distance = Math.hypot(event.clientX - lastPoint.x, event.clientY - lastPoint.y);
    if (distance < 110 || now - lastTime < 500) return;
    lastPoint = { x: event.clientX, y: event.clientY };
    lastTime = now;
    createBloom(event.clientX, event.clientY);
  });
})();
