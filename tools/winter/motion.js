import {create} from './scene.js';

export function mount(host, gl, fallback) {
  const scene = create(gl);
  let yaw=0, pitch=0, targetX=0, targetY=0;
  let last=0, time=0, frame, slow=0;

  function point(e) {
    const bounds = host.getBoundingClientRect();
    const ratio = (value, size) => Math.max(-1, Math.min(1, value / size * 2 - 1));
    targetX = .18 * ratio(e.clientX-bounds.left, bounds.width);
    targetY = -.08 * ratio(e.clientY-bounds.top,bounds.height);
  }
  function center() { targetX = targetY = 0; }
  function resize() {
    const size = host.getBoundingClientRect().width * Math.min(2, devicePixelRatio);
    scene.resize(Math.min(1200, Math.round(size)));
    scene.render(time, yaw, pitch);
  }
  function animate(now) {
    const elapsed = last ? now - last : 0;
    if (!last || elapsed >= 32) {
      last = now;
      slow = elapsed > 75 ? slow+1 : Math.max(0,slow-1);
      if (slow >= 10) return fallback();
      const seconds = Math.min(.05,elapsed/1000);
      const ease = 1 - Math.exp(-7 * seconds);
      yaw += (targetX-yaw)*ease;
      pitch += (targetY-pitch)*ease;
      time += seconds;
      scene.render(time,yaw+.035*Math.sin(time*.64),pitch);
    }
    frame = requestAnimationFrame(animate);
  }
  function visibility() {
    cancelAnimationFrame(frame);
    last = slow = 0;
    if (!document.hidden) frame = requestAnimationFrame(animate);
  }
  resize();
  visibility();
  window.addEventListener('pointermove',point,{passive:true});
  window.addEventListener('pointerout',leave);
  window.addEventListener('pointercancel',center);
  window.addEventListener('resize',resize);
  document.addEventListener('visibilitychange',visibility);
  function leave(e) { if (!e.relatedTarget) center(); }
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('pointermove',point);
    window.removeEventListener('pointerout',leave);
    window.removeEventListener('pointercancel',center);
    window.removeEventListener('resize',resize);
    document.removeEventListener('visibilitychange',visibility);
    scene.dispose();
  };
}
