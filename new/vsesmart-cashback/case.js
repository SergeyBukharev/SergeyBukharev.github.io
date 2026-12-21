(() => {
  'use strict';

  const gallery = document.querySelector('.examples');
  const slides = [...gallery.querySelectorAll('article')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;

  function move(direction) {
    const old = slides[index];
    const focused = old.contains(document.activeElement);
    old.hidden = true;
    const details = old.querySelector('details');
    if (details) details.open = false;
    index = (index + direction + slides.length) % slides.length;
    const slide = slides[index];
    slide.hidden = false;
    if (focused) slide.querySelector('#discount-link, summary').focus({ preventScroll: true });
    if (!reducedMotion.matches && slide.animate) {
      slide.animate([
        { opacity: .3, transform: 'translateX(' + direction * 14 + 'px)' },
        { opacity: 1, transform: 'translateX(0)' }
      ], { duration: 200, easing: 'ease-out' });
    }
  }

  gallery.querySelector('.previous').addEventListener('click', () => move(-1));
  gallery.querySelector('.forward').addEventListener('click', () => move(1));
  gallery.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  gallery.querySelectorAll('details').forEach(details => {
    details.addEventListener('toggle', () => {
      if (details.open) details.scrollIntoView({
        block: 'nearest', behavior: reducedMotion.matches ? 'instant' : 'smooth'
      });
    });
  });

  let start;
  let swiped = false;
  gallery.addEventListener('pointerdown', event => {
    swiped = false;
    start = event.isPrimary && event.pointerType === 'touch' ? event : null;
  });
  gallery.addEventListener('pointercancel', () => { start = null; });
  gallery.addEventListener('pointerup', event => {
    if (!start || event.pointerId !== start.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
    swiped = true;
    move(dx < 0 ? 1 : -1);
  });
  gallery.addEventListener('click', event => {
    if (swiped && event.detail) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);

  // Keep the full example link usable without dialog support or JavaScript.
  const link = document.getElementById('discount-link');
  const dialog = document.getElementById('discount-dialog');
  const grip = document.getElementById('discount-grip');
  if (!dialog.showModal) return;

  let drag;
  let animation;
  let linkTop;
  function slide(from, to, duration, done) {
    animation?.cancel();
    dialog.style.transform = '';
    if (reducedMotion.matches || !dialog.animate) {
      done?.();
      return;
    }
    animation = dialog.animate([
      { transform: from }, { transform: to }
    ], { duration, easing: done ? 'ease-in' : 'cubic-bezier(.19,.86,.24,1.04)' });
    animation.onfinish = done || null;
  }

  function dismiss() {
    if (!dialog.open || dialog.classList.contains('closing')) return;
    drag = null;
    dialog.classList.add('closing');
    slide(getComputedStyle(dialog).transform, 'translateY(100%)', 220, () => {
      dialog.close();
      dialog.querySelector('iframe').remove();
      dialog.classList.remove('closing', 'loading');
      link.focus({ preventScroll: true });
      // Focusing a control inside the frame can also scroll its parent in WebKit.
      const offset = link.getBoundingClientRect().top - linkTop;
      if (Math.abs(offset) > 1) window.scrollBy({ top: offset, behavior: 'instant' });
    });
  }

  function escape(event) {
    if (event.defaultPrevented) return;
    const doc = dialog.querySelector('iframe')?.contentDocument;
    if (doc?.querySelector('#viewer[open]')) return;
    event.preventDefault();
    const nested = doc?.querySelector('#discountSheet.is-open #sheetClose');
    if (nested) nested.click();
    else dismiss();
  }

  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    linkTop = link.getBoundingClientRect().top;
    const frame = document.createElement('iframe');
    dialog.classList.add('loading');
    frame.title = dialog.getAttribute('aria-label');
    frame.src = link.href;
    frame.addEventListener('load', () => {
      if (!dialog.contains(frame)) return;
      dialog.classList.remove('loading');
      frame.contentDocument?.addEventListener('keydown', event => {
        if (event.key === 'Escape') escape(event);
      });
    });
    dialog.append(frame);
    dialog.showModal();
    slide('translateY(100%)', 'translateY(0)', 390);
  });
  document.getElementById('discount-close').addEventListener('click', dismiss);
  dialog.addEventListener('cancel', escape);
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientY < rect.top || event.clientX < rect.left || event.clientX > rect.right) dismiss();
  });
  grip.addEventListener('pointerdown', event => {
    if (event.target !== grip || event.button || !event.isPrimary || dialog.classList.contains('closing')) return;
    animation?.cancel();
    drag = { start: event, scale: grip.getBoundingClientRect().width / grip.offsetWidth };
    grip.setPointerCapture(event.pointerId);
  });
  grip.addEventListener('pointermove', event => {
    if (drag?.start.pointerId !== event.pointerId) return;
    dialog.style.transform = 'translateY(' + Math.max(0, (event.clientY - drag.start.clientY) / drag.scale) + 'px)';
  });
  function release(event) {
    if (drag?.start.pointerId !== event.pointerId) return;
    const distance = (event.clientY - drag.start.clientY) / drag.scale;
    const speed = distance / Math.max(1, event.timeStamp - drag.start.timeStamp);
    drag = null;
    if (event.type === 'pointerup' && (distance > 68 || (distance > 22 && speed > .42))) dismiss();
    else slide(getComputedStyle(dialog).transform, 'translateY(0)', 250);
  }
  grip.addEventListener('pointerup', release);
  grip.addEventListener('pointercancel', release);
  grip.addEventListener('lostpointercapture', release);
})();
