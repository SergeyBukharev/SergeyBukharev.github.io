(() => {
  // The three stills are shared by both edits. Only their durations change.
  const demo = document.querySelector('.cut');
  const frames = [...demo.querySelectorAll('img')];
  const film = demo.querySelector('.film');
  const count = demo.querySelector('.shot');
  let active;
  let timer;
  let run = 0;
  function stop() {
    run++;
    clearTimeout(timer);
    film.classList.remove('playing');
    active?.setAttribute('aria-pressed', 'false');
    active = null;
  }
  for (const choice of demo.querySelectorAll('button')) {
    const seconds = choice.dataset.times.split(',').map(Number);
    choice.addEventListener('click', async () => {
      const playing = active === choice;
      stop();
      if (playing) return;
      const current = run;
      active = choice;
      choice.setAttribute('aria-pressed', 'true');
      // Start the clock only when the images are ready, even on a slow connection.
      await Promise.all(frames.map(frame => {
        frame.loading = 'eager';
        return frame.decode?.().catch(() => {});
      }));
      if (run !== current) return;
      let nextCut = performance.now();
      film.style.setProperty('--duration', seconds.reduce((sum, s) => sum + s) + 's');
      film.classList.add('playing');
      function show(index) {
        if (index === frames.length) return stop();
        frames.forEach((frame, i) => { frame.hidden = i !== index; });
        count.textContent = (index + 1) + ' / ' + frames.length;
        // Keep all cuts on one clock if a busy browser delays a frame.
        nextCut += seconds[index] * 1000;
        timer = setTimeout(() => show(index + 1), Math.max(0, nextCut - performance.now()));
      }
      show(0);
    });
  }
  demo.hidden = false;
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  window.addEventListener('pagehide', stop);

  // Content is visible by default, including deep links, print and reduced motion.
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.IntersectionObserver || !Element.prototype.animate || reduced.matches) return;
  const running = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const block = entry.target;
      observer.unobserve(block);
      if (block.matches(':focus-within, :target') || entry.boundingClientRect.top < 0) continue;
      const motion = block.animate([
        { opacity: 0, transform: 'translateY(16px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 440, easing: 'cubic-bezier(.22,.75,.23,1)' });
      running.add(motion);
      motion.oncancel = motion.onfinish = () => running.delete(motion);
    }
  });
  for (const block of document.querySelectorAll('.case > section > *, .case > footer')) {
    if (block.getBoundingClientRect().top >= innerHeight) observer.observe(block);
  }
  reduced.addEventListener?.('change', () => {
    observer.disconnect();
    for (const animation of running) animation.cancel();
  }, { once: true });
})();
