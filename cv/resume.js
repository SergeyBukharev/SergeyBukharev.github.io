const sheets = document.querySelectorAll('.sheet');
const counter = document.getElementById('current');
const printButton = document.getElementById('print');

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
  sheets[0].classList.toggle('reading', window.scrollY > 24);
  const number = sheets[1].getBoundingClientRect().top < innerHeight * .5 ? '2' : '1';
  if (counter.textContent !== number) counter.textContent = number;
}
addEventListener('scroll', update, { passive: true });
addEventListener('resize', update);
update();

if ('serviceWorker' in navigator && self === top) {
  addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' }).catch(() => {});
  }, { once: true });
}
