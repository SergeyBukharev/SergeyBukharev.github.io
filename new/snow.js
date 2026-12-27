// This module is loaded only for the Santa portrait on the home page.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pad = 60, baseline = 64, height = 156;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const light = () => document.documentElement.dataset.theme === 'light';

function makeDrift(cover, seed) {
  const small = cover.classList.contains('cover');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const band = document.createElement('span');
  band.className = 'snow-drift';
  band.setAttribute('aria-hidden', 'true');
  band.append(canvas);
  cover.append(band);

  // Store the missing depth at each sample as a fraction. The same trail
  // survives a resize, device rotation or a trip to the About tab.
  const steps = small ? 32 : 160;
  const removed = new Float32Array(steps + 1);
  const profile = new Float32Array(steps + 1);
  const start = performance.now();
  let width, scale, visible = false, last = 0, frame, timer;
  let pointer = null, ball, refill = start, debt = 0;
  const powder = [];
  const maxBall = () => small ? 7 : Math.min(21, width * .048);
  const depth = i => profile[i] * (1 - removed[i]);
  const at = x => clamp(Math.round(x / width * steps), 0, steps);

  function size() {
    width = band.offsetWidth;
    if (!width) return;
    scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round((width + 2 * pad) * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, pad * scale, baseline * scale);
    const h = small ? 6 : clamp(width * .035, 15, 22);
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      profile[i] = h * (1 + .15 * Math.sin(u * 8 + seed * 2) +
        .08 * Math.cos(u * 19 - seed) + .04 * Math.sin(u * 49 + seed * 7));
    }
    cover.classList.add('has-drift');
    wake();
  }

  function paint(now) {
    ctx.clearRect(-pad, -baseline, width + 2 * pad, height);
    const day = light();
    const growth = motion.matches ? 1 : .42 + .58 * Math.min(1, (now - start) / 6500);
    const fill = ctx.createLinearGradient(0, small ? -6 : -20, 0, 7);
    fill.addColorStop(0, day ? '#fcfeff' : '#fff');
    fill.addColorStop(.6, day ? '#edf6ff' : '#f3f7fc');
    fill.addColorStop(1, day ? '#c7def6' : '#d9e4f1');
    ctx.beginPath();
    const top = i => {
      const edge = Math.min(i, steps - i) * width / steps;
      const round = Math.sqrt(1 - Math.max(0, 1 - edge / 15) ** 2);
      return 2 - (2 + depth(i) * growth) * round;
    };
    ctx.moveTo(0, 2);
    for (let i = 1; i < steps; i++) {
      const x = i * width / steps;
      ctx.quadraticCurveTo(x, top(i), x + width / steps / 2, (top(i) + top(i + 1)) / 2);
    }
    ctx.lineTo(width, 2);
    ctx.quadraticCurveTo(width, 6, width - 6, 6);
    for (let i = steps - 2; i > 1; i--) {
      const lip = 4.5 + Math.sin(i * .16 + seed) + .5 * Math.sin(i * .47);
      ctx.lineTo(i * width / steps, lip * (1 - removed[i]) * (small ? .45 : 1) + 1);
    }
    ctx.quadraticCurveTo(0, 7, 0, 2);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = day ? '#abc9e766' : '#c2d1dd55';
    ctx.lineWidth = .7;
    ctx.stroke();

    if (ball) {
      const { x, y, r } = ball;
      const ice = ctx.createRadialGradient(x - r * .32, y - r * .45, 0, x, y, r);
      ice.addColorStop(0, '#fff');
      ice.addColorStop(.75, '#eff6ff');
      ice.addColorStop(1, day ? '#b6d3ef' : '#cfdfef');
      ctx.fillStyle = ice;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = day ? '#b6d8fb' : '#f3f9ff';
    for (const p of powder) {
      ctx.globalAlpha = clamp(p.life * 3, 0, 1);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function scatter(x, y, direction, amount) {
    if (motion.matches) return;
    for (let i = 0; i < amount && powder.length < 48; i++) {
      powder.push({ x, y, r: .75 + Math.random() * 1.9,
        vx: (Math.random() - .48) * 145 + direction * 54,
        vy: -45 - Math.random() * 120, life: .24 + Math.random() * .3 });
    }
  }

  // Sweep every sample between events, even on a fast mouse or sparse touch stream.
  function sweep(from, to, radius) {
    const lo = Math.min(from, to), hi = Math.max(from, to);
    let mass = 0;
    for (let i = at(lo - radius); i <= at(hi + radius); i++) {
      const x = i * width / steps;
      const distance = Math.max(0, lo - x, x - hi);
      const cut = .98 * (1 + Math.cos(Math.PI * Math.min(1, distance / radius))) / 2;
      if (cut <= removed[i]) continue;
      mass += (cut - removed[i]) * profile[i] * width / steps;
      removed[i] = cut;
    }
    refill = performance.now() + 3200;
    debt = 1;
    return mass;
  }

  function brush(e) {
    if (!e.isPrimary || !width || (e.pointerType !== 'mouse' && !e.buttons && e.type !== 'pointerdown' && !pointer)) return;
    const rect = band.getBoundingClientRect();
    const x = clamp((e.clientX - rect.left) * width / rect.width, 0, width);
    const mobile = e.pointerType !== 'mouse';
    const now = performance.now();
    const previous = pointer && now - pointer.time < 250 ? pointer.x : x;
    const dx = x - previous;
    const speed = dx / Math.max(8, now - (pointer?.time ?? now)) * 1000;
    pointer = { x, time: now };
    const mass = sweep(previous, x, small ? 9 : mobile ? 29 : 23);
    if (mass > 0) scatter(x, -5, Math.sign(dx), mobile ? 7 : 3);
    if (!mobile && !motion.matches) {
      if (!ball || ball.falling || Math.abs(ball.x - previous) > ball.r + 38) {
        if (mass > 25) ball = { x, y: -6, r: 4, vx: 0, vy: 0 };
      }
      if (ball && !ball.falling && Math.abs(ball.x - previous) < ball.r + 40) {
        ball.r = Math.min(maxBall(), Math.sqrt(ball.r ** 2 + mass * .11));
        ball.x = x + Math.sign(dx) * ball.r * .4;
        ball.y = -ball.r + 1;
        ball.vx = clamp(ball.vx * .36 + speed * .64, -670, 670);
      }
    }
    wake();
  }

  function tick(now) {
    frame = 0;
    if (!visible || !width) return;
    const dt = clamp((now - last) / 1000, 0, .04);
    last = now;
    if (motion.matches) {
      ball = null;
      powder.length = 0;
    }
    if (ball) {
      const b = ball;
      if (!b.falling && (b.x < 0 || b.x > width)) {
        b.falling = true;
        b.vx = (b.x < 0 ? -1 : 1) * Math.max(75, Math.abs(b.vx));
        b.vy = 18;
        scatter(clamp(b.x, 0, width), 0, Math.sign(b.vx), 7);
      }
      if (b.falling) {
        b.x += b.vx * dt;
        b.vy += 1160 * dt;
        b.y += b.vy * dt;
        if (b.y > 76 || b.x < -38 || b.x > width + 38) ball = null;
      } else if (Math.abs(b.vx) > 3 && (!pointer || now - pointer.time > 32)) {
        const old = b.x;
        b.x += b.vx * dt;
        b.vx *= Math.exp(-8 * dt);
        b.r = Math.min(maxBall(), Math.sqrt(b.r ** 2 + sweep(old, b.x, b.r + 5) * .11));
        b.y = -b.r + 1;
      } else if (now > refill) {
        b.r -= dt * 3;
        b.y = -b.r + 1;
        if (b.r < 1) ball = null;
      }
    }
    for (let i = powder.length - 1; i >= 0; i--) {
      const p = powder[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.vy += 480 * dt;
      p.y += p.vy * dt;
      if (p.life <= 0) powder.splice(i, 1);
    }
    // Refill slowly, on a low-frequency timer. Settled cards have no frame loop.
    if (debt && now >= refill) {
      const amount = motion.matches ? 1 : Math.max(0, now - refill) / 15000;
      refill = now;
      debt = Math.max(0, debt - amount);
      for (let i = 0; i <= steps; i++) removed[i] = Math.max(0, removed[i] - amount);
    }
    paint(now);
    if (powder.length || ball?.falling || Math.abs(ball?.vx) > 3) wake();
    else if (debt || ball || (!motion.matches && now - start < 6500)) {
      timer = setTimeout(wake, now < refill && now - start > 6500 ? refill - now : 110);
    }
  }
  function wake() {
    clearTimeout(timer);
    if (visible && !frame) frame = requestAnimationFrame(tick);
  }
  function show(value) {
    visible = value;
    if (value) size();
    else {
      pointer = null;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }
  const release = () => { pointer = null; };
  band.addEventListener('pointerdown', e => {
    e.preventDefault();
    // Keep a pressed sweep on the drift when it ends over the case link.
    // Hovering without pressing still lets the mouse leave freely.
    if (e.isPrimary && e.isTrusted) band.setPointerCapture?.(e.pointerId);
    brush(e);
  });
  band.addEventListener('pointermove', brush);
  band.addEventListener('pointerleave', release);
  band.addEventListener('pointercancel', release);
  band.addEventListener('pointerup', release);
  for (const type of ['dragstart', 'click', 'contextmenu', 'auxclick']) {
    band.addEventListener(type, e => e.preventDefault());
  }
  return { show, wake, size, destroy() {
    show(false);
    band.remove();
    cover.classList.remove('has-drift');
  } };
}

export function mount() {
  const drifts = new Map();
  const observer = window.IntersectionObserver && new IntersectionObserver(entries => {
    for (const entry of entries) drifts.get(entry.target)?.show(entry.isIntersecting);
  }, { rootMargin: '100px' });
  for (const cover of document.querySelectorAll('.featured .visual, .other .cover')) {
    const drift = makeDrift(cover, drifts.size + 1);
    if (!drift) continue;
    drifts.set(cover, drift);
    if (observer) observer.observe(cover);
    else drift.show(true);
  }
  const theme = new MutationObserver(() => drifts.forEach(drift => drift.wake()));
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const resize = () => drifts.forEach(drift => drift.size());
  window.addEventListener('resize', resize);
  return () => {
    observer?.disconnect();
    theme.disconnect();
    window.removeEventListener('resize', resize);
    drifts.forEach(drift => drift.destroy());
  };
}
