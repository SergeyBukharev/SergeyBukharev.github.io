(() => {
  'use strict';

  const root = document.documentElement;
  const byId = id => document.getElementById(id);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // Restore the tab position on return without drawing a ring until Tab is used.
  const hideFocusRing = () => root.classList.add('hide-focus-ring');
  hideFocusRing();
  addEventListener('pagehide', hideFocusRing);
  document.addEventListener('keydown', event => {
    if (event.key === 'Tab') root.classList.remove('hide-focus-ring');
  }, true);

  // WebKit can forward desktop modifier flags with synthesized touch clicks.
  let touchLink;
  document.addEventListener('pointerdown', event => {
    hideFocusRing();
    touchLink = event.pointerType === 'touch' ? event.target.closest('a') : null;
  }, { passive: true, capture: true });

  function modifiedClick(event) {
    if (event.pointerType === 'touch' || (event.detail && touchLink && touchLink.contains(event.target))) return false;
    return event.ctrlKey || event.metaKey || event.altKey || event.shiftKey;
  }

  // The CV and the mechanisms use the same Back behavior with their own themes.
  if (document.currentScript?.hasAttribute('data-navigation-only')) {
    initReturnNavigation();
    initWorker();
    return;
  }

  function preference(key, value) {
    try {
      if (value === undefined) return localStorage.getItem('portfolio.' + key);
      localStorage.setItem('portfolio.' + key, value);
    } catch {
      // Controls still work when browser storage is unavailable.
    }
  }

  // Resolve the saved appearance before the stylesheet paints.
  const scheme = document.querySelector('meta[name="color-scheme"]');
  const toolbar = document.querySelector('meta[name="theme-color"]');
  function setTheme(theme) {
    const light = theme === 'light';
    root.dataset.theme = light ? 'light' : 'dark';
    // Tell mobile browsers which palette to use before they apply auto-darkening.
    scheme.content = light ? 'only light' : 'dark';
    toolbar.content = light ? '#f8f8f8' : '#1a1b1d';
  }
  setTheme(preference('theme'));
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

    // Touch browsers can redirect a tap in a gap to a nearby button or link.
    settings.addEventListener('touchend', event => {
      if (!event.cancelable) return;
      const { clientX, clientY } = event.changedTouches[0];
      if (event.target === settings || document.elementFromPoint(clientX, clientY) === settings) {
        event.preventDefault();
      }
    }, { passive: false });

    const translations = [];
    for (const [key, property] of [['en', 'textContent'], ['alt', 'alt'], ['label', 'ariaLabel']]) {
      document.querySelectorAll('[data-' + key + ']').forEach(element => {
        translations.push({ element, property, ru: element[property], en: element.dataset[key] });
      });
    }

    function updateThemeLabel() {
      const light = root.dataset.theme === 'light';
      const labels = root.lang === 'en'
        ? ['Switch to light mode', 'Switch to dark mode']
        : ['Включить светлую тему', 'Включить тёмную тему'];
      theme.setAttribute('aria-label', labels[Number(light)]);
    }

    function applyLanguage() {
      for (const item of translations) item.element[item.property] = item[root.lang];
      const en = root.lang === 'en';
      language.textContent = en ? 'RU' : 'EN';
      language.lang = en ? 'ru' : 'en';
      language.setAttribute('aria-label', en ? 'RU — Переключить на русский' : 'EN — Switch to English');
      updateThemeLabel();
    }

    function revealSetting(control) {
      if (reducedMotion.matches || !control.animate) return;
      control.animate([{ opacity: .46 }, { opacity: 1 }], { duration: 185, easing: 'ease-out' });
    }

    language.addEventListener('click', () => {
      // Keep the current section in view as paragraph lengths change.
      const marker = [...document.querySelectorAll('main > *, #work article, .other li, #about > *')]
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
      setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
      preference('theme', root.dataset.theme);
      updateThemeLabel();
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
        if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);
        if (savedLanguage === 'en' || savedLanguage === 'ru') root.lang = savedLanguage;
        applyLanguage();
      }
      updateScroll();
    });
    applyLanguage();
    updateScroll();
  }

  function initContacts() {
    const email = document.querySelector('.contacts a[href^="mailto:"]');
    const address = email.getAttribute('href').slice(7);
    const toast = byId('copy-toast');
    const status = toast.querySelector('[role="status"]');
    const close = toast.querySelector('button');
    let timer;
    let copied;
    let request = 0;
    let animation;

    async function copy() {
      try {
        await navigator.clipboard.writeText(address);
        return true;
      } catch {
        // Older WebViews may allow a selection copy without the Clipboard API.
        const field = document.createElement('textarea');
        field.readOnly = true;
        field.value = address;
        field.style.cssText = 'position:fixed;inset:0 auto auto 0;opacity:0;font-size:16px';
        document.body.append(field);
        field.select();
        field.setSelectionRange(0, address.length);
        try { return document.execCommand('copy'); }
        catch { return false; }
        finally {
          field.remove();
          email.focus({ preventScroll: true });
        }
      }
    }

    function hide() {
      ++request;
      clearTimeout(timer);
      if (toast.hidden) return;
      if (toast.contains(document.activeElement)) email.focus({ preventScroll: true });
      animation?.cancel();
      const finish = () => {
        toast.hidden = true;
        status.textContent = '';
      };
      if (reducedMotion.matches || !toast.animate) return finish();
      animation = toast.animate([
        { opacity: 1, transform: 'translateX(-50%)' },
        { opacity: 0, transform: 'translate(-50%, var(--toast-offset)) scale(.97)' }
      ], { duration: 155, easing: 'ease-in', fill: 'forwards' });
      animation.onfinish = finish;
    }

    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(hide, copied ? 4000 : 8000);
    }

    function updateText() {
      // When copying is blocked, the address remains available to select.
      const en = root.lang === 'en';
      status.textContent = copied ? (en ? 'Email copied' : 'Почта скопирована') : address;
      toast.querySelector('svg').style.display = copied ? '' : 'none';
    }

    email.addEventListener('click', async event => {
      if (modifiedClick(event)) return;
      event.preventDefault();
      const id = ++request;
      // Android browsers may show a system clipboard overlay. Wait for the
      // outcome before painting anything, so there is no second toast or flash.
      const nativeFeedback = navigator.userAgentData?.platform === 'Android' ||
        /Android/i.test(navigator.userAgent);
      clearTimeout(timer);
      const success = await copy();
      if (id !== request) return;
      if (success && nativeFeedback) {
        animation?.cancel();
        toast.hidden = true;
        status.textContent = '';
        return;
      }
      copied = success;
      const entering = toast.hidden;
      animation?.cancel();
      toast.hidden = false;
      updateText();
      if (!reducedMotion.matches && toast.animate) {
        animation = toast.animate([
          { opacity: entering ? 0 : .8, transform: 'translate(-50%, var(--toast-offset)) scale(.96)' },
          { opacity: 1, transform: 'translateX(-50%)' }
        ], { duration: 320, easing: 'cubic-bezier(.16,1,.3,1)' });
      }
      schedule();
    });
    addEventListener('pagehide', () => {
      ++request;
      clearTimeout(timer);
      animation?.cancel();
      toast.hidden = true;
    });
    close.addEventListener('click', hide);
    toast.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') clearTimeout(timer); });
    toast.addEventListener('pointerleave', schedule);
    toast.addEventListener('focusin', () => clearTimeout(timer));
    toast.addEventListener('focusout', schedule);
    byId('language').addEventListener('click', () => { if (!toast.hidden) updateText(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !toast.hidden) hide(); });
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

  function initProjectGrid() {
    const grid = byId('project-grid');
    const button = byId('more-projects');
    if (!grid || !button) return;
    const extra = [...grid.children].slice(16);
    if (!extra.length) return;
    const [more, less] = button.querySelectorAll('span');
    const target = () => extra.find(item => '#' + item.id === location.hash);
    function show(expanded) {
      for (const item of extra) item.hidden = !expanded;
      button.setAttribute('aria-expanded', String(expanded));
      more.hidden = expanded;
      less.hidden = !expanded;
    }
    show(Boolean(history.state?.moreProjects || target()));
    button.hidden = false;
    button.addEventListener('click', event => {
      const expanded = extra[0].hidden;
      const wasTarget = target();
      show(expanded);
      const url = !expanded && wasTarget ? location.pathname + location.search : location.href;
      history.replaceState({ ...history.state, moreProjects: expanded }, '', url);
      if (expanded && !event.detail) extra[0].querySelector('a').focus({ preventScroll: true });
      if (expanded && !reducedMotion.matches && extra[0].animate) {
        extra.forEach((item, i) => item.animate([
          { opacity: 0, transform: 'translateY(6px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 220, delay: Math.min(i, 6) * 24, easing: 'ease-out', fill: 'backwards' }));
      }
      if (expanded) button.scrollIntoView({ block: 'nearest', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    });
    addEventListener('hashchange', () => {
      const item = target();
      if (item?.hidden) {
        show(true);
        item.scrollIntoView({ block: 'center' });
      }
    });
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

  function initReturnNavigation() {
    if (self !== top) return;
    const home = !!byId('work-tab');
    // Restore home without waiting for a cross-document animation. The games
    // also don't opt in to the portfolio's document transition.
    addEventListener('pageswap', event => {
      const target = event.activation?.entry?.url;
      const transition = event.viewTransition;
      if (!transition || !target) return;
      const path = new URL(target).pathname;
      if (path !== '/' && path !== '/new/' && !/^\/(?:kubo|parallax|rknsim2?)\//.test(path)) return;
      // An intentional skip rejects ready before a snapshot is taken.
      transition.ready.catch(() => {});
      transition.skipTransition();
    });
    const key = 'portfolio.navigation';
    const back = document.querySelector('.case-controls .back, a.portfolio-back');
    let arrival;
    try {
      arrival = JSON.parse(sessionStorage.getItem(key));
      sessionStorage.removeItem(key);
    } catch { /* The regular links still work with storage blocked. */ }
    if (arrival?.to === location.href && back && !arrival.anchor && history.length > 1 &&
        arrival.from && arrival.from === document.referrer) {
      history.replaceState({ ...history.state, backSteps: 1 }, '');
    }

    document.addEventListener('click', event => {
      if (event.defaultPrevented || event.button || modifiedClick(event)) return;
      const link = event.target.closest('a.featured, .other a, .personal a, a.next, .case-controls .back, a.portfolio-back, .contacts a[href="/cv/"]');
      if (!link || link.target || link.origin !== location.origin) return;
      if (link === back && history.state?.backSteps) {
        event.preventDefault();
        history.go(-history.state.backSteps);
        return;
      }
      // On a shared link the native home fragment is already the correct target.
      if (link === back && (link.pathname === '/' || link.pathname === '/new/')) return;
      try {
        sessionStorage.setItem(key, JSON.stringify({
          from: location.href.split('#')[0], to: link.href, anchor: link.hash
        }));
      } catch { return; }
      if (link === back) return;
      // Store this entry's offset, even when the visitor follows several cases.
      const resume = { href: link.href, y: scrollY, top: link.getBoundingClientRect().top };
      history.replaceState({ ...history.state, resume }, '');
      history.scrollRestoration = 'manual';
      // Navigate only after saving the current entry, including on a touch tap.
      event.preventDefault();
      location.assign(link.href);
    });

    // A history traversal can restore a live document or create a new one.
    // Position the card before first paint; pageshow handles the live document.
    const findLink = resume => [...document.links].find(item =>
      item.href === resume.href && item.getClientRects().length);
    function restoreHome() {
      const resume = history.state?.resume;
      if (!home || !resume) return;
      history.replaceState({ ...history.state, resume: null }, '');
      history.scrollRestoration = 'auto';
      const link = findLink(resume);
      const align = () => {
        const y = link ? scrollY + link.getBoundingClientRect().top - resume.top : resume.y;
        if (Math.abs(y - scrollY) > 1) window.scrollTo({ top: y, behavior: 'instant' });
      };
      align();
      link?.focus({ preventScroll: true });
      const initial = scrollY;
      document.fonts?.ready.then(() => {
        if (scrollY === initial) align();
      });
    }
    restoreHome();
    addEventListener('pageshow', async () => {
      restoreHome();
      const resume = history.state?.resume;
      const anchor = arrival?.to === location.href && arrival.anchor;
      arrival = null;
      if (!resume && !anchor) return;
      if (resume) history.replaceState({ ...history.state, resume: null }, '');
      await document.fonts?.ready;
      const link = resume && findLink(resume);
      const section = anchor && byId(anchor.slice(1));
      const bar = document.querySelector('.case-controls');
      const target = link ? scrollY + link.getBoundingClientRect().top - resume.top
        : section ? scrollY + section.getBoundingClientRect().top - (bar?.offsetHeight || 0) - 16
        : resume?.y || 0;
      const y = Math.max(0, Math.min(target, root.scrollHeight - innerHeight));
      link?.focus({ preventScroll: true });
      // Keep the return short even on a long article.
      const start = reducedMotion.matches ? y : Math.max(0, y - Math.min(256, innerHeight / 3));
      window.scrollTo({ top: start, behavior: 'instant' });
      requestAnimationFrame(() => {
        if (Math.abs(scrollY - start) < 2) {
          window.scrollTo({ top: y, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
        }
        history.scrollRestoration = 'auto';
      });
    });
  }

  function initNavigation() {
    const contents = byId('contents');
    const links = [...contents.querySelectorAll('a')];
    const bar = document.querySelector('.case-controls');
    const book = byId('book');
    // Ignore elastic overscroll and tiny changes in the browser's toolbar height.
    let previousY = Math.max(0, scrollY);
    let navigating = false;
    let navigationTimer;
    function endJump() {
      navigating = false;
      clearTimeout(navigationTimer);
    }
    function revealBar() {
      previousY = Math.max(0, scrollY);
      bar.classList.remove('away');
    }
    function followDirection() {
      const y = Math.max(0, Math.min(scrollY, root.scrollHeight - innerHeight));
      const delta = y - previousY;
      if (navigating || contents.open || y < 24) {
        revealBar();
        previousY = y;
        return;
      }
      if (Math.abs(delta) < 4) return;
      previousY = y;
      if (delta < 0) bar.classList.remove('away');
      else if (y > bar.offsetHeight) bar.classList.add('away');
    }
    addEventListener('scroll', followDirection, { passive: true });
    addEventListener('pageshow', revealBar);
    for (const type of ['wheel', 'touchstart', 'keydown', 'scrollend']) {
      addEventListener(type, endJump, { passive: true });
    }
    bar.addEventListener('focusin', revealBar);
    contents.addEventListener('close', () => {
      book.setAttribute('aria-expanded', 'false');
      revealBar();
    });
    function placeMenu() {
      const rect = book.getBoundingClientRect();
      const scale = rect.width / book.offsetWidth;
      contents.style.setProperty('--trigger-left', Math.round(rect.left / scale / 4) * 4 + 'px');
      contents.style.setProperty('--trigger-center', (rect.left + rect.width / 2) / scale + 'px');
    }
    addEventListener('resize', () => { if (contents.open) placeMenu(); });
    book.addEventListener('click', () => {
      placeMenu();
      const top = bar.getBoundingClientRect().bottom + 24;
      const current = links.filter(a => byId(a.hash.slice(1))?.getBoundingClientRect().top <= top).at(-1);
      links.forEach(a => {
        if (a === current) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
      book.setAttribute('aria-expanded', 'true');
      contents.showModal();
      contents.scrollTop = 0;
      if (current && current.offsetTop + current.offsetHeight > contents.clientHeight) {
        contents.scrollTop = current.offsetTop - contents.clientHeight / 2;
      }
    });
    for (const link of links) {
      link.addEventListener('click', event => {
        if (modifiedClick(event)) return;
        const section = byId(link.hash.slice(1));
        if (!section) return;
        event.preventDefault();
        dismiss(contents, () => {
          if (location.hash !== link.hash) {
            const steps = history.state?.backSteps;
            history.pushState(steps ? { backSteps: steps + 1 } : null, '', link.hash);
          }
          // A jump from the contents is not a request to hide the controls.
          navigating = true;
          clearTimeout(navigationTimer);
          navigationTimer = setTimeout(endJump, 1900);
          revealBar();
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
    if (!viewer.showModal) return;
    const slides = [];
    const links = new Map();
    let index = 0;
    let counter;
    let start;
    let swiped = false;

    // A picture reused in several sections should only appear once per tour.
    for (const link of document.querySelectorAll('figure a.visual, figure template.clip, a.zoom-device, .evidence a')) {
      if (link instanceof HTMLTemplateElement) {
        slides.push(link.content.querySelector('video'));
        continue;
      }
      if (!links.has(link.href)) {
        links.set(link.href, slides.length);
        slides.push(link);
      }
      link.addEventListener('click', event => {
        if (event.defaultPrevented || modifiedClick(event)) return;
        event.preventDefault();
        index = links.get(link.href);
        slides[index] = link;
        swiped = false;
        display(0);
        viewer.showModal();
      });
    }

    function clearSlide() {
      const video = pan.querySelector('video');
      if (video) {
        video.pause();
        video.replaceChildren();
        video.removeAttribute('src');
        video.load();
      }
      start = null;
      visibility?.unobserve(pan);
      pan.classList.remove('zoomed', 'loading', 'in-view');
      pan.replaceChildren();
      pan.scrollTop = pan.scrollLeft = 0;
    }

    function display(direction) {
      if (viewer.classList.contains('closing')) return;
      clearSlide();
      index = (index + direction + slides.length) % slides.length;
      if (counter) counter.textContent = (index + 1) + ' / ' + slides.length;
      const slide = slides[index];
      let media;
      if (slide instanceof HTMLVideoElement) {
        media = document.importNode(slide, true);
        if (root.lang === 'en') media.setAttribute('aria-label', media.dataset.label);
        media.muted = true;
        pan.append(media);
        if (!reducedMotion.matches) media.play().catch(() => {});
      } else {
        const preview = slide.querySelector('img');
        media = new Image();
        media.draggable = false;
        media.alt = preview.alt;
        media.src = preview.currentSrc || preview.src;
        pan.append(media);
        trackImage(media, pan);
        if (slide.href !== media.src) {
          const full = new Image();
          full.onload = () => {
            if (pan.contains(media)) media.src = full.src;
          };
          full.src = slide.href;
        }
      }
      if (direction && !reducedMotion.matches && media.animate) {
        const x = Math.sign(direction) * 28;
        media.animate([
          { opacity: .35, transform: 'translateX(' + x + 'px)' },
          { opacity: 1, transform: 'none' }
        ], { duration: 230, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
    }

    if (slides.length > 1) {
      const controls = document.createElement('div');
      controls.className = 'media-controls';
      counter = document.createElement('output');
      counter.setAttribute('aria-live', 'polite');
      function arrow(direction, name, ru, en, path) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = name;
        button.setAttribute('aria-label', ru);
        button.dataset.label = en;
        button.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
        button.addEventListener('click', () => display(direction));
        return button;
      }
      const prev = arrow(-1, 'prev-media', 'Предыдущий слайд', 'Previous slide', 'm14.5 5-7 7 7 7');
      const next = arrow(1, 'next-media', 'Следующий слайд', 'Next slide', 'm9.5 5 7 7-7 7');
      controls.append(prev, counter, next);
      viewer.append(controls);
      viewer.addEventListener('keydown', event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.target.matches('video')) return;
        const steps = { ArrowRight: 1, ArrowLeft: -1, Home: -index, End: slides.length - index - 1 };
        if (!Object.hasOwn(steps, event.key)) return;
        event.preventDefault();
        if (steps[event.key]) display(steps[event.key]);
      });

      // Leave native video controls, pinch zoom and panning a magnified image alone.
      pan.addEventListener('pointerdown', event => {
        start = null;
        swiped = false;
        if (!event.isPrimary || event.pointerType === 'mouse' || pan.classList.contains('zoomed')) return;
        if (event.target.matches('video') && event.clientY > event.target.getBoundingClientRect().bottom - 54) return;
        start = event;
      });
      pan.addEventListener('pointercancel', () => { start = null; });
      pan.addEventListener('pointerup', event => {
        if (!start || event.pointerId !== start.pointerId) return;
        const dx = event.clientX - start.clientX;
        const dy = event.clientY - start.clientY;
        start = null;
        if (Math.abs(dx) < 40 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
        swiped = true;
        display(dx < 0 ? 1 : -1);
      });
    }

    function zoom(event) {
      const image = pan.firstElementChild;
      if (!(image instanceof HTMLImageElement) || !image.naturalWidth) return;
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
      if (swiped && event.detail) {
        event.preventDefault();
        return;
      }
      if (event.target === pan) dismiss(viewer);
      else if (event.target.matches('img')) zoom(event);
    });
    pan.addEventListener('keydown', event => {
      if (event.target === pan && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        zoom();
      }
    });
    viewer.addEventListener('close', clearSlide);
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
    for (const image of document.querySelectorAll('.visual > img, .cover > img, .avatar img, .zoom-device img')) {
      trackImage(image, image.parentElement);
    }
  }

  function initWorker() {
    if (location.protocol !== 'https:' && !['127.0.0.1', 'localhost'].includes(location.hostname)) return;
    let sw;
    try { sw = navigator.serviceWorker; } catch { /* Use native prefetch hints. */ }
    if (sw && self === top) {
      // First paint and visible media take priority over offline installation.
      const register = () => sw.register('/sw.js', { scope: '/', updateViaCache: 'none' }).then(async registration => {
        // Retire the previous, narrower scope only once the new one is active.
        if (!registration.active) return;
        const previous = await sw.getRegistration('/new/');
        if (previous?.scope === location.origin + '/new/' &&
            previous.active?.scriptURL === location.origin + '/new/sw.js') await previous.unregister();
      }).catch(() => {});
      if (document.readyState === 'complete') register();
      else addEventListener('load', register, { once: true });
    }
    return sw;
  }

  function initPrefetch() {
    const sw = initWorker();
    const links = [...document.querySelectorAll('a.featured, .other a, a.next, #discount-link')];
    if (!links.length) return;
    const prepared = new Set();
    function prepare(link) {
      const { connection } = navigator;
      if (!navigator.onLine || connection?.saveData || /[23]g/.test(connection?.effectiveType) ||
          connection?.rtt >= 300 || connection?.downlink < 2 ||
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
      link.addEventListener('focus', () => {
        if (link.matches(':focus-visible')) prepare(link);
      });
      link.addEventListener('pointerdown', event => {
        if (event.pointerType === 'touch') hover = setTimeout(() => prepare(link), 90);
      }, { passive: true });
      link.addEventListener('pointercancel', () => clearTimeout(hover));
    }
    // Warm at most one visible destination without an explicit user gesture.
    if (!visibility || /[23]g/.test(navigator.connection?.effectiveType)) return;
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
    if (byId('viewer')) initViewer();
    if (byId('language')) initSettings();
    else if (root.lang === 'en') {
      for (const element of document.querySelectorAll('[data-en]')) element.textContent = element.dataset.en;
      for (const element of document.querySelectorAll('[data-label]')) element.setAttribute('aria-label', element.dataset.label);
    }
    if (byId('work-tab')) {
      initTabs();
      initProjectGrid();
      initContacts();
    }
    if (byId('book')) initNavigation();
    initReturnNavigation();
    initMedia();
    initPrefetch();
  });
})();
