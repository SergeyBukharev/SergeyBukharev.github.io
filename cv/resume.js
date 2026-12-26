const sheet = document.querySelector('.sheet');
const printButton = document.getElementById('print');
const download = document.querySelector('a[download]');
const hint = document.getElementById('download-hint');
const arrow = hint.querySelector('.hint-arrow');
const dismiss = hint.querySelector('button');
let hideTimer;

function hideHint() {
  clearTimeout(hideTimer);
  hint.classList.remove('visible');
  if (document.activeElement === dismiss) download.focus({ preventScroll: true });
}

function scheduleHide() {
  clearTimeout(hideTimer);
  if (hint.classList.contains('visible') && document.activeElement !== dismiss) {
    hideTimer = setTimeout(hideHint, 8000);
  }
}

download.addEventListener('click', event => {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  // Keep the browser's native download. Its destination and completion aren't exposed.
  // Replay both strokes if the hint is still open from the previous download.
  for (const animation of arrow.getAnimations?.({ subtree: true }) ?? []) animation.currentTime = 0;
  hint.classList.add('visible');
  hint.querySelector('strong').textContent = download.download;
  scheduleHide();
});
dismiss.addEventListener('click', hideHint);
dismiss.addEventListener('focus', () => clearTimeout(hideTimer));
dismiss.addEventListener('blur', scheduleHide);
hint.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') clearTimeout(hideTimer);
});
hint.addEventListener('pointerleave', scheduleHide);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && hint.classList.contains('visible')) hideHint();
});
addEventListener('pagehide', hideHint);

printButton.addEventListener('click', async () => {
  if (printButton.disabled) return;
  printButton.disabled = true;
  try {
    await Promise.allSettled([document.fonts.ready, ...Array.from(document.images, img => img.decode())]);
    window.print();
  } finally {
    printButton.disabled = false;
  }
});

// Settle the paper while reading. Nothing moves when printing or selecting text.
function update() {
  sheet.classList.toggle('reading', window.scrollY > 24);
}
addEventListener('scroll', update, { passive: true });
update();

if ('serviceWorker' in navigator && self === top) {
  addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' }).catch(() => {});
  }, { once: true });
}
