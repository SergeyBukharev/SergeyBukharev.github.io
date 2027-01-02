// A fixed dendrite field gives each tiny ice needle a stable position. The
// fragment shader moves a noisy freezing front through it, lighting the facets.
const vertex = `#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  gl_Position = vec4(p, 0., 1.);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D crystals;
uniform vec2 size;
uniform vec2 view;
uniform float scale;
uniform float growth;
uniform float day;
out vec4 pixel;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
             mix(hash(i+vec2(0,1)), hash(i+vec2(1)), f.x), f.y);
}

void main() {
  vec2 uv = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size;
  vec2 p = uv * view;
  vec2 edge = min(p, view - p) / scale;
  float d = min(edge.x, edge.y);
  if (d > 210.) discard;

  float corner = 1. - smoothstep(0., 250., length(edge));
  float narrow = 1. - smoothstep(590., 1080., view.x);
  float rim = mix(46., 24., narrow) + corner * mix(129., 86., narrow);
  if (d > rim * 1.55) discard;

  // Different spatial frequencies for the frosted glass, branching edge
  // and tiny individual grains. None are time-dependent, so ice never boils.
  vec2 q = p / scale;
  float cloud = noise(q * .022);
  float shards = noise(q * .103 + cloud * 1.75);
  float grain = hash(floor(p * 1.6));
  float rough = .55 * cloud + .3 * shards + .15 * grain;
  float distance = d / rim;
  float front = growth * 1.52 - distance - .38 * (1. - rough);
  float frozen = smoothstep(-.095, .17, front);
  float fringe = 1. - smoothstep(.0, .085, abs(front - .073));
  float fade = 1. - smoothstep(.38, 1.23, distance);
  float coverage = frozen * fade * smoothstep(0., .11, growth);
  if (coverage < .001) discard;

  float ice = texture(crystals, uv).a;
  vec2 texel = vec2(1.) / size;
  float relief = texture(crystals, uv - texel).a - texture(crystals, uv + texel).a;
  float facet = clamp(.39 + relief * 1.35 + grain * .34, 0., 1.);
  float glint = smoothstep(.91, 1., grain) * (.2 + fringe * 1.7);
  float rime = 1. - smoothstep(.015, .15 + rough * .72, distance);
  float mist = rime * (.075 + .19 * rough) + .075 * cloud;
  float frost = ice * (.36 + .35 * facet + glint) + .09 * max(0., relief);
  float opacity = (mist + frost + fringe * ice * .34) * coverage;
  // Thin the film next to the text in a single-column layout.
  opacity *= 1. - narrow * .52 * smoothstep(10., 42., d) * (1. - .44 * corner);
  vec3 iceBlue = mix(vec3(.40,.70,.95), vec3(.94,.99,1.), facet);
  vec3 shade = mix(vec3(.05,.32,.62), vec3(.40,.69,.97), facet);
  vec3 color = mix(iceBlue, shade, day);
  float a = min(.8, opacity * (1. - .19 * corner) * mix(.86, .69, day));
  pixel = vec4(color * a, a);
}`;

// Scale the edge band independently of the device pixel ratio.
function drawCrystals(width, height, scale, pixels) {
  const mask = document.createElement('canvas');
  mask.width = Math.round(width * pixels);
  mask.height = Math.round(height * pixels);
  const ctx = mask.getContext('2d');
  ctx.scale(pixels, pixels);
  let seed = 513;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  // Each branch curves in short segments, with pairs of progressively
  // finer side branches. Batch the needles by thickness.
  function plume(length, inclination, density) {
    const paths = [new Path2D(), new Path2D(), new Path2D()];
    function branch(x, y, angle, len, order) {
      const count = order === 2 ? 13 : order === 1 ? 7 : 1;
      const bend = (random() - .5) * (order === 2 ? 1.46 : .62);
      const step = len / count;
      const path = paths[order];
      path.moveTo(x, y);
      for (let j=1; j<=count; j++) {
        const t = j / count;
        const a = angle + bend * t;
        x += Math.cos(a) * step;
        y += Math.sin(a) * step;
        path.lineTo(x, y);
        if (!order || t === 1) continue;
        const reach = len * (.22 + random() * .23) * (1 - t ** 1.6);
        for (const side of [-1,1]) {
          if (random() > density) continue;
          const fork = a + side * (.55 + .38 * random());
          const size = reach * (.63 + random() * .57);
          branch(x, y, fork, size, size > 4 ? order - 1 : 0);
        }
      }
    }
    branch(0, 0, inclination, length, length < 17 ? 1 : 2);
    for (let i=0; i<paths.length; i++) {
      ctx.strokeStyle = 'rgba(255,255,255,' + (.37 + .09 * i + .2 * random()) + ')';
      ctx.lineWidth = (.52 + i * .18) * Math.max(.74, Math.min(1.5, length / 76));
      ctx.stroke(paths[i]);
    }
  }

  function edge(span) {
    const compact = width < 740;
    for (let u=0; u<span; u += scale * (10 + 26 * random())) {
      const end = Math.min(u,span-u) / scale;
      const corner = Math.max(0, 1 - end / 238);
      const extent = (compact ? 24 : 47) + corner * (compact ? 76 : 120);
      const size = extent * scale;
      const bias = corner * (u < span/2 ? -.66 : .66);
      ctx.save();
      ctx.translate(u,0);
      plume(size * (.34 + random() * .93), Math.PI/2 + bias + (random()-.5)*1.46, .85);
      plume(size * (.13 + random() * .44), Math.PI * random(), .92);
      ctx.restore();
    }
    // Four adjoining edges, all growing towards the inside of the glass.
    ctx.translate(span,0);
    ctx.rotate(Math.PI/2);
  }
  edge(width);
  edge(height);
  edge(width);
  edge(height);
  return mask;
}

