// The still image and navigation work independently of WebGL.
const host = document.querySelector('.snow-scene');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const {connection, hardwareConcurrency, deviceMemory} = navigator;
const limited = connection?.saveData || /2g|3g/.test(connection?.effectiveType)
  || hardwareConcurrency <= 4 || deviceMemory <= 4;

async function enhance() {
  if (limited || motion.matches || document.hidden) return;
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', {
    alpha: true, antialias: true, failIfMajorPerformanceCaveat: true, powerPreference: 'low-power'
  });
  if (!gl) return;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const software = info && /swiftshader|llvmpipe|software|softpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  let dispose;
  let stopped = false;
  function fallback() {
    if (stopped) return;
    stopped = true;
    canvas.remove();
    dispose?.();
    motion.removeEventListener('change', fallback);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
  if (software) return fallback();
  canvas.addEventListener('webglcontextlost', fallback, {once: true});
  motion.addEventListener('change', fallback);
  try {
    const {mount} = await import('./winter.js');
    if (stopped) return;
    dispose = mount(host, gl, fallback);
    if (!stopped) host.prepend(canvas);
  } catch {
    fallback();
  }
}

function ready() {
  if (document.hidden) document.addEventListener('visibilitychange', ready, {once:true});
  else enhance().catch(() => {}); // Storage, GPU or module loading may be restricted.
}
if (document.readyState === 'complete') ready();
else addEventListener('load', ready, {once:true});
