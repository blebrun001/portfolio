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
  const details = gallery.querySelector('details');
  const previous = gallery.querySelector('.carousel-previous');
  const next = gallery.querySelector('.carousel-next');
  const caption = gallery.querySelector('figcaption');
  const mobileGallery = document.createElement('div');
  mobileGallery.className = 'mobile-category-gallery';
  gallery.append(mobileGallery);
  let categoryImages = [];
  let index = 0;
  let opener = null;
  let wheelDistance = 0;
  let wheelHandled = false;
  let wheelTimer;
  let restoringFocus = false;
  let closedByPointer = false;

  function makeFigure(item) {
    const figure = document.createElement('figure');
    const picture = document.createElement('img');
    const description = document.createElement('figcaption');
    const translated = window.portfolioCaptions?.[i18n.lang]?.[images.indexOf(item)];
    picture.width = item.width;
    picture.height = item.height;
    picture.src = item.src;
    picture.alt = translated || item.alt;
    picture.loading = 'lazy';
    description.textContent = translated || (images.indexOf(item) >= 41 && i18n.lang === 'en' ? `Visual identity for scientific software and projects — view ${images.indexOf(item) - 40}.` : item.caption || item.alt);
    figure.append(picture, description);
    return figure;
  }

  function renderMobileGallery() {
    mobileGallery.replaceChildren(...categoryImages.map(makeFigure));
  }

  function showImage() {
    const item = categoryImages[index];
    const translated = window.portfolioCaptions?.[i18n.lang]?.[images.indexOf(item)];
    image.alt = translated || item.alt;
    image.src = item.src;
    caption.textContent = translated || (images.indexOf(item) >= 41 && i18n.lang === 'en' ? `Visual identity for scientific software and projects — view ${images.indexOf(item) - 40}.` : item.caption || item.alt);
    gallery.querySelector('.gallery-position').textContent = `${index + 1} / ${categoryImages.length}`;
    previous.hidden = next.hidden = categoryImages.length < 2;
  }

  function moveImage(direction) {
    index = (index + direction + categoryImages.length) % categoryImages.length;
    showImage();
  }

  previous.addEventListener('click', () => moveImage(-1));
  next.addEventListener('click', () => moveImage(1));
  gallery.querySelector('.gallery-close').addEventListener('click', () => {
    closedByPointer = true;
    gallery.close();
  });
  const slide = gallery.querySelector('figure');
  let touchStart = null;
  slide.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  slide.addEventListener('touchcancel', () => { touchStart = null; });
  slide.addEventListener('touchend', event => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.clientX;
    const dy = event.changedTouches[0].clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (event.cancelable) event.preventDefault();
      moveImage(dx < 0 ? 1 : -1);
    }
  }, { passive: false });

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
    if (matchMedia('(max-width: 700px), (pointer: coarse) and (max-width: 1024px)').matches) return;
    if (gallery.open && event.target !== opener && !opener.contains(event.target) && !event.target.closest('.category-carousel, .gallery-heading, .mobile-category-gallery')) {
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
    document.addEventListener('languagechange', () => { label.textContent = i18n.t('labels')[categoryIndex]; if (opener === toggle) { updateDetails(); gallery.setAttribute('aria-label', `${label.textContent} — ${i18n.t('gallery')}`); showImage(); renderMobileGallery(); } if (!preview.hidden && preview.dataset.slug === slug) showPreview(slug); });
    function updateDetails() {
      details.querySelector('summary').textContent = label.textContent;
      details.querySelector('p').textContent = i18n.t('descriptions')[categoryIndex];
    }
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
      if (!restoringFocus && toggle.matches(':focus-visible')) requestPreview(toggle, slug);
    });
    toggle.addEventListener('blur', () => {
      toggle.classList.remove('focus-restored-by-pointer');
      schedulePreviewHide();
    });
    const items = images.filter(item => item.href.endsWith(`/${slug}.html`));
    toggle.addEventListener('click', () => {
      if (!items.length) return;
      opener = toggle;
      details.open = false;
      updateDetails();
      categoryImages = items;
      index = 0;
      gallery.setAttribute('aria-label', `${label.textContent} — ${i18n.t('gallery')}`);
      showImage();
      renderMobileGallery();
      list.hidden = true;
      gallery.show();
      gallery.scrollTop = 0;
      window.scrollTo(0, 0);
      gallery.focus({ preventScroll: true });
      hidePreview();
    });
    section.append(heading);
    row.append(section);
  });
  const mobile = matchMedia('(max-width: 700px), (pointer: coarse) and (max-width: 1024px)');
  const feed = document.createElement('div');
  feed.className = 'mobile-feed';
  const navigation = document.createElement('nav');
  navigation.className = 'feed-nav';
  const sections = [];
  function populateFeed() {
    navigation.setAttribute('aria-label', i18n.t('categories'));
    navigation.replaceChildren();
    feed.replaceChildren(navigation);
    sections.length = 0;
    categories.forEach(([, slug], i) => {
      const section = document.createElement('section');
      section.id = 'work-' + slug;
      const link = document.createElement('a');
      link.textContent = i18n.t('labels')[i];
      link.href = '#' + section.id;
      section.setAttribute('aria-label', link.textContent);
      const intro = document.createElement('p');
      intro.textContent = i18n.t('descriptions')[i];
      section.append(intro, ...images.filter(item => item.href.endsWith('/' + slug + '.html')).map(makeFigure));
      navigation.append(link);
      feed.append(section);
      sections.push(section);
    });
    syncCategory();
  }
  function syncCategory() {
    if (!feed.isConnected) return;
    const edge = navigation.getBoundingClientRect().bottom + 2;
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= edge) current = i;
    });
    const activeLink = navigation.children[current];
    if (activeLink.hasAttribute('aria-current')) return;
    Array.from(navigation.children).forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const linkBounds = activeLink.getBoundingClientRect();
    const navBounds = navigation.getBoundingClientRect();
    navigation.scrollLeft += Math.min(0, linkBounds.left - navBounds.left) + Math.max(0, linkBounds.right - navBounds.right);
  }
  function syncFeed() {
    if (mobile.matches) {
      if (gallery.open) gallery.close();
      list.after(feed);
      populateFeed();
      window.addEventListener('scroll', syncCategory, { passive: true });
      window.addEventListener('resize', syncCategory);
      document.addEventListener('languagechange', populateFeed);
    } else {
      feed.remove();
      window.removeEventListener('scroll', syncCategory);
      window.removeEventListener('resize', syncCategory);
      document.removeEventListener('languagechange', populateFeed);
    }
  }
  syncFeed();
  mobile.addEventListener('change', syncFeed);
})();
