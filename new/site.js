(() => {
  'use strict';

  const root = document.documentElement;
  const byId = id => document.getElementById(id);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function preference(key, value) {
    try {
      if (value === undefined) return localStorage.getItem('portfolio.' + key);
      localStorage.setItem('portfolio.' + key, value);
    } catch {
      // Controls still work when browser storage is unavailable.
    }
  }

  // Resolve the saved appearance before the stylesheet paints.
  root.dataset.theme = preference('theme') === 'light' ? 'light' : 'dark';
  root.lang = preference('language') === 'en' ? 'en' : 'ru';

  // Some Android browsers reflow the body into a narrower column than the
  // visible viewport. Never shrink the page in response to a pinch gesture.
  function fitViewport() {
    const viewport = window.visualViewport;
    if (viewport?.scale > 1) return;
    const width = Math.round(Math.max(innerWidth, viewport?.width || 0));
    if (width <= 640 && width > root.clientWidth + 2) {
      root.style.setProperty('--viewport-width', width + 'px');
    } else {
      root.style.removeProperty('--viewport-width');
    }
  }
  fitViewport();
  addEventListener('resize', fitViewport, { passive: true });
  window.visualViewport?.addEventListener('resize', fitViewport, { passive: true });
  addEventListener('pageshow', fitViewport);

  function initSettings() {
    const language = byId('language');
    const theme = byId('theme');
    const settings = theme.parentElement;
    const up = byId('up');
    const translations = [];
    for (const [key, property] of [['en', 'textContent'], ['alt', 'alt'], ['label', 'ariaLabel']]) {
      document.querySelectorAll('[data-' + key + ']').forEach(element => {
        translations.push({ element, property, ru: element[property], en: element.dataset[key] });
      });
    }

    function applyTheme() {
      const light = root.dataset.theme === 'light';
      const labels = root.lang === 'en'
        ? ['Switch to light mode', 'Switch to dark mode']
        : ['Включить светлую тему', 'Включить тёмную тему'];
      theme.setAttribute('aria-label', labels[Number(light)]);
      document.querySelector('meta[name="theme-color"]').content = light ? '#f8f8f8' : '#1a1b1d';
    }

    function applyLanguage() {
      for (const item of translations) item.element[item.property] = item[root.lang];
      const en = root.lang === 'en';
      language.textContent = en ? 'RU' : 'EN';
      language.lang = en ? 'ru' : 'en';
      language.setAttribute('aria-label', en ? 'RU — Переключить на русский' : 'EN — Switch to English');
      applyTheme();
    }

    function revealSetting(control) {
      if (reducedMotion.matches || !control.animate) return;
      control.animate([{ opacity: .46 }, { opacity: 1 }], { duration: 185, easing: 'ease-out' });
    }

    language.addEventListener('click', () => {
      // Keep the current section in view as paragraph lengths change.
      const marker = [...document.querySelectorAll('main > *, #work article, .other li')]
        .filter(node => node.getClientRects().length && node.getBoundingClientRect().top <= 80)
        .at(-1);
      const top = marker?.getBoundingClientRect().top;
      root.lang = root.lang === 'en' ? 'ru' : 'en';
      preference('language', root.lang);
      applyLanguage();
      if (marker) window.scrollBy(0, marker.getBoundingClientRect().top - top);
      revealSetting(language);
    });
    theme.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      preference('theme', root.dataset.theme);
      applyTheme();
      revealSetting(theme);
    });

    function updateScroll() {
      const scrolled = window.scrollY > 80;
      if (scrolled === !up.disabled) return;
      up.disabled = !scrolled;
      settings.classList.toggle('scrolled', scrolled);
    }
    up.addEventListener('click', () => {
      byId('top').focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    });
    addEventListener('scroll', updateScroll, { passive: true });
    addEventListener('pageshow', event => {
      if (event.persisted) {
        const savedTheme = preference('theme');
        const savedLanguage = preference('language');
        if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
        if (savedLanguage === 'en' || savedLanguage === 'ru') root.lang = savedLanguage;
        applyLanguage();
      }
      updateScroll();
    });
    applyLanguage();
    updateScroll();
  }

  function initTabs() {
    const tablist = document.querySelector('[role="tablist"]');
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    function select(active) {
      for (const tab of tabs) {
        const selected = tab === active;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        byId(tab.getAttribute('aria-controls')).hidden = !selected;
      }
    }
    function sync() {
      select(location.hash === '#about' ? tabs[1] : tabs[0]);
    }
    function scrollToTabs() {
      tablist.scrollIntoView({
        block: 'start',
        behavior: reducedMotion.matches ? 'instant' : 'smooth'
      });
    }
    for (const tab of tabs) {
      tab.addEventListener('click', () => {
        select(tab);
        const hash = tab === tabs[1] ? '#about' : '';
        history.replaceState(null, '', location.pathname + location.search + hash);
        scrollToTabs();
      });
      tab.addEventListener('keydown', event => {
        const key = event.key;
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
        event.preventDefault();
        const next = key === 'Home' ? tabs[0] : key === 'End' ? tabs[1] : tabs.find(t => t !== tab);
        next.focus({ preventScroll: true });
        next.click();
      });
    }
    addEventListener('hashchange', () => {
      sync();
      // A same-page link may target a panel that was hidden during navigation.
      if (location.hash === '#about' || location.hash === '#work') {
        scrollToTabs();
      }
    });
    addEventListener('pageshow', event => {
      // WebKit can reset a fragment to the top after un-hiding the About panel.
      if (event.persisted || location.hash !== '#about') return;
      requestAnimationFrame(() => {
        if (scrollY === 0 && location.hash === '#about') {
          tablist.scrollIntoView({ block: 'start', behavior: 'instant' });
        }
      });
    });
    sync();
  }

  function dismiss(dialog, onClosed) {
    if (!dialog.open || dialog.classList.contains('closing')) return;
    const finish = () => {
      dialog.close();
      dialog.classList.remove('closing');
      onClosed?.();
    };
    if (reducedMotion.matches || !dialog.getAnimations) return finish();
    dialog.classList.add('closing');
    const animations = dialog.getAnimations();
    if (animations.length) Promise.allSettled(animations.map(a => a.finished)).then(finish);
    else finish();
  }

  function initNavigation() {
    const contents = byId('contents');
    const links = [...contents.querySelectorAll('a')];
    const bar = document.querySelector('.case-controls');
    byId('book').addEventListener('click', () => {
      const top = bar.getBoundingClientRect().bottom + 24;
      const current = links.filter(a => byId(a.hash.slice(1))?.getBoundingClientRect().top <= top).at(-1);
      links.forEach(a => {
        if (a === current) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
      contents.showModal();
      contents.scrollTop = 0;
      if (current && current.offsetTop + current.offsetHeight > contents.clientHeight) {
        contents.scrollTop = current.offsetTop - contents.clientHeight / 2;
      }
    });
    for (const link of links) {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
        const section = byId(link.hash.slice(1));
        if (!section) return;
        event.preventDefault();
        dismiss(contents, () => {
          if (location.hash !== link.hash) history.pushState(null, '', link.hash);
          section.focus({ preventScroll: true });
          section.scrollIntoView({ block: 'start', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
        });
      });
    }
    for (const dialog of document.querySelectorAll('#contents, #viewer')) {
      dialog.querySelector('.close').addEventListener('click', () => dismiss(dialog));
      dialog.addEventListener('cancel', event => {
        event.preventDefault();
        dismiss(dialog);
      });
    }
    contents.addEventListener('click', event => {
      if (event.target !== contents) return;
      const { left, top, right, bottom } = contents.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right ||
          event.clientY < top || event.clientY > bottom) dismiss(contents);
    });
  }

  function initViewer() {
    const viewer = byId('viewer');
    const pan = viewer.querySelector('.pan');

    document.querySelectorAll('figure a').forEach(link => {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
        event.preventDefault();
        const preview = link.querySelector('img');
        const image = new Image();
        image.alt = preview.alt;
        image.src = preview.src;
        pan.replaceChildren(image);
        trackImage(image, pan);
        viewer.showModal();
        if (link.href !== preview.src) {
          const full = new Image();
          full.onload = () => { image.src = full.src; };
          full.src = link.href;
        }
      });
    });

    function zoom(event) {
      const image = pan.firstElementChild;
      if (!image) return;
      const bounds = pan.getBoundingClientRect();
      const x = event?.clientX ?? bounds.left + bounds.width / 2;
      const y = event?.clientY ?? bounds.top + bounds.height / 2;
      // Pointer coordinates include CSS zoom, scroll offsets use layout pixels.
      const scale = bounds.width / pan.offsetWidth;
      const rect = image.getBoundingClientRect();
      image.getAnimations?.().forEach(animation => animation.cancel());
      const width = image.offsetWidth;
      const xRatio = (x - rect.left) / rect.width;
      const yRatio = (y - rect.top) / rect.height;
      const zoomed = pan.classList.toggle('zoomed');
      if (zoomed) {
        image.style.width = Math.max(width * 2, image.naturalWidth) + 'px';
        pan.scrollLeft = xRatio * image.offsetWidth - (x - bounds.left) / scale;
        pan.scrollTop = yRatio * image.offsetHeight - (y - bounds.top) / scale;
      } else {
        image.style.width = '';
      }
      if (!reducedMotion.matches && image.animate && rect.width) {
        const next = image.getBoundingClientRect();
        const dx = (rect.x - next.x) / scale;
        const dy = (rect.y - next.y) / scale;
        image.animate([
          { transformOrigin: '0 0', transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + rect.width / next.width + ')' },
          { transformOrigin: '0 0', transform: 'none' }
        ], { duration: 230, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
    }
    pan.addEventListener('click', event => {
      if (event.target === pan) dismiss(viewer);
      else zoom(event);
    });
    pan.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        zoom();
      }
    });
    viewer.addEventListener('close', () => {
      pan.classList.remove('zoomed');
      pan.replaceChildren();
    });
  }

  const visibility = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle('in-view', entry.isIntersecting);
  }) : null;

  function trackImage(image, holder) {
    if (image.complete && image.naturalWidth) return;
    holder.classList.add('loading');
    visibility?.observe(holder);
    async function settled() {
      if (image.naturalWidth) {
        try { await image.decode(); } catch { /* Let the browser render the decoded fallback. */ }
      }
      if (!holder.contains(image)) return;
      visibility?.unobserve(holder);
      holder.classList.remove('loading', 'in-view');
      if (!image.naturalWidth || reducedMotion.matches || !image.animate) return;
      image.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
    }
    if (image.complete) settled();
    else {
      image.addEventListener('load', settled, { once: true });
      image.addEventListener('error', settled, { once: true });
    }
  }

  function initMedia() {
    for (const image of document.querySelectorAll('.visual > img, .cover > img, #avatar img, .zoom-device img')) {
      trackImage(image, image.parentElement);
    }
  }

  function initPrefetch() {
    if (location.protocol !== 'https:' && !['127.0.0.1', 'localhost'].includes(location.hostname)) return;
    let sw;
    try { sw = navigator.serviceWorker; } catch { /* Use native prefetch hints. */ }
    if (sw && self === top) {
      sw.register('/new/sw.js', { scope: '/new/', updateViaCache: 'none' }).catch(() => {});
    }
    const links = [...document.querySelectorAll('a.featured, .other a, a.next, #discount-link')];
    if (!links.length) return;
    const prepared = new Set();
    function prepare(link) {
      const { connection } = navigator;
      if (!navigator.onLine || connection?.saveData || /2g/.test(connection?.effectiveType) ||
          document.hidden || prepared.has(link.href) || link.origin !== location.origin) return;
      prepared.add(link.href);
      if (sw?.controller) {
        sw.controller.postMessage({ type: 'prefetch', url: link.href });
      } else {
        const hint = document.createElement('link');
        hint.rel = 'prefetch';
        hint.as = 'document';
        hint.href = link.href;
        document.head.append(hint);
      }
    }
    for (const link of links) {
      let hover;
      link.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') hover = setTimeout(() => prepare(link), 120);
      });
      link.addEventListener('pointerleave', () => clearTimeout(hover));
      link.addEventListener('focus', () => prepare(link));
      link.addEventListener('pointerdown', event => {
        if (event.pointerType === 'touch') hover = setTimeout(() => prepare(link), 90);
      }, { passive: true });
      link.addEventListener('pointercancel', () => clearTimeout(hover));
    }
    // Warm at most one visible destination without an explicit user gesture.
    if (!visibility) return;
    addEventListener('load', () => {
      const observer = new IntersectionObserver(entries => {
        const first = entries.find(entry => entry.isIntersecting);
        if (!first) return;
        observer.disconnect();
        const idle = () => {
          const rect = first.target.getBoundingClientRect();
          if (!prepared.size && rect.bottom > 0 && rect.top < innerHeight) prepare(first.target);
        };
        if (window.requestIdleCallback) requestIdleCallback(idle);
        else setTimeout(idle, 200);
      });
      for (const link of links) if (link.matches('.featured, .next, #discount-link')) observer.observe(link);
    }, { once: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (byId('language')) initSettings();
    else if (root.lang === 'en') {
      for (const element of document.querySelectorAll('[data-en]')) element.textContent = element.dataset.en;
      for (const element of document.querySelectorAll('[data-label]')) element.setAttribute('aria-label', element.dataset.label);
    }
    if (byId('work-tab')) initTabs();
    if (byId('book')) initNavigation();
    if (byId('viewer')) initViewer();
    initMedia();
    initPrefetch();
  });
})();