function webgl(canvas) {
  const gl = canvas.getContext('webgl2',{
    alpha:true, antialias:false, depth:false, stencil:false, powerPreference:'low-power'
  });
  if (!gl) return null;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const softwareGPU = info && /swiftshader|llvmpipe|software|softpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const uniform = name => gl.getUniformLocation(program,name);
  const size = uniform('size'), view = uniform('view'), scale = uniform('scale');
  const day = uniform('day'), growth = uniform('growth');
  return {
    realtime: !softwareGPU,
    resize(mask,w,h,s) {
      canvas.width = mask.width;
      canvas.height = mask.height;
      gl.viewport(0,0,mask.width,mask.height);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mask);
      gl.uniform2f(size,mask.width,mask.height);
      gl.uniform2f(view,w,h);
      gl.uniform1f(scale,s);
    },
    render(t,light) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(growth,t);
      gl.uniform1f(day,light ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES,0,3);
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  };
}

function software(canvas) {
  const ctx = canvas.getContext('2d');
  let field;
  return {
    resize(mask) {
      field = mask;
      canvas.width = mask.width;
      canvas.height = mask.height;
    },
    render(_,light) {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = light ? .33 : .48;
      ctx.drawImage(field,0,0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = light ? '#4489c5' : '#c6e6ff';
      ctx.fillRect(0,0,canvas.width,canvas.height);
    },
    dispose() {}
  };
}

// Nothing runs on the animation clock once the ice is fully grown.
export function frost(layer) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 8400;
  let canvas = document.createElement('canvas');
  let renderer, width, height, frame, last, resizeTimer, elapsed = 0;
  let redraw = true, disposed = false;
  try { renderer = webgl(canvas); } catch { /* Restricted GPU access. */ }
  function fallback() {
    if (disposed) return;
    const replacement = document.createElement('canvas');
    canvas.replaceWith(replacement);
    canvas = replacement;
    renderer = software(canvas);
    // Preserve the current stage on a context loss instead of starting over.
    if (elapsed) canvas.style.animationDelay = '-' + elapsed + 'ms';
    width = 0;
    request();
  }
  layer.append(canvas);
  if (renderer) canvas.addEventListener('webglcontextlost', fallback, {once:true});
  else fallback();

  function paused() {
    return document.hidden || document.body.classList.contains('thawing');
  }
  function request() {
    if (disposed || paused() || frame) return;
    frame = requestAnimationFrame(draw);
  }
  function draw(now) {
    frame = 0;
    if (disposed || paused()) return;
    if (!redraw && last && now-last < 32) return request();
    const w = layer.clientWidth, h = layer.clientHeight;
    if (!w || !h) return;
    if (!width || (!resizeTimer && (width !== w || height !== h))) {
      width = w;
      height = h;
      const s = Math.max(.48,Math.min(1.22,Math.min(w,h)/740));
      const pixels = Math.min(Math.max(1.25,devicePixelRatio),2,Math.sqrt(2300000/(w*h)));
      renderer.resize(drawCrystals(w,h,s,pixels),w,h,s);
      if (!renderer.realtime) {
        canvas.style.setProperty('--frost-depth', Math.round(200 * s) + 'px');
        canvas.classList.add('frost-print');
      }
    }
    if (motion.matches) elapsed = duration;
    else if (last) elapsed = Math.min(duration,elapsed + now-last);
    redraw = false;
    last = now;
    // Software WebGL still produces the shaded glass, just once at full
    // coverage. Its progressive reveal is handled by the same mask as 2D.
    const t = renderer.realtime ? elapsed / duration : 1;
    renderer.render(t*(2-t),document.documentElement.dataset.theme === 'light');
    if (t < 1) request();
  }
  function refresh() {
    last = 0;
    redraw = true;
    if (paused()) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else request();
  }
  const changes = new MutationObserver(refresh);
  changes.observe(document.documentElement,{attributeFilter:['data-theme']});
  changes.observe(document.body,{attributeFilter:['class']});
  // Stretch the existing field while a mobile toolbar moves. Rebuild only
  // for the settled dimensions and keep the same point in the growth cycle.
  function resized() {
    clearTimeout(resizeTimer);
    resizeTimer = 0;
    if (width !== layer.clientWidth || height !== layer.clientHeight) {
      resizeTimer = setTimeout(() => {
        resizeTimer = 0;
        refresh();
      }, 140);
    }
  }
  const resize = window.ResizeObserver && new ResizeObserver(resized);
  if (resize) resize.observe(layer);
  else window.addEventListener('resize',resized);
  document.addEventListener('visibilitychange',refresh);
  motion.addEventListener?.('change',refresh);
  request();
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    clearTimeout(resizeTimer);
    changes.disconnect();
    resize?.disconnect();
    window.removeEventListener('resize',resized);
    motion.removeEventListener?.('change',refresh);
    document.removeEventListener('visibilitychange',refresh);
    canvas.removeEventListener('webglcontextlost',fallback);
    renderer.dispose();
    canvas.remove();
  };
}
