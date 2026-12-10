(() => {
  const list = document.querySelector('.portfolio-categories');
  if (!list) return;
  const i18n = window.portfolioI18n;
  const images = window.portfolioBloomImages || [];
  const categories = [
    ['Infographics', 'infographics'],
    ['3D', 'photorealistic-3d-rendering'],
    ['Branding', 'visual-identity'],
    ['Photography', 'photography'],
    ['Print', 'print-illustration'],
  ];
  const gallery = document.querySelector('#category-gallery');
  const image = gallery.querySelector('figure img');
  const previous = gallery.querySelector('.carousel-previous');
  const next = gallery.querySelector('.carousel-next');
  const caption = gallery.querySelector('figcaption');
  let categoryImages = [];
  let index = 0;
  let opener = null;
  let wheelDistance = 0;
  let wheelHandled = false;
  let wheelTimer;
  let restoringFocus = false;
  let closedByPointer = false;

  function showImage() {
    const item = categoryImages[index];
    const translated = window.portfolioCaptions?.[i18n.lang]?.[images.indexOf(item)];
    image.alt = translated || item.alt;
    image.src = item.src;
    caption.textContent = translated || (images.indexOf(item) >= 41 && i18n.lang === 'en' ? `Visual identity for scientific software and projects — view ${images.indexOf(item) - 40}.` : item.caption || item.alt);
    previous.hidden = next.hidden = categoryImages.length < 2;
  }

  function moveImage(direction) {
    index = (index + direction + categoryImages.length) % categoryImages.length;
    showImage();
  }

  previous.addEventListener('click', () => moveImage(-1));
  next.addEventListener('click', () => moveImage(1));
  let touchStartX = null;
  gallery.addEventListener('touchstart', event => { touchStartX = event.touches[0].clientX; }, { passive: true });
  gallery.addEventListener('touchend', event => {
    if (touchStartX === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) >= 50) moveImage(distance < 0 ? 1 : -1);
  }, { passive: true });

  image.addEventListener('click', event => {
    const midpoint = window.innerWidth / 2;
    moveImage(event.clientX < midpoint ? -1 : 1);
  });
  gallery.addEventListener('wheel', event => {
    if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => {
      wheelDistance = 0;
      wheelHandled = false;
    }, 180);
    if (wheelHandled) return;
    wheelDistance += event.deltaX;
    if (Math.abs(wheelDistance) >= 40) {
      moveImage(wheelDistance > 0 ? 1 : -1);
      wheelHandled = true;
    }
  }, { passive: false });
  gallery.addEventListener('keydown', event => {
    if (event.key === 'Escape') { gallery.close(); return; }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    moveImage(event.key === 'ArrowLeft' ? -1 : 1);
  });
  document.addEventListener('click', event => {
    if (gallery.open && event.target !== opener && !opener.contains(event.target) && !event.target.closest('.category-carousel')) {
      closedByPointer = true;
      gallery.close();
    }
  });
  gallery.addEventListener('close', () => {
    clearTimeout(wheelTimer);
    wheelDistance = 0;
    wheelHandled = false;
    list.hidden = false;
    hidePreview();
    restoringFocus = true;
    if (closedByPointer) opener.classList.add('focus-restored-by-pointer');
    opener.focus({ preventScroll: true });
    restoringFocus = false;
    closedByPointer = false;
    opener = null;
  });

  const row = document.createElement('div');
  row.className = 'category-row';
  const preview = document.createElement('div');
  preview.className = 'category-description category-preview';
  preview.hidden = true;
  list.append(row, preview);
  const previewOpeningDelay = 500;
  let previewAvailableAt = 0;
  let pendingPreviewTimer;
  let previewTimer;
  function hidePreview() {
    clearTimeout(pendingPreviewTimer);
    clearTimeout(previewTimer);
    preview.hidden = true;
  }
  function showPreview(slug) {
    clearTimeout(previewTimer);
    preview.dataset.slug = slug;
    preview.replaceChildren(...(i18n.lang === 'en' ? (window.portfolioCategoryDescriptions[slug] || []) : [i18n.t('descriptions')[categories.findIndex(category => category[1] === slug)]]).filter(Boolean).map(text => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      return paragraph;
    }));
    preview.hidden = !preview.children.length;
  }
  function requestPreview(toggle, slug) {
    clearTimeout(pendingPreviewTimer);
    const remaining = previewAvailableAt - performance.now();
    if (remaining <= 0) {
      showPreview(slug);
      return;
    }
    pendingPreviewTimer = setTimeout(() => {
      if (!list.hidden && toggle.matches(':hover, :focus-visible')) showPreview(slug);
    }, Math.ceil(remaining));
  }
  function schedulePreviewHide() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(hidePreview, 2000);
  }
  list.addEventListener('categories-open', () => {
    hidePreview();
    previewAvailableAt = performance.now() + previewOpeningDelay;
  });
  categories.forEach(([name, slug], categoryIndex) => {
    const section = document.createElement('section');
    section.className = 'portfolio-category';
    const heading = document.createElement('h2');
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'category-toggle';
    const label = document.createElement('span');
    label.textContent = i18n.t('labels')[categoryIndex];
    document.addEventListener('languagechange', () => { label.textContent = i18n.t('labels')[categoryIndex]; if (opener === toggle) { gallery.setAttribute('aria-label', `${label.textContent} — ${i18n.t('gallery')}`); showImage(); } if (!preview.hidden && preview.dataset.slug === slug) showPreview(slug); });
    toggle.append(label);
    toggle.setAttribute('aria-haspopup', 'dialog');
    toggle.setAttribute('aria-controls', gallery.id);
    heading.append(toggle);
    toggle.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') requestPreview(toggle, slug);
    });
    toggle.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'touch') schedulePreviewHide();
    });
    toggle.addEventListener('focus', () => {
      if (!restoringFocus) requestPreview(toggle, slug);
    });
    toggle.addEventListener('blur', () => {
      toggle.classList.remove('focus-restored-by-pointer');
      schedulePreviewHide();
    });
    const items = images.filter(item => item.href.endsWith(`/${slug}.html`));
    toggle.addEventListener('click', () => {
      if (!items.length) return;
      opener = toggle;
      categoryImages = items;
      index = 0;
      gallery.setAttribute('aria-label', `${label.textContent} — ${i18n.t('gallery')}`);
      showImage();
      list.hidden = true;
      gallery.show();
      window.scrollTo(0, 0);
      gallery.focus({ preventScroll: true });
      hidePreview();
    });
    section.append(heading);
    row.append(section);
  });
})();
