// This module is loaded only for the Santa portrait on the home page.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pad = 60, baseline = 64, height = 156;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const light = () => document.documentElement.dataset.theme === 'light';

function position(ball, x, y) {
  ball.el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)';
}

// The overlay stays fixed for pointer capture. Free flight uses page coordinates
// so a ball can leave the viewport and still be caught further down the page.
function createSky() {
  const overlay = document.createElement('div');
  overlay.className = 'snow-flight';
  overlay.setAttribute('aria-hidden', 'true');
  document.body.append(overlay);
  // An already open tab may still have the previous inline stylesheet.
  const layer = overlay.clientHeight ? overlay : document.querySelector('.winter');
  const flying = new Set();
  let frame = 0;
  const scale = () => layer.getBoundingClientRect().width / layer.clientWidth || 1;

  function lift(b) {
    const rect = b.el.getBoundingClientRect();
    b.x = rect.left + rect.width / 2;
    b.y = rect.top + rect.height / 2;
    layer.append(b.el);
    place(b);
  }

  function place(b) {
    const k = scale();
    position(b, b.x / k, b.y / k);
  }

  function tick(now) {
    frame = 0;
    const bounds = layer.getBoundingClientRect();
    const k = bounds.width / layer.clientWidth || 1;
    const offset = window.scrollY;
    const floor = document.scrollingElement.scrollHeight;
    const terminal = clamp(bounds.height * 1.15, 920 * k, 1260 * k);
    for (const b of flying) {
      const dt = clamp((now - b.last) / 1000, 0, .04);
      b.last = now;
      const r = b.r * k;
      if (b.rollTo != null) {
        // Continue from the rendered position and round the lip of the cover.
        // Mouse event velocity would fling the snow across the whole window.
        const target = clamp(b.rollTo, r, bounds.width - r);
        b.x += (target - b.x) * (1 - Math.exp(-11 * dt));
      } else {
        b.x += b.vx * dt;
      }
      const vy = Math.min(terminal, b.vy + b.gravity * dt);
      b.pageY += (b.vy + vy) * .5 * dt;
      b.vy = vy;
      if (b.x < r || b.x > bounds.width - r) {
        b.x = clamp(b.x, r, bounds.width - r);
        b.vx *= -.55;
      }
      if (b.pageY < r) {
        b.pageY = r;
        b.vy = Math.abs(b.vy) * .35;
      }
      b.y = b.pageY - offset;
      if (b.pageY - r > floor) {
        flying.delete(b);
        b.el.remove();
      } else {
        position(b, b.x / k, b.y / k);
      }
    }
    if (flying.size) frame = requestAnimationFrame(tick);
  }

  function launch(b, vx, vy, catchBall, rollTo = null) {
    b.pageY = b.y + window.scrollY;
    b.rollTo = rollTo;
    b.vx = motion.matches ? 0 : clamp(vx, -1550, 1550);
    b.vy = motion.matches ? 0 : clamp(vy, -1350, 1050);
    b.gravity = rollTo == null ? clamp(layer.getBoundingClientRect().height * 1.55, 900, 1900) : 350 * scale();
    b.last = performance.now();
    b.el.onpointerdown = e => {
      if (catchBall(e, b)) {
        flying.delete(b);
        b.el.onpointerdown = null;
      }
    };
    flying.add(b);
    if (!frame) frame = requestAnimationFrame(tick);
  }

  // Loose snow follows the same flight path. Limit the number of specks
  // across all covers and keep them transparent to taps.
  function scatter(rect, x, y, k, direction) {
    if (motion.matches || flying.size >= 32) return;
    const el = document.createElement('span');
    const r = 1 + Math.random() * 1.7;
    el.className = 'snow-powder';
    el.style.width = el.style.height = r * 2 + 'px';
    const b = {
      el, r, x: rect.left + x * k, pageY: window.scrollY + rect.top + y * k,
      vx: ((Math.random() - .5) * 145 + direction * 54) * k,
      vy: -(45 + Math.random() * 120) * k, gravity: 480 * k, last: performance.now()
    };
    position(b, b.x / k, rect.top / k + y);
    layer.append(el);
    flying.add(b);
    if (!frame) frame = requestAnimationFrame(tick);
  }

  return { lift, place, launch, scatter, destroy() {
    cancelAnimationFrame(frame);
    if (layer !== overlay) for (const b of flying) b.el.remove();
    overlay.remove();
    flying.clear();
  } };
}


