(() => {
  'use strict';

  const gallery = document.querySelector('.examples');
  const slides = [...gallery.querySelectorAll('article')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let gesture;
  let swiped = false;

  // Keep the action row out of the motion. The picture trails the heading slightly.
  const parts = slides.map(slide => [slide.querySelector('h3'), slide.querySelector('.phone')]);
  function resetMotion() {
    for (const part of parts.flat()) {
      part.getAnimations?.().forEach(animation => animation.cancel());
      part.style.transform = '';
    }
  }

  // Damped displacement with a small overshoot. Sample once for native compositor playback.
  const spring = Array.from({ length: 33 }, (_, i) => {
    const t = i / 32;
    return i === 32 ? 0 : Math.exp(-7 * t) * (Math.cos(9 * t) + 7 / 9 * Math.sin(9 * t));
  });
  function settle(part, distance, duration, entering) {
    if (reducedMotion.matches || !part.animate) return;
    part.animate(spring.map((value, i) => ({
      transform: 'translateX(' + distance * value + 'px)',
      opacity: entering ? Math.min(1, i / 10) : 1
    })), { duration });
  }

  function move(direction, offset = 0) {
    const outgoing = parts[index];
    const old = slides[index];
    const focused = old.contains(document.activeElement);
    const details = old.querySelector('details[open]');
    resetMotion();
    gesture = null;
    gallery.classList.remove('dragging');
    if (!direction) {
      settle(outgoing[0], offset * .5, 360, false);
      settle(outgoing[1], offset, 440, false);
      return;
    }
    index = (index + direction + slides.length) % slides.length;
    const slide = slides[index];
    slide.removeAttribute('inert');
    slide.removeAttribute('aria-hidden');
    if (focused) slide.querySelector('#discount-link, summary').focus({ preventScroll: true });
    old.setAttribute('inert', '');
    old.setAttribute('aria-hidden', 'true');
    if (details) details.open = false;
    if (reducedMotion.matches || !slide.animate) return;
    outgoing.forEach((part, i) => {
      if (details && i === 1) return;
      const from = i === 1 ? offset : offset * .5;
      const to = from - direction * (i === 1 ? 44 : 24);
      part.animate([
        { visibility: 'visible', opacity: 1, transform: 'translateX(' + from + 'px)' },
        { visibility: 'visible', opacity: 0, transform: 'translateX(' + to + 'px)' }
      ], { duration: 140, easing: 'ease-out' });
    });
    settle(parts[index][0], direction * 32, 400, true);
    settle(parts[index][1], direction * 64, 500, true);
  }

  gallery.querySelector('.previous').addEventListener('click', () => move(-1));
  gallery.querySelector('.forward').addEventListener('click', () => move(1));
  gallery.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  gallery.addEventListener('dragstart', event => {
    if (event.target.closest('.phone')) event.preventDefault();
  });
  gallery.addEventListener('pointerdown', event => {
    swiped = false;
    if (!event.isPrimary || event.button || event.target.closest('button, summary, #discount-link, .explanation')) return;
    const scale = gallery.getBoundingClientRect().width / gallery.offsetWidth;
    gesture = { start: event, scale, offset: 0 };
  });
  gallery.addEventListener('pointermove', event => {
    if (gesture?.start.pointerId !== event.pointerId) return;
    const { start, scale } = gesture;
    const dx = (event.clientX - start.clientX) / scale;
    const dy = (event.clientY - start.clientY) / scale;
    if (!swiped) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
      if (Math.abs(dx) < 1.4 * Math.abs(dy)) {
        gesture = null;
        return;
      }
      if (event.isTrusted) gallery.setPointerCapture(event.pointerId);
      resetMotion();
      gallery.classList.add('dragging');
      swiped = true;
    }
    const offset = dx / (1 + Math.abs(dx) / 108);
    gesture.offset = offset;
    parts[index][0].style.transform = 'translateX(' + offset * .5 + 'px)';
    parts[index][1].style.transform = 'translateX(' + offset + 'px)';
  });
  function endGesture(event) {
    if (gesture?.start.pointerId !== event.pointerId) return;
    const { start, scale, offset } = gesture;
    gesture = null;
    const dx = (event.clientX - start.clientX) / scale;
    const dy = (event.clientY - start.clientY) / scale;
    const speed = Math.abs(dx) / Math.max(1, event.timeStamp - start.timeStamp);
    if (event.type === 'pointerup' && Math.abs(dx) > 1.4 * Math.abs(dy) &&
        (Math.abs(dx) >= 44 || (Math.abs(dx) > 20 && speed > .45))) {
      swiped = true;
      move(dx < 0 ? 1 : -1, offset);
    } else if (swiped) {
      move(0, offset);
    }
  }
  gallery.addEventListener('pointerup', endGesture);
  gallery.addEventListener('pointercancel', endGesture);
  gallery.addEventListener('lostpointercapture', event => {
    if (event.target === gallery) endGesture(event);
  });
  gallery.addEventListener('click', event => {
    if (swiped && event.detail) {
      swiped = false;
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

  let touchTap = false;
  link.addEventListener('pointerdown', event => { touchTap = event.pointerType === 'touch'; });
  link.addEventListener('click', event => {
    if (event.defaultPrevented) return;
    if (!(touchTap && event.detail) && (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)) return;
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
