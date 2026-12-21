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
    old.querySelector('details').open = false;
    index = (index + direction + slides.length) % slides.length;
    const slide = slides[index];
    slide.hidden = false;
    if (focused) slide.querySelector('summary').focus({ preventScroll: true });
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
})();