function makeDrift(cover, seed, sky, land) {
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
  const steps = 160;
  const removed = new Float32Array(steps + 1);
  const profile = new Float32Array(steps + 1);
  const start = performance.now();
  let width, scale, visible = false, last = 0, frame, timer;
  let pointer = null, ball, grab, refill = start, debt = 0, lastScatter;
  const depth = i => profile[i] * (1 - removed[i]);
  const at = x => clamp(Math.round(x / width * steps), 0, steps);

  function size() {
    const before = width;
    const next = band.offsetWidth;
    if (!next) return;
    width = next;
    scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round((width + 2 * pad) * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, pad * scale, baseline * scale);
    const h = clamp(width * .035, 15, 22);
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      profile[i] = h * (1 + .15 * Math.sin(u * 8 + seed * 2) +
        .08 * Math.cos(u * 19 - seed) + .04 * Math.sin(u * 49 + seed * 7));
    }
    cover.classList.add('has-drift');
    if (ball) {
      if (before) {
        ball.x *= width / before;
        ball.target *= width / before;
      }
      rest();
    }
    wake();
  }

  function paint(now) {
    ctx.clearRect(-pad, -baseline, width + 2 * pad, height);
    const day = light();
    const growth = motion.matches ? 1 : .42 + .58 * Math.min(1, (now - start) / 6500);
    const fill = ctx.createLinearGradient(0, -20, 0, 7);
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
      ctx.lineTo(i * width / steps, lip * (1 - removed[i]) + 1);
    }
    ctx.quadraticCurveTo(0, 7, 0, 2);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = day ? '#abc9e766' : '#c2d1dd55';
    ctx.lineWidth = .7;
    ctx.stroke();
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

  function grow(b, mass) {
    b.mass += mass;
    // Volume is proportional to collected snow. Leave room above the link.
    const r = Math.min(36, Math.cbrt(1250 + b.mass * 2.7));
    if (b.r !== r) {
      b.r = r;
      b.el.style.width = b.el.style.height = 2 * r + 'px';
    }
  }

  function rest() {
    if (!ball || !width) return;
    ball.x = clamp(ball.x, 0, width);
    ball.target = clamp(ball.target, 0, width);
    position(ball, ball.x, 34 - ball.r * .66);
  }

  // A gently placed ball merges with whatever is already on this ledge.
  function receive(b, x) {
    if (ball && ball !== b) {
      grow(ball, b.mass);
      b.el.remove();
    } else {
      ball = b;
      band.append(b.el);
      grow(b, 0);
    }
    ball.x = ball.target = x;
    rest();
  }

  function brush(e) {
    if (!e.isPrimary || !width || (e.pointerType !== 'mouse' && !e.buttons && e.type !== 'pointerdown' && !pointer && !grab)) return;
    const rect = band.getBoundingClientRect();
    const x = clamp((e.clientX - rect.left) * width / rect.width, 0, width);
    const mobile = e.pointerType !== 'mouse';
    const now = performance.now();
    // Let the cursor approach the ball from above without pushing it away.
    if (!grab && ball && e.target === ball.el && (!pointer || e.clientY < rect.top)) {
      pointer = null;
      return;
    }
    const previous = pointer && now - pointer.time < 250 ? pointer.x : x;
    const dx = x - previous;
    pointer = { x, y: e.clientY, time: now };
    const mass = sweep(previous, x, mobile ? 29 : 23);
    // Emit by distance, so a high-frequency mouse cannot use up the
    // entire particle budget in the first few centimetres of a sweep.
    if (mass > 0 && (!dx || lastScatter == null || Math.abs(x - lastScatter) >= 32)) {
      sky.scatter(rect, x, 29, rect.width / width, Math.sign(dx));
      lastScatter = x;
    }
    if (!ball && mass > 0) {
      const el = document.createElement('span');
      el.className = 'snowball';
      receive({ el, mass: 0 }, x);
    }
    if (ball) {
      grow(ball, mass);
      ball.target = x;
      if (motion.matches) ball.x = x;
      rest();
    }
    wake();
  }

  function down(e, airborne) {
    e.preventDefault();
    if (!e.isPrimary || e.button !== 0 || grab) return;
    // Capture on the band: moving the ball to the sky must not break the drag
    // or forward a click to the case underneath.
    if (e.isTrusted) band.setPointerCapture?.(e.pointerId);
    const direct = !!airborne || e.target === ball?.el;
    if (!direct) brush(e);
    if (!airborne && !ball) return;
    pointer = null;
    if (!airborne) ball.target = ball.x;
    grab = { id: e.pointerId, direct, x: e.clientX, y: e.clientY, samples: [] };
    sample(e);
    if (airborne) hold(airborne);
    return true;
  }

  function hold(b) {
    grab.ball = b;
    grab.ox = grab.direct ? b.x - grab.x : 0;
    grab.oy = grab.direct ? b.y - grab.y : 0;
    band.classList.add('carrying');
  }

  function sample(e) {
    const samples = grab.samples;
    // Keep one movement bracketing the velocity window on slower devices.
    // Releasing after a pause, however, is a drop with no momentum.
    const since = e.timeStamp - 120;
    if (e.type === 'pointerup' && samples.at(-1).t < since) samples.length = 0;
    samples.push({ x: e.clientX, y: e.clientY, t: e.timeStamp });
    while (samples.length > 2 && samples[1].t <= since) samples.shift();
  }

  function move(e) {
    if (!grab) {
      // The ball protrudes beyond the band, so pointerleave may be delayed.
      if (pointer && ball && e.isPrimary && e.pointerType === 'mouse' && crossEdge(e)) return;
      return brush(e);
    }
    if (grab.id !== e.pointerId) return;
    sample(e);
    if (!grab.ball) {
      const dx = e.clientX - grab.x, dy = e.clientY - grab.y;
      if (!grab.direct && Math.abs(dy) < 20) {
        const rect = band.getBoundingClientRect();
        if (e.clientX > rect.left && e.clientX < rect.right) return brush(e);
      }
      if (Math.hypot(dx, dy) < 3) return;
      sky.lift(ball);
      hold(ball);
      ball = null;
    }
    const b = grab.ball;
    b.x = e.clientX + grab.ox;
    b.y = e.clientY + grab.oy;
    const rect = band.getBoundingClientRect();
    if (e.clientY >= rect.top && e.clientY <= rect.bottom && rect.width) {
      const x = clamp((e.clientX - rect.left) * width / rect.width, 0, width);
      grow(b, sweep(pointer?.x ?? x, x, 22));
      pointer = { x, time: performance.now() };
      wake();
    } else pointer = null;
    sky.place(b);
  }

  function release(e) {
    if (!grab || (e.pointerId != null && grab.id !== e.pointerId)) return;
    const { ball: b, samples, y: startY } = grab;
    const cancelled = e.type !== 'pointerup';
    if (!cancelled) sample(e);
    grab = pointer = null;
    band.classList.remove('carrying');
    if (!b) return;
    const first = samples[0], last = samples[samples.length - 1];
    const factor = 1000 / clamp(last.t - first.t, 16, 160);
    const vx = (last.x - first.x) * factor, vy = (last.y - first.y) * factor;
    if (cancelled) return receive(b, b.target);
    const rect = band.getBoundingClientRect();
    const side = e.clientX <= rect.left ? -1 : e.clientX >= rect.right ? 1 : 0;
    if (side && Math.abs(e.clientY - startY) < 20 && startY >= rect.top && startY <= rect.bottom) {
      rollOff(b, rect, side);
    } else if (Math.hypot(vx, vy) > 300 || !land(b)) sky.launch(b, vx, vy, down);
  }

  function tryLand(b) {
    if (!visible || grab || !width) return false;
    const rect = band.getBoundingClientRect();
    const k = rect.width / width;
    const ledge = rect.top + 34 * k;
    if (!k || b.x < rect.left || b.x > rect.right ||
        b.y < ledge - (b.r + 6) * k || b.y > rect.bottom + 4 * k) return false;
    receive(b, (b.x - rect.left) * width / rect.width);
    return true;
  }

  function rollOff(b, rect, side) {
    const k = rect.width / width;
    const edge = side < 0 ? rect.left : rect.right;
    const overhang = (b.r + 12) * k;
    const target = side < 0 ? Math.min(b.x, edge - overhang) : Math.max(b.x, edge + overhang);
    sky.launch(b, 0, -28 * k, down, target);
  }

  function crossEdge(e) {
    const rect = band.getBoundingClientRect();
    const side = e.clientX <= rect.left ? -1 : e.clientX >= rect.right ? 1 : 0;
    if (!side || !rect.width || !width) return false;
    // Intersect the pointer segment with the side instead of requiring a
    // particular speed or a mouse event in the last few pixels of the card.
    const edge = side < 0 ? 0 : width;
    const distance = Math.abs(edge - pointer.x) * rect.width / width;
    const beyond = Math.abs(e.clientX - (side < 0 ? rect.left : rect.right));
    const y = distance ? pointer.y + (e.clientY - pointer.y) * distance / (distance + beyond) : pointer.y;
    if (y < rect.top || y > rect.bottom) return false;
    grow(ball, sweep(pointer.x, edge, 23));
    sky.scatter(rect, edge, 29, rect.width / width, side);
    sky.lift(ball);
    rollOff(ball, rect, side);
    ball = null;
    pointer = null;
    wake();
    return true;
  }

  function leave(e) {
    if (grab || !pointer || !e.isPrimary) return;
    if (ball && e.pointerType === 'mouse') crossEdge(e);
    pointer = null;
  }

  function tick(now) {
    frame = 0;
    if (!visible || !width) return;
    const dt = clamp((now - last) / 1000, 0, .04);
    last = now;
    let rolling = false;
    if (ball && ball.x !== ball.target) {
      const gap = ball.target - ball.x;
      rolling = !motion.matches && Math.abs(gap) > .3;
      ball.x = rolling ? ball.x + gap * (1 - Math.exp(-24 * dt)) : ball.target;
      rest();
    }
    // Refill slowly, on a low-frequency timer. Settled cards have no frame loop.
    if (debt && now >= refill) {
      const amount = motion.matches ? 1 : Math.max(0, now - refill) / 15000;
      refill = now;
      debt = Math.max(0, debt - amount);
      for (let i = 0; i <= steps; i++) removed[i] = Math.max(0, removed[i] - amount);
    }
    paint(now);
    if (rolling) wake();
    else if (debt || (!motion.matches && now - start < 6500)) {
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
  band.addEventListener('pointerdown', down);
  band.addEventListener('pointermove', move);
  band.addEventListener('pointerleave', leave);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    band.addEventListener(type, release);
  }
  window.addEventListener('blur', release);
  for (const type of ['dragstart', 'click', 'contextmenu', 'auxclick']) {
    band.addEventListener(type, e => e.preventDefault());
  }
  return { show, wake, size, tryLand, destroy() {
    window.removeEventListener('blur', release);
    grab?.ball?.el.remove();
    grab = null;
    show(false);
    band.remove();
    cover.classList.remove('has-drift');
  } };
}

export function mount() {
  const drifts = new Map();
  const sky = createSky();
  const winter = document.querySelector('.winter');
  let disposed = false, stopFrost;
  if (winter?.dataset.frostSrc) import(winter.dataset.frostSrc).then(({ frost }) => {
    if (!disposed) stopFrost = frost(winter);
  }).catch(() => { /* Snow and the edge glow also work without the shader. */ });
  function land(b) {
    for (const drift of drifts.values()) if (drift.tryLand(b)) return true;
    return false;
  }
  const observer = window.IntersectionObserver && new IntersectionObserver(entries => {
    for (const entry of entries) drifts.get(entry.target)?.show(entry.isIntersecting);
  }, { rootMargin: '100px' });
  for (const cover of document.querySelectorAll('.featured .visual')) {
    const drift = makeDrift(cover, drifts.size + 1, sky, land);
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
    disposed = true;
    stopFrost?.();
    observer?.disconnect();
    theme.disconnect();
    window.removeEventListener('resize', resize);
    drifts.forEach(drift => drift.destroy());
    sky.destroy();
  };
}
