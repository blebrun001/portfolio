    (() => {
      const dialog = document.getElementById('about-dialog');
      const trigger = document.getElementById('open-about');
      trigger.addEventListener('click', () => dialog.showModal());
      dialog.querySelector('.contact-close').addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
      dialog.addEventListener('close', () => trigger.focus());
    })();
    (() => {
      const dialog = document.getElementById('language-dialog');
      const trigger = document.getElementById('open-language');
      trigger.addEventListener('click', () => dialog.showModal());
      dialog.querySelector('.contact-close').addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
      dialog.addEventListener('close', () => trigger.focus());
    })();
    (() => {
      const dialog = document.getElementById('contact-dialog');
      const trigger = document.getElementById('open-contact');
      const form = dialog.querySelector('form');
      const submit = form.querySelector('[type="submit"]');
      const status = form.querySelector('.contact-status');
      trigger.addEventListener('click', () => dialog.showModal());
      dialog.querySelector('.contact-close').addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
      dialog.addEventListener('close', () => trigger.focus());
      form.addEventListener('submit', async event => {
        event.preventDefault();
        submit.disabled = true;
        submit.textContent = window.portfolioI18n.t('sending');
        status.textContent = '';
        delete status.dataset.state;
        try {
          const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(30000) });
          if (!response.ok) throw new Error('Form submission failed');
          form.reset();
          status.dataset.state = 'success';
          status.textContent = window.portfolioI18n.t('success');
        } catch {
          status.dataset.state = 'error';
          status.textContent = window.portfolioI18n.t('error');
        } finally {
          submit.disabled = false;
          submit.textContent = window.portfolioI18n.t('send');
        }
      });
    })();
    (() => {
      const image = document.getElementById('bust');
      const artwork = document.querySelector('.artwork');
      const number = document.getElementById('number');
      const mobileSource = artwork.querySelector('source');
      const frameDirectory = matchMedia(mobileSource.media).matches ? 'images/mobile' : 'images';
      image.src = frameDirectory + '/buste_01.webp';
      mobileSource.remove();
      const sources = Array.from({ length: 40 }, (_, i) =>
        `${frameDirectory}/buste_${String(i + 1).padStart(2, '0')}.webp`
      );
      const frameDuration = 130;
      let current = 0;
      let lastFrameTime;
      let position = 0;
      let mouseSpeed = 0;
      let previousMouse = null;
      let previousTouch = null;
      let touchStart = null;
      let suppressClick = false;

      artwork.addEventListener('click', event => {
        if (suppressClick && event.detail > 0) { suppressClick = false; return; }
        suppressClick = false;
        artwork.classList.add('is-reduced');
        mouseSpeed = 0;
        previousMouse = null;
        artwork.setAttribute('aria-label', window.portfolioI18n.t('reduced'));
      });

      document.addEventListener('click', event => {
        if (artwork.classList.contains('is-reduced') || document.querySelector('dialog[open]')) return;
        if (event.target.closest('button, a, input, textarea, select, dialog')) return;
        artwork.click();
      });

      window.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse') return;
        if ((artwork.classList.contains('is-reduced') && !document.body.classList.contains('categories-open'))) { previousMouse = null; return; }
        const now = performance.now();
        if (previousMouse) {
          const elapsed = now - previousMouse.time;
          if (elapsed > 0) {
            const distance = Math.hypot(event.clientX - previousMouse.x, event.clientY - previousMouse.y);
            mouseSpeed = Math.min(distance / elapsed, 2);
          }
        }
        previousMouse = { x: event.clientX, y: event.clientY, time: now };
      });
      document.addEventListener('pointerleave', () => { previousMouse = null; });

      artwork.addEventListener('pointerdown', event => {
        if (event.pointerType !== 'touch' || previousTouch) return;
        previousTouch = { id: event.pointerId, x: event.clientX, y: event.clientY, time: performance.now() };
        touchStart = { x: event.clientX, y: event.clientY };
        suppressClick = false;
        artwork.setPointerCapture(event.pointerId);
      });
      artwork.addEventListener('pointermove', event => {
        if (!previousTouch || event.pointerId !== previousTouch.id) return;
        const now = performance.now();
        if (touchStart && Math.hypot(event.clientX - touchStart.x, event.clientY - touchStart.y) > 10) suppressClick = true;
        const elapsed = now - previousTouch.time;
        if (elapsed > 0 && !(artwork.classList.contains('is-reduced') && !document.body.classList.contains('categories-open'))) {
          const distance = Math.hypot(event.clientX - previousTouch.x, event.clientY - previousTouch.y);
          mouseSpeed = Math.min(distance / elapsed, 2);
        }
        previousTouch = { id: event.pointerId, x: event.clientX, y: event.clientY, time: now };
      });
      function endTouch(event) {
        if (previousTouch && event.pointerId === previousTouch.id) previousTouch = null;
      }
      artwork.addEventListener('pointerup', endTouch);
      artwork.addEventListener('pointercancel', endTouch);
      artwork.addEventListener('lostpointercapture', endTouch);

      // Load a small window ahead, keeping the last available frame on failure.
      const frames = sources.map(() => 'pending');
      // The first frame is checked like every other frame; a broken poster is never assumed valid.
      let loadIndex = 0;
      function loadNext() {
        if (loadIndex >= sources.length) return;
        const index = loadIndex++;
        const preload = new Image();
        preload.onload = () => { frames[index] = 'ready'; loadNext(); };
        preload.onerror = () => { frames[index] = 'failed'; loadNext(); };
        preload.src = sources[index];
      }
      for (let i = 0; i < 4; i++) loadNext();
      function rotate(time) {
        if (lastFrameTime === undefined) lastFrameTime = time;
        const elapsed = Math.min(time - lastFrameTime, 50);
        lastFrameTime = time;
        // La vitesse revient progressivement à sa valeur initiale sans mouvement.
        mouseSpeed = (artwork.classList.contains('is-reduced') && !document.body.classList.contains('categories-open')) ? 0 : mouseSpeed * Math.exp(-elapsed / 250);
        position += elapsed / frameDuration * (1 + mouseSpeed * 6);
        const index = Math.floor(position) % sources.length;
        if (index !== current && frames[index] === 'ready') {
          current = index;
          image.src = sources[index];
          image.alt = window.portfolioI18n.t('bust')(index + 1);
          number.textContent = String(index + 1).padStart(2, '0');
        }
        animation = requestAnimationFrame(rotate);
      }
      const motion = matchMedia('(prefers-reduced-motion: reduce)');
      let animation;
      let inViewport = !('IntersectionObserver' in window);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => { inViewport = entries[0].isIntersecting; updateMotion(); }).observe(artwork);
      }
      function updateMotion() {
        cancelAnimationFrame(animation);
        lastFrameTime = undefined;
        if (!motion.matches && !document.hidden && !document.querySelector('dialog[open]') && inViewport && artwork.getClientRects().length > 0 && getComputedStyle(artwork).visibility !== 'hidden') animation = requestAnimationFrame(rotate);
      }
      updateMotion();
      motion.addEventListener('change', updateMotion);
      document.addEventListener('visibilitychange', updateMotion);
      new MutationObserver(updateMotion).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class', 'hidden', 'style', 'open'] });
      window.addEventListener('resize', updateMotion);
    })();
