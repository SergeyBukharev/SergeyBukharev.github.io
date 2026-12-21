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
    });
    theme.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      preference('theme', root.dataset.theme);
      applyTheme();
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

  function initCase() {
    const contents = byId('contents');
    const viewer = byId('viewer');
    const pan = viewer.querySelector('.pan');
    byId('book').addEventListener('click', () => contents.showModal());
    contents.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => contents.close());
    });
    for (const dialog of [contents, viewer]) {
      dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    }
    contents.addEventListener('click', event => {
      if (event.target !== contents) return;
      const { left, top, right, bottom } = contents.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right ||
          event.clientY < top || event.clientY > bottom) contents.close();
    });

    document.querySelectorAll('figure a').forEach(link => {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
        event.preventDefault();
        const preview = link.querySelector('img');
        const image = new Image();
        image.alt = preview.alt;
        image.src = preview.src;
        pan.replaceChildren(image);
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
    }
    pan.addEventListener('click', event => {
      if (event.target === pan) viewer.close();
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

  document.addEventListener('DOMContentLoaded', () => {
    initSettings();
    if (byId('work-tab')) initTabs();
    if (byId('book')) initCase();
  });
})();
