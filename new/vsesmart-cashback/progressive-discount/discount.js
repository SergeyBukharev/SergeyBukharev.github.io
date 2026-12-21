const $ = (id) => document.getElementById(id);
const money = (n) =>
  String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + '\u00a0' + dr.currency;
const levels = dr.thresholds,
  rates = dr.rates;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let value = dr.initial,
  lastRate = 0,
  celebrationTimer,
  celebratingRate = 0;
let activeAnimations = [];
const rings = [...document.querySelectorAll('[data-discount-ring]')];
const polar = (angle) => [
  50 + ds.arcR * Math.cos((angle * Math.PI) / 180),
  50 + ds.arcR * Math.sin((angle * Math.PI) / 180),
];
const arcPath = (start, end) => {
  const [x, y] = polar(start),
    [ex, ey] = polar(end);
  return 'M ' + x + ' ' + y + ' A ' + ds.arcR + ' ' + ds.arcR + ' 0 0 1 ' + ex + ' ' + ey;
};
for (const ring of rings) {
  const arcs = Array.from({ length: levels.length }, (_, i) => {
    const path = arcPath(
      df.arcStart + (i * 360) / levels.length + ds.arcGap / 2,
      df.arcStart + ((i + 1) * 360) / levels.length - ds.arcGap / 2,
    );
    return (
      '<path class="ring-base" d="' +
      path +
      '" pathLength="100"/><path class="ring-progress" d="' +
      path +
      '" pathLength="100"/>'
    );
  }).join('');
  const face =
    '<div class="discount-ring"><span class="ring-surface" aria-hidden="true"></span><svg viewBox="0 0 100 100" aria-hidden="true">' +
    arcs +
    '</svg><div class="ring-center"><strong>%</strong></div></div>';
  if (ring.id === 'heroRing') {
    const back =
      '<div class="coin-reward-face"><span class="coin-back-plate" aria-hidden="true"></span><div class="coin-saved"><small>' +
      translate('Экономия') +
      '</small><b id="coinSaving">0 ₽</b></div></div>';
    ring.innerHTML =
      '<div id="heroTilt" class="coin-tilt" aria-hidden="true"><div id="heroRotor" class="coin-turn"><div class="coin-face coin-face--front">' +
      face +
      '<span class="spec-window"><i></i></span></div><div class="coin-face coin-face--back">' +
      back +
      '<span class="spec-window"><i></i></span></div></div></div>';
  } else ring.innerHTML = face;
}
$('brandRing').innerHTML = mainSample();
function mainSample() {
  return $('heroRing').querySelector('.discount-ring').outerHTML;
}
$('brandTrack').innerHTML = levels.map(() => '<i></i>').join('');
function renderRing(ring, amount, rate) {
  ring.querySelectorAll('.ring-progress').forEach((arc, i) => {
    i %= levels.length;
    const fraction = Math.max(
      0,
      Math.min(1, (amount - (levels[i - 1] || 0)) / (levels[i] - (levels[i - 1] || 0))),
    );
    arc.style.strokeDasharray = fraction * 100 + ' 100';
    arc.style.opacity = fraction > 0 ? '1' : '0';
  });
  const center = ring.querySelector('.ring-center strong');
  center.textContent = rate + '%';
  ring.setAttribute(
    'aria-label',
    rate +
      '% ' +
      translate('Экономия') +
      ' ' +
      money((amount * rate) / 100) +
      '. ' +
      translate('Открыть подробности скидки'),
  );
}
/* One backing surface for the background, fixed-size points, and the bursts.
   The layer is decorative. The indicator and all interactions stay in the DOM. */
function createWaveScene(host, ring, motion) {
  let canvas = host.querySelector('canvas');
  const vGrid = `precision highp float;
attribute vec3 aCenter; // position and cached radial absorption
attribute vec4 aRim; // cached blur profile, geodesic arrival, periodic phase x/y
uniform vec2 uBox,uOrigin;
uniform vec4 uFronts[3];
uniform float uRimUnit;
uniform vec4 uRimClock[3]; // cos/sin and age envelope, calculated once per frame
uniform mediump float uSide,uDots;
varying mediump vec4 vColor;
vec4 pulse(float r,vec4 front){
  if(front.z<=0.0)return vec4(0.0);
  float x=(r-front.x)/front.y;
  if(abs(x)>5.0)return vec4(0.0);
  vec3 q=(vec3(x)+vec3(-.47,.56,1.52))/vec3(1.03,1.21,1.40);
  vec3 g=exp(-.5*q*q);
  return vec4((g.x-g.z)*5.8*min(1.0,30.0/front.y),g)*front.z;
}
// The optical wave packet turns into a traveling perimeter light.
// Compute the shape at vertices on the cached mesh, not per pixel.
vec4 rimPulse(vec4 front,vec4 clock){
  if(clock.z<=0.0 || aRim.x<=0.0)return vec4(0.0);
  float x=(front.x-aRim.y)/uRimUnit;
  float a=smoothstep(0.0,.30,x)*(1.0-smoothstep(.48,1.55,x));
  a*=clock.z;
  if(a<=0.0)return vec4(0.0);
  vec2 cs=clock.xy;
  vec2 phase=vec2(dot(aRim.zw,cs),dot(aRim.zw,vec2(-cs.y,cs.x)));
  float hue=radians(${df.rimHue.toFixed(3)}+${df.rimSweep.toFixed(3)}*(2.0*phase.x*phase.y));
  float L=${df.rimLightness.toFixed(5)}+${df.rimLRange.toFixed(5)}*phase.x;
  vec2 ab=(${df.rimChroma.toFixed(5)}+${df.rimCRange.toFixed(5)}*phase.y)*vec2(cos(hue),sin(hue));
  vec3 lms=vec3(L)+vec3(dot(ab,vec2(.39633778,.21580376)),dot(ab,vec2(-.10556135,-.06385417)),dot(ab,vec2(-.08948418,-1.29148555)));
  lms=lms*lms*lms;
  vec3 rgb=vec3(dot(lms,vec3(4.076742,-3.307712,.230970)),dot(lms,vec3(-1.268438,2.609757,-.341319)),dot(lms,vec3(-.004196,-.703419,1.707615)));
  rgb=clamp(rgb,0.0,1.0);
  vec3 color=mix(12.92*rgb,1.055*pow(rgb,vec3(.41666667))-.055,step(vec3(.0031308),rgb));
  return vec4(color*a,a);
}
void main(){
  vec2 dir=aCenter.xy-uOrigin;
  float r=length(dir);
  vec2 radial=dir/max(r,1.0);
  vec4 wave=pulse(r,uFronts[0])+pulse(r,uFronts[1])+pulse(r,uFronts[2]);
  float edge=aCenter.z;
  vec2 p=aCenter.xy;
  float offsetPx=wave.x/(1.0+.055*abs(wave.x))*edge;
  gl_PointSize=uSide;
  if(uDots>0.5){
    p+=radial*offsetPx;
    vColor=vec4(${glrgb(df.dotColor)},${df.dotOpacity.toFixed(4)});
  }else{
    vec2 q=(aCenter.xy-uOrigin)/uBox;
    float shade=smoothstep(.01,.94,length(q*vec2(1.16,1.08)));
    vec3 base=mix(vec3(${glrgb(df.canvasStops[0])}),vec3(${glrgb(df.canvasStops[1])}),shade);
    vec3 tint=base;
    if(wave.y+wave.z+wave.w>.0005){
      // Orthogonal direction gradients, continuously blended, no angular seams.
      float hue=.5+.5*dot(radial,vec2(.8,.6));
      float opal=.5+.5*dot(radial,vec2(-.6,.8));
      vec3 cool=mix(vec3(${glrgb(df.waveCrest[0])}),vec3(${glrgb(df.waveCrest[1])}),hue);
      vec3 pearl=mix(vec3(${glrgb(df.waveCrest[2])}),vec3(${glrgb(df.waveCrest[3])}),opal);
      float a=clamp(wave.y*.215+wave.z*.105,0.0,.32);
      vec3 c=mix(cool,pearl,.29+.25*clamp(wave.w,0.0,1.0));
      tint=mix(base,c,a);
      tint=mix(tint,vec3(1.0),clamp(wave.w*.16,0.0,.21));
    }
    if(aRim.x>.0001){
      vec4 light=rimPulse(uFronts[0],uRimClock[0])+rimPulse(uFronts[1],uRimClock[1])+rimPulse(uFronts[2],uRimClock[2]);
      if(light.a>0.0){
        float intensity=light.a/(1.0+.44*light.a)*aRim.x;
        tint=mix(tint,light.rgb/max(.0001,light.a),min(.70,intensity));
      }
    }
    vColor=vec4(tint,1.0);
  }
  gl_Position=vec4((p/uBox*2.0-1.0)*vec2(1.0,-1.0),0.0,1.0);
}
`,
    fGrid = `precision mediump float;
uniform mediump float uDots, uSide;
uniform float uPixelRatio;
varying mediump vec4 vColor;
void main(){
  if (uDots > .5) {
    float distPx = length(gl_PointCoord - .5)*uSide;
    float r = ${df.dotRadius.toFixed(4)}*uPixelRatio;
    float coverage = 1.0 - smoothstep(r-.58,r+.58,distPx);
    gl_FragColor = vec4(vColor.rgb,vColor.a*coverage);
  } else {
    gl_FragColor = vColor;
  }
}
`;
  const vSpark = `precision highp float;
attribute vec2 aCorner;
attribute vec4 aMotion; // angle, travel, tangential drift, gravity
attribute vec4 aClock;  // delay, flight duration, kind, size
attribute vec4 aTint;   // color, spin
uniform vec2 uBox, uOrigin;
uniform float uAge,uBase;
varying mediump vec2 vPoint;
varying mediump vec4 vInk;
varying mediump vec2 vFx;
void main(){
  float t = clamp((uAge - aClock.x)/aClock.y,0.0,1.0);
  float k = aClock.z;
  float spin = aTint.w;
  vec2 dir = vec2(cos(aMotion.x),sin(aMotion.x));
  vec2 side = vec2(-dir.y,dir.x);
  float path = (1.0-exp(-3.7*t))*1.02535;
  float drift = (1.0-cos(t*3.14159265))*.5;
  vec2 pos = dir * (uBase+aMotion.y*path) + side * aMotion.z*drift;
  vec2 vel = dir*(3.794*aMotion.y*exp(-3.7*t)) + side*(1.571*aMotion.z*sin(t*3.14159265));
  pos.y = pos.y*.91 + aMotion.w*t*t - 24.0*t;
  vel.y = vel.y*.91 + 2.0*aMotion.w*t - 24.0;
  float alpha = smoothstep(.0,.09,t)*(1.0-smoothstep(.48,1.0,t));
  float scale = (.44+.56*smoothstep(.0,.14,t))*(1.0-.77*smoothstep(.59,1.0,t));
  float angle = aMotion.x+spin*t;
  float sparkle = .5+.5*cos(13.8*t + aMotion.x*2.0);
  vec2 extent = vec2(aClock.w*scale);
  if(k<.5){
    extent *= .82+.32*sparkle;
    alpha *= .72+.28*sparkle;
  } else if(k<1.5){
    angle=atan(vel.y,vel.x);
    extent.x*=1.7-1.18*smoothstep(.1,.8,t);
    extent.y*=.28;
    alpha*=1.0-smoothstep(.55,.89,t);
  } else if(k<2.5){
    extent.x *= .24+.53*abs(cos(spin*1.7*t));
  }
  float c=cos(angle),s=sin(angle);
  pos+=mat2(c,s,-s,c)*(extent*aCorner);
  gl_Position=vec4(((uOrigin+pos)/uBox*2.0-1.0)*vec2(1.0,-1.0),0.0,1.0);
  vPoint=aCorner;
  vInk=vec4(aTint.xyz,alpha);
  vFx=vec2(k,sparkle);
}
`,
    fSpark = `precision mediump float;
varying mediump vec2 vPoint;
varying mediump vec4 vInk;
varying mediump vec2 vFx;
void main(){
  vec2 p = vPoint;
  float k = vFx.x, mask;
  if(k<.5){
    vec2 b=sqrt(abs(p));
    mask=1.0-smoothstep(.84,.95,b.x+b.y);
  }else if(k<1.5){
    float x=clamp(p.x,-.82,.73);
    float dist=length(vec2((p.x-x)*4.4,p.y));
    mask=1.0-smoothstep(.36,.67,dist);
  }else if(k<2.5){
    vec2 b=abs(p)-vec2(.40,.57);
    float sd=length(max(b,vec2(0.)))+min(max(b.x,b.y),0.);
    mask=1.0-smoothstep(.20,.35,sd);
  }else if(k<3.5){
    mask=1.0-smoothstep(.7,.94,abs(p.x)+abs(p.y));
  }else{
    mask=1.0-smoothstep(.48,.81,length(p));
  }
  gl_FragColor=vec4(vInk.rgb,vInk.a*mask);
}
`;
  const rimClock = new Float32Array(12);
  const fronts = new Float32Array(12),
    grid = [],
    pulses = [],
    volleys = [];
  const TAU = 2 * Math.PI,
    clamp = (x) => Math.max(0, Math.min(1, x));
  const ease = (x) => {
    x = clamp(x);
    return x * x * (3 - 2 * x);
  };
  let w = 1,
    h = 1,
    cx = 0,
    cy = 0,
    base = 90,
    ratio = 1,
    spacing = 13,
    engine,
    raf = 0,
    seed = 0,
    visible = true;
  // Rounded-rectangle arclength and boundary arrival times. All geometry
  // is calculated once on resize, never in the animation's frame loop.
  let rimGeometry = null,
    rimUnit = 100,
    reach = 500,
    farEdge = 300;
  function makeRimGeometry() {
    const rr = Math.min(df.rimRadius, Math.min(w, h) * 0.12);
    const A = w - 2 * rr,
      B = h - 2 * rr,
      Q = Math.PI * rr * 0.5,
      P = 2 * (A + B) + 4 * Q;
    const cap = (x, a) => Math.max(0, Math.min(a, x));
    const seeds = [
      [cap(cx - rr, A), Math.hypot(cx - (rr + cap(cx - rr, A)), cy)],
      [A + Q + cap(cy - rr, B), Math.hypot(w - cx, cy - (rr + cap(cy - rr, B)))],
      [2 * A + B + 2 * Q - cap(cx - rr, A), Math.hypot(cx - (rr + cap(cx - rr, A)), h - cy)],
      [2 * A + 2 * B + 3 * Q - cap(cy - rr, B), Math.hypot(cx, cy - (rr + cap(cy - rr, B)))],
    ];
    rimUnit = Math.max(90, Math.min(220, Math.min(w, h) * 0.43));
    const arcDist = (a, b) => {
      const k = Math.abs(a - b);
      return Math.min(k, P - k);
    };
    // Projection onto the nearest portion of the rounded contour.
    function sample(x, y, out, i = 0) {
      const right = x >= w * 0.5,
        bottom = y >= h * 0.5;
      const qx = Math.abs(x - w * 0.5) - (w * 0.5 - rr),
        qy = Math.abs(y - h * 0.5) - (h * 0.5 - rr);
      const d = -(Math.hypot(Math.max(0, qx), Math.max(0, qy)) + Math.min(Math.max(qx, qy), 0) - rr);
      out[i] = d;
      if (d > 86) {
        out[i + 1] = out[i + 2] = out[i + 3] = 0;
        return;
      }
      let s;
      if (qx > 0 && qy > 0) {
        const angle = Math.atan2(qy, qx);
        if (right && !bottom) s = A + rr * (Math.PI * 0.5 - angle);
        else if (right && bottom) s = A + Q + B + rr * angle;
        else if (!right && bottom) s = 2 * A + B + 2 * Q + rr * (Math.PI * 0.5 - angle);
        else s = 2 * A + 2 * B + 3 * Q + rr * angle;
      } else if (qx > qy) {
        s = right ? A + Q + cap(y - rr, B) : 2 * A + B + 3 * Q + B - cap(y - rr, B);
      } else {
        s = bottom ? 2 * A + B + 2 * Q - cap(x - rr, A) : cap(x - rr, A);
      }
      // A pulse reaching a side then travels in both directions around its
      // arclength. Continuous arrival at the corner joins the adjacent side.
      let arrival = Infinity;
      for (let j = 0; j < 4; j++)
        arrival = Math.min(arrival, seeds[j][1] + 0.86 * arcDist(s, seeds[j][0]));
      out[i + 1] = arrival;
      const phase = (s / P) * TAU;
      out[i + 2] = Math.cos(phase);
      out[i + 3] = Math.sin(phase);
    }
    // Leave enough travel for the last corner packet to extinguish.
    let maxArrival = 0;
    for (let j = 0; j < 120; j++) {
      let at = (P * j) / 120,
        v = Infinity;
      for (let k = 0; k < 4; k++) v = Math.min(v, seeds[k][1] + 0.86 * arcDist(at, seeds[k][0]));
      maxArrival = Math.max(maxArrival, v);
    }
    farEdge = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy));
    reach = Math.max(farEdge + 80, maxArrival + rimUnit * 1.65 + 25);
    return { sample };
  }
  // Convert the rounded boundary distance to two fixed optical weights
  // when the geometry changes. No per-frame Gaussian blur work for the rim.
  function meshRim(x, y, target, at) {
    rimGeometry.sample(x, y, target, at + 1);
    const d = target[at + 1],
      v = clamp(d / Math.max(44, Math.min(96, Math.min(w, h) * 0.19)));
    target[at] = v * v * v * (v * (v * 6 - 15) + 10);
    if (d > 86) {
      target[at + 1] = 0;
      return;
    }
    const q = Math.max(0, d);
    target[at + 1] =
      (0.61 * Math.exp(-0.5 * ((q - 3) / df.blurNear) ** 2) +
        0.32 * Math.exp(-0.5 * ((q - 8) / df.blurFar) ** 2)) *
      (1 - ease((q - 70) / 16));
  }
  const corners = [-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1];
  const inks = df.particles.map(rgbFloat),
    kinds = df.particleKinds;
  function burst(now) {
    const count = volleys.length < 3 ? kinds.length : volleys.length < 6 ? 12 : 6;
    const phase = (++seed * 2.39996323) % TAU;
    const items = [];
    const rand = (i) => {
      const s = Math.sin(i * 91.914 + seed * 33.77) * 15493.76;
      return s - Math.floor(s);
    };
    const sizeFactor = Math.min(1, w / 435);
    let length = 0;
    function emit(angle, dist, curve, gravity, delay, dur, kind, size, color, spin) {
      items.push([
        angle,
        dist,
        curve,
        gravity,
        delay,
        dur,
        kind,
        size,
        color[0],
        color[1],
        color[2],
        spin,
      ]);
      length = Math.max(length, delay + dur);
    }
    for (let i = 0; i < count; i++) {
      const kind = kinds[i],
        a = phase + (TAU * (i + 0.52 * (rand(i) - 0.5))) / count;
      const drift = (rand(i + 70) - 0.5) * 46;
      const edge = Math.min(cx, w - cx) - base - 13;
      const travel = Math.max(
        34,
        Math.min((74 + rand(i + 30) * 89) * sizeFactor, edge / Math.max(0.1, Math.abs(Math.cos(a)))),
      );
      const delay = i === 0 ? 0 : rand(i + 18) * 0.092;
      const duration = (kind === 1 ? 0.77 : 1.02) + rand(i + 90) * 0.3;
      const color = inks[kind === 0 ? i % 3 : (i * 5 + seed) % inks.length];
      const size = df.particleSize[kind] * (0.82 + 0.36 * rand(i + 36));
      const gravity = (31 + rand(i + 2) * 41) * sizeFactor;
      emit(
        a,
        travel,
        drift,
        gravity,
        delay,
        duration,
        kind,
        size,
        color,
        (i % 2 ? -1 : 1) * (0.65 + rand(i + 63) * 3.6),
      );
      // Small trailing embers unfold a little behind the leading comets.
      if (kind === 1 && i % 2 === 0 && count > 12) {
        emit(
          a - 0.072,
          travel * 0.82,
          drift - 9,
          gravity * 0.8,
          delay + 0.094,
          duration * 0.94,
          4,
          2.8,
          inks[2],
          0,
        );
        emit(
          a + 0.047,
          travel * 0.67,
          drift + 6,
          gravity * 0.92,
          delay + 0.13,
          duration * 0.96,
          4,
          2.1,
          color,
          0,
        );
      }
    }
    const b = { start: now, life: length, items, buffer: null };
    engine.prepare(b);
    volleys.push(b);
  }
  function makeGL(gl) {
    function program(vs, fs, attrs, names) {
      const p = gl.createProgram();
      for (const [type, source] of [
        [gl.VERTEX_SHADER, vs],
        [gl.FRAGMENT_SHADER, fs],
      ]) {
        const s = gl.createShader(type);
        gl.shaderSource(s, source);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
        gl.attachShader(p, s);
        gl.deleteShader(s);
      }
      attrs.forEach((key, i) => gl.bindAttribLocation(p, i, key));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
      const u = { p };
      for (const key of names) u[key] = gl.getUniformLocation(p, 'u' + key);
      return u;
    }
    const field = program(
      vGrid,
      fGrid,
      ['aCenter', 'aRim'],
      ['Box', 'Origin', 'Fronts[0]', 'Side', 'PixelRatio', 'Dots', 'RimUnit', 'RimClock[0]'],
    );
    const spark = program(
      vSpark,
      fSpark,
      ['aCorner', 'aMotion', 'aClock', 'aTint'],
      ['Box', 'Origin', 'Age', 'Base'],
    );
    const mesh = gl.createBuffer(),
      dots = gl.createBuffer(),
      recycled = [];
    let verts = 0;
    function upload(buffer, array) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, array, gl.STATIC_DRAW);
    }
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.DITHER);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    return {
      resize() {
        gl.viewport(0, 0, canvas.width, canvas.height);
        // Cached mesh: one position and four contour attributes per vertex.
        // Most of the viewport uses the six-CSS-pixel grid; only the edge
        // band carries active contour data. No textures or full-screen blur.
        const cols = Math.ceil(w / 6),
          rows = Math.ceil(h / 6);
        const xy = new Float32Array(rows * (cols + 1) * 14);
        let n = 0;
        function vertex(x, y) {
          xy[n] = x;
          xy[n + 1] = y;
          meshRim(x, y, xy, n + 2);
          n += 7;
        }
        for (let row = 0; row < rows; row++) {
          for (let j = 0; j <= cols; j++) {
            const x = ((row % 2 ? cols - j : j) * w) / cols;
            vertex(x, (row * h) / rows);
            vertex(x, ((row + 1) * h) / rows);
          }
        }
        verts = n / 7;
        const dp = new Float32Array((grid.length / 2) * 7);
        for (let k = 0; k < grid.length; k += 2) {
          const i = (k / 2) * 7;
          dp[i] = grid[k];
          dp[i + 1] = grid[k + 1];
          meshRim(dp[i], dp[i + 1], dp, i + 2);
        }
        upload(mesh, xy);
        upload(dots, dp);
      },
      prepare(b) {
        const data = new Float32Array(b.items.length * 6 * 14);
        let ptr = 0;
        for (const values of b.items) {
          for (let k = 0; k < 12; k += 2) {
            data[ptr++] = corners[k];
            data[ptr++] = corners[k + 1];
            data.set(values, ptr);
            ptr += 12;
          }
        }
        b.buffer = recycled.pop() || gl.createBuffer();
        upload(b.buffer, data);
      },
      retire(b) {
        if (!b.buffer) return;
        if (recycled.length < 4) recycled.push(b.buffer);
        else gl.deleteBuffer(b.buffer);
        b.buffer = null;
      },
      render(now) {
        gl.disable(gl.BLEND);
        gl.useProgram(field.p);
        gl.uniform2f(field.Box, w, h);
        gl.uniform2f(field.Origin, cx, cy);
        gl.uniform4fv(field['Fronts[0]'], fronts);
        gl.uniform1f(field.PixelRatio, ratio);
        gl.uniform1f(field.RimUnit, rimUnit);
        gl.uniform4fv(field['RimClock[0]'], rimClock);
        gl.uniform1f(field.Side, Math.ceil(1.86 * ratio + 2));
        gl.uniform1f(field.Dots, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
        gl.enableVertexAttribArray(0);
        gl.enableVertexAttribArray(1);
        gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
        gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, verts);
        gl.enable(gl.BLEND);
        gl.uniform1f(field.Dots, 1);
        gl.bindBuffer(gl.ARRAY_BUFFER, dots);
        gl.enableVertexAttribArray(1);
        gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
        gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12);
        gl.drawArrays(gl.POINTS, 0, grid.length / 2);
        gl.disableVertexAttribArray(1);
        if (!volleys.length) return;
        gl.useProgram(spark.p);
        gl.uniform2f(spark.Box, w, h);
        gl.uniform2f(spark.Origin, cx, cy);
        gl.uniform1f(spark.Base, base * 0.94);
        for (let i = 1; i <= 3; i++) gl.enableVertexAttribArray(i);
        for (const b of volleys) {
          gl.uniform1f(spark.Age, Math.max(0, (now - b.start) / 1000));
          gl.bindBuffer(gl.ARRAY_BUFFER, b.buffer);
          for (let i = 0; i < 4; i++)
            gl.vertexAttribPointer(i, i === 0 ? 2 : 4, gl.FLOAT, false, 56, [0, 8, 24, 40][i]);
          gl.drawArrays(gl.TRIANGLES, 0, b.items.length * 6);
        }
        for (let i = 1; i <= 3; i++) gl.disableVertexAttribArray(i);
      },
    };
  }
  // No WebGL or lost context: the same single grid, with CPU displacement.
  function make2D(g) {
    const [nearColor, farColor] = df.waveCrest.map(rgbChannels);
    const bell = (x) => Math.exp(-0.5 * x * x);
    function absorption(x, y) {
      const rr = Math.min(df.rimRadius, Math.min(w, h) * 0.12);
      const qx = Math.abs(x - w * 0.5) - (w * 0.5 - rr),
        qy = Math.abs(y - h * 0.5) - (h * 0.5 - rr);
      const dist = -(Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rr);
      const v = clamp(dist / Math.max(44, Math.min(96, Math.min(w, h) * 0.19)));
      return v * v * v * (v * (v * 6 - 15) + 10);
    }
    let rimLayer = null,
      rimCtx = null,
      rimImage = null,
      rimPixels = [],
      dotAbsorption = [];
    // Same OKLCH path as the vertex shader, cached once for Canvas 2D.
    const haloLUT = Array.from({ length: 1024 }, (_, i) => {
      const theta = (i * TAU) / 1024,
        u = Math.cos(theta),
        v = Math.sin(theta);
      const H = ((df.rimHue + 2 * df.rimSweep * u * v) * Math.PI) / 180,
        C = df.rimChroma + df.rimCRange * v,
        L = df.rimLightness + df.rimLRange * u;
      const a = C * Math.cos(H),
        b = C * Math.sin(H);
      const l = (L + 0.39633778 * a + 0.21580376 * b) ** 3,
        m = (L - 0.10556135 * a - 0.06385417 * b) ** 3,
        s = (L - 0.08948418 * a - 1.29148555 * b) ** 3;
      return [
        4.076742 * l - 3.307712 * m + 0.23097 * s,
        -1.268438 * l + 2.609757 * m - 0.341319 * s,
        -0.004196 * l - 0.703419 * m + 1.707615 * s,
      ].map((x) => clamp(x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055));
    });
    function cacheRim() {
      rimLayer = document.createElement('canvas');
      rimLayer.width = Math.max(2, Math.ceil(w / 5));
      rimLayer.height = Math.max(2, Math.ceil(h / 5));
      rimCtx = rimLayer.getContext('2d');
      if (!rimCtx) return;
      rimImage = rimCtx.createImageData(rimLayer.width, rimLayer.height);
      rimPixels = [];
      const g = new Float32Array(4);
      for (let y = 0; y < rimLayer.height; y++)
        for (let x = 0; x < rimLayer.width; x++) {
          rimGeometry.sample((x / (rimLayer.width - 1)) * w, (y / (rimLayer.height - 1)) * h, g);
          if (g[0] > 86) continue;
          const d = Math.max(0, g[0]),
            finish = 1 - ease((d - 70) / 16);
          const fall = (0.61 * bell((d - 3) / df.blurNear) + 0.32 * bell((d - 8) / df.blurFar)) * finish;
          rimPixels.push([
            (y * rimLayer.width + x) * 4,
            g[1],
            (Math.atan2(g[3], g[2]) * 1024) / TAU,
            0,
            fall,
          ]);
        }
      dotAbsorption = new Float32Array(grid.length / 2);
      for (let j = 0; j < grid.length; j += 2) dotAbsorption[j / 2] = absorption(grid[j], grid[j + 1]);
    }
    function drawRim() {
      if (!rimCtx || !rimImage) return;
      const data = rimImage.data;
      data.fill(0);
      // Precompute temporal values for all live pulses once per frame.
      const live = [];
      for (let m = 0; m < 12; m += 4) {
        const t = fronts[m + 3];
        if (t <= 0) continue;
        const angle = t * df.rimSpeed;
        live.push([
          fronts[m],
          (m === 0 ? 1 : m === 4 ? 0.6 : 0.32) * (1 - ease((t - 0.82) / 0.18)),
          (angle * 1024) / TAU,
        ]);
      }
      if (!live.length) return;
      for (const px of rimPixels) {
        let a = 0,
          r = 0,
          green = 0,
          b = 0;
        for (const q of live) {
          const x = (q[0] - px[1]) / rimUnit;
          const alpha = ease(x / 0.3) * (1 - ease((x - 0.48) / 1.07)) * q[1];
          if (alpha < 0.001) continue;
          const rgb = haloLUT[Math.round(px[2] - q[2]) & 1023];
          r += alpha * rgb[0];
          green += alpha * rgb[1];
          b += alpha * rgb[2];
          a += alpha;
        }
        if (!a) continue;
        const i = px[0];
        data[i] = Math.round((r / a) * 255);
        data[i + 1] = Math.round((green / a) * 255);
        data[i + 2] = Math.round((b / a) * 255);
        data[i + 3] = Math.round(255 * Math.min(0.7, (a / (1 + 0.44 * a)) * px[4]));
      }
      rimCtx.putImageData(rimImage, 0, 0);
      g.drawImage(rimLayer, 0, 0, w, h);
    }
    function drawSpark(s, age) {
      const [a, dist, bend, gravity, delay, dur, k, size, r, green, b, spin] = s;
      const t = (age - delay) / dur;
      if (t < 0 || t >= 1) return;
      const radius = base * 0.94 + dist * (1 - Math.exp(-3.7 * t)) * 1.02535;
      const drift = bend * (1 - Math.cos(t * Math.PI)) * 0.5;
      const x = cx + Math.cos(a) * radius - Math.sin(a) * drift;
      const y = cy + (Math.sin(a) * radius + Math.cos(a) * drift) * 0.91 + gravity * t * t - 24 * t;
      let scale = size * (0.44 + 0.56 * ease(t / 0.14)) * (1 - 0.77 * ease((t - 0.59) / 0.41));
      const sparkle = 0.5 + 0.5 * Math.cos(13.8 * t + a * 2);
      const ink =
        'rgb(' + Math.round(r * 255) + ',' + Math.round(green * 255) + ',' + Math.round(b * 255) + ')';
      g.save();
      g.translate(x, y);
      g.rotate(a + spin * t * (k === 1 ? 0.045 : 1));
      g.globalAlpha = ease(t / 0.09) * (1 - ease((t - 0.48) / 0.52));
      g.fillStyle = ink;
      g.strokeStyle = ink;
      if (k === 0) {
        scale *= 0.82 + 0.32 * sparkle;
        g.globalAlpha *= 0.72 + 0.28 * sparkle;
        g.beginPath();
        g.moveTo(0, -scale * 0.76);
        for (let j = 0; j < 4; j++) {
          g.quadraticCurveTo(0.13 * scale, -0.13 * scale, 0.76 * scale, 0);
          g.rotate(Math.PI * 0.5);
        }
        g.closePath();
        g.fill();
      } else if (k === 1) {
        const half = scale * (1.7 - 1.18 * ease((t - 0.1) / 0.7));
        g.globalAlpha *= 1 - ease((t - 0.55) / 0.34);
        g.beginPath();
        g.lineWidth = scale * 0.29;
        g.lineCap = 'round';
        g.moveTo(-0.82 * half, 0);
        g.lineTo(0.73 * half, 0);
        g.stroke();
      } else if (k === 2) {
        g.scale(0.25 + 0.55 * Math.abs(Math.cos(spin * 1.7 * t)), 1);
        g.fillRect(-scale * 0.59, -scale * 0.85, scale * 1.18, scale * 1.7);
      } else if (k === 3) {
        g.rotate(0.7854);
        g.fillRect(-scale * 0.58, -scale * 0.58, scale * 1.16, scale * 1.16);
      } else {
        g.beginPath();
        g.arc(0, 0, scale * 0.65, 0, TAU);
        g.fill();
      }
      g.restore();
    }
    return {
      resize() {
        g.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
        cacheRim();
      },
      prepare() {},
      retire() {},
      render(now) {
        g.clearRect(0, 0, w, h);
        let active = false;
        for (let m = 0; m < 12; m += 4) {
          const r = fronts[m],
            sigma = fronts[m + 1],
            a = fronts[m + 2];
          if (!a) continue;
          active = true;
          const span = r + sigma * 5;
          const wash = g.createRadialGradient(cx, cy, 0, cx, cy, span);
          for (let j = 0; j <= 64; j++) {
            const x = ((j / 64) * span - r) / sigma;
            const front = bell((x - 0.47) / 1.03),
              mid = bell((x + 0.56) / 1.21),
              tail = bell((x + 1.52) / 1.4);
            const alpha = Math.min(0.34, (0.235 * front + 0.105 * mid) * a);
            const hue = tail / (0.15 + front + mid + tail);
            const rgb = nearColor.map((x, k) => Math.round(x + (farColor[k] - x) * hue));
            wash.addColorStop(j / 64, 'rgba(' + rgb.join(',') + ',' + alpha + ')');
          }
          g.fillStyle = wash;
          g.fillRect(cx - span, cy - span, span * 2, span * 2);
        }
        if (active || fronts[3] > 0 || fronts[7] > 0 || fronts[11] > 0) drawRim();
        g.fillStyle = 'rgba(' + rgbChannels(df.dotColor).join(',') + ',' + df.dotOpacity + ')';
        g.beginPath();
        for (let j = 0; j < grid.length; j += 2) {
          let x = grid[j],
            y = grid[j + 1];
          const dx = x - cx,
            dy = y - cy,
            r = Math.sqrt(dx * dx + dy * dy) || 1;
          let shift = 0;
          for (let m = 0; m < 12; m += 4) {
            if (!fronts[m + 2]) continue;
            const s = fronts[m + 1],
              u = (r - fronts[m]) / s;
            if (Math.abs(u) > 5) continue;
            shift +=
              (bell((u - 0.47) / 1.03) - bell((u + 1.52) / 1.4)) *
              5.8 *
              Math.min(1, 30 / s) *
              fronts[m + 2];
          }
          const delta = ((shift / (1 + 0.055 * Math.abs(shift))) * (dotAbsorption[j / 2] || 0)) / r;
          x += dx * delta;
          y += dy * delta;
          g.moveTo(x + df.dotRadius, y);
          g.arc(x, y, df.dotRadius, 0, TAU);
        }
        g.fill();
        for (const b of volleys) for (const s of b.items) drawSpark(s, (now - b.start) / 1000);
      },
    };
  }
  function useFallback() {
    const replacement = canvas.cloneNode(false);
    canvas.replaceWith(replacement);
    canvas = replacement;
    const ctx = canvas.getContext('2d');
    engine = ctx ? make2D(ctx) : null;
    if (!ctx) {
      pulses.length = 0;
      volleys.length = 0;
    }
    host.dataset.renderer = ctx ? 'canvas2d' : 'static';
    if (!ctx) {
      canvas.hidden = true;
      return;
    }
    engine.resize();
    render(performance.now());
  }
  function initialize() {
    try {
      const gl = canvas.getContext('webgl', {
        alpha: false,
        depth: false,
        stencil: false,
        antialias: false,
        premultipliedAlpha: false,
        preserveDrawingBuffer: false,
        powerPreference: 'low-power',
      });
      if (!gl) return useFallback();
      engine = makeGL(gl);
      host.dataset.renderer = 'webgl';
      canvas.addEventListener(
        'webglcontextlost',
        (event) => {
          event.preventDefault();
          if (event.target === canvas) useFallback();
        },
        { once: true },
      );
    } catch (error) {
      console.warn('WebGL effect unavailable', error);
      useFallback();
    }
  }
  let lastLayout = '';
  function measure() {
    const rect = canvas.getBoundingClientRect(),
      onScreen = ring.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const newW = rect.width,
      newH = rect.height,
      newX = onScreen.left - rect.left + onScreen.width * 0.5,
      newY = onScreen.top - rect.top + onScreen.height * 0.5,
      newBase = onScreen.width * 0.5;
    const nextRatio = Math.min(
      window.devicePixelRatio || 1,
      df.pixelRatio,
      Math.sqrt(df.pixelBudget / (newW * newH)),
    );
    const layout = [newW, newH, newX, newY, newBase, nextRatio]
      .map((x) => Math.round(x * 1000))
      .join(',');
    if (layout === lastLayout) return;
    lastLayout = layout;
    w = newW;
    h = newH;
    cx = newX;
    cy = newY;
    base = newBase;
    spacing = w < df.gridBreakpoint ? df.gridSmall : df.grid;
    ratio = nextRatio;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    rimGeometry = makeRimGeometry();
    // Align the resting grid with the indicator and keep subpixel motion smooth.
    const x0 = cx - Math.ceil(cx / spacing) * spacing;
    const y0 = cy - Math.ceil(cy / spacing) * spacing;
    grid.length = 0;
    for (let y = y0; y <= h + spacing; y += spacing)
      for (let x = x0; x <= w + spacing; x += spacing) grid.push(x, y);
    if (engine) {
      engine.resize();
      render(performance.now());
    }
  }
  function render(now) {
    fronts.fill(0);
    rimClock.fill(0);
    for (let i = pulses.length - 1; i >= 0; i--) {
      const wave = pulses[i];
      const t = clamp((now - wave.start) / wave.life);
      if (t >= 1) {
        pulses.splice(i, 1);
        continue;
      }
      const travel = 1 - Math.pow(1 - t, 1.16);
      wave.radius = wave.inward
        ? base * 0.65 + 100 * (1 - travel)
        : base * 0.78 + (reach - base * 0.78) * travel;
      wave.sigma = 26 + 34 * t + 86 * t * t;
      wave.fade = wave.inward
        ? ease(t / 0.075) * (1 - ease((t - 0.17) / 0.66)) * 0.32
        : ease(t / 0.075) *
          (1 - ease((wave.radius - farEdge) / Math.max(80, reach - farEdge - 45))) *
          0.94;
      wave.edgeTime = wave.inward ? -1 : Math.max(0.0001, t);
    }
    for (let i = 0; i < pulses.length; i++) {
      const wave = pulses[pulses.length - 1 - i];
      fronts[i * 4] = wave.radius;
      fronts[i * 4 + 1] = wave.sigma;
      fronts[i * 4 + 2] = wave.fade * (i === 0 ? 1 : i === 1 ? 0.49 : 0.24);
      fronts[i * 4 + 3] = wave.edgeTime;
      const at = i * 4,
        t = wave.edgeTime;
      if (t > 0) {
        rimClock[at] = Math.cos(t * df.rimSpeed);
        rimClock[at + 1] = Math.sin(t * df.rimSpeed);
        rimClock[at + 2] = (i === 0 ? 1 : i === 1 ? 0.6 : 0.32) * (1 - ease((t - 0.82) / 0.18));
      }
    }
    for (let i = volleys.length - 1; i >= 0; i--) {
      const b = volleys[i];
      if ((now - b.start) * 0.001 >= b.life) {
        engine.retire(b);
        volleys.splice(i, 1);
      }
    }
    engine.render(now);
    if ((pulses.length || volleys.length) && !raf && visible && !document.hidden)
      raf = requestAnimationFrame(frame);
  }
  function frame(now) {
    raf = 0;
    if (engine && visible && !document.hidden) render(now);
  }
  function clear() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (engine) for (const b of volleys) engine.retire(b);
    pulses.length = 0;
    volleys.length = 0;
    if (engine) render(performance.now());
  }
  function fire(inward = false) {
    if (!engine || motion.matches || !visible || document.hidden) return;
    const now = performance.now();
    if (pulses.length >= 3) pulses.shift();
    pulses.push({ start: now, life: inward ? dm.resetWave : dm.wave, inward });
    if (!inward) burst(now);
    if (!raf) raf = requestAnimationFrame(frame);
  }
  measure();
  initialize();
  if (engine) {
    engine.resize();
    render(performance.now());
  }
  if (typeof ResizeObserver !== 'undefined') {
    const sizeObserver = new ResizeObserver(measure);
    sizeObserver.observe(host);
    sizeObserver.observe(ring);
  } else window.addEventListener('resize', measure, { passive: true });
  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && engine) render(performance.now());
    });
    observer.observe(host);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clear();
    else if (engine) render(performance.now());
  });
  return {
    fire,
    clear,
    show() {
      visible = true;
    },
  };
}

function play(element, frames, options) {
  if (reducedMotion.matches || !element || !element.animate) return;
  activeAnimations.push(element.animate(frames, options));
}
// Damped spring: exactly matches the resting transform at both ends.
// Prepared once per size, not recalculated during a celebration.
const springProfiles = [1, 0.65].map((strength) =>
  Array.from({ length: 25 }, (_, i) => {
    const t = i / 24,
      impulse = i === 0 || i === 24 ? 0 : Math.exp(-5.3 * t) * Math.sin(13.7 * t);
    return {
      offset: t,
      transform: 'scale(' + (1 + df.springAmplitude * strength * impulse).toFixed(5) + ')',
    };
  }),
);
const surfaceFrames = [
  { offset: 0, transform: 'rotate(0deg) scale(1,1)' },
  {
    offset: 0.16,
    transform: 'rotate(-13deg) scale(' + (1 + df.plateStretch) + ',' + (1 - df.plateStretch) + ')',
  },
  { offset: 0.39, transform: 'rotate(24deg) scale(.97,1.045)' },
  { offset: 0.64, transform: 'rotate(53deg) scale(1.015,.994)' },
  { offset: 1, transform: 'rotate(78deg) scale(1,1)' },
];
function spring(ring) {
  const small = ring.classList.contains('small');
  play(ring.querySelector('.discount-ring'), springProfiles[small ? 1 : 0], {
    duration: dm.bounce,
    easing: 'linear',
  });
  // The plate alone morphs; percentage text and arcs retain their circular shape.
  play(ring.querySelector('.ring-surface'), surfaceFrames, {
    duration: dm.surface,
    easing: 'cubic-bezier(.25,.65,.25,1)',
  });
}

const mainRing = $('heroRing');
const heroRotor = $('heroRotor');
const variantButtons = [$('variant1'), $('variant2')];
// V2: a critically gentle, lightly underdamped spring sampled once.
const aliasNumber = (key) => {
  const [g, k] = discountTokens.alias[key].split('/');
  return discountTokens[g][k];
};
const coinLeg = aliasNumber('coin/halfTurn'),
  coinHold = aliasNumber('coin/hold'),
  coinDuration = coinLeg * 2 + coinHold;
const coinReveal = dm.countDelay,
  coinReturn = coinLeg + coinHold;
const springDamping = dm.damping,
  springFrequency = dm.frequency,
  springWD = springFrequency * Math.sqrt(1 - springDamping * springDamping);
function coinSpring(t) {
  const response = (x) =>
    1 -
    Math.exp(-springDamping * springFrequency * x) *
      (Math.cos(springWD * x) + ((springDamping * springFrequency) / springWD) * Math.sin(springWD * x));
  return response(t) + (1 - response(1)) * t * t * (3 - 2 * t);
}
const coinFrames = [];
for (const leg of [0, 1]) {
  const start = leg === 0 ? 0 : coinReturn;
  for (let i = 0; i <= 36; i++) {
    const t = i / 36,
      angle = leg * 180 + 180 * coinSpring(t);
    coinFrames.push({
      offset: (start + t * coinLeg) / coinDuration,
      transform: 'rotateY(' + angle.toFixed(4) + 'deg)',
    });
  }
}
let visualVariant = 2,
  coinAnimation = null,
  coinStaticTimer = 0;
let coinTarget = 0,
  coinShown = 0,
  coinCountRAF = 0,
  coinRevealTimer = 0;
const coinMoney = $('coinSaving');
function paintCoinSaving(n) {
  coinShown = n;
  const display = money(n);
  if (coinMoney.textContent !== display) coinMoney.textContent = display;
}
function stopCoinCount() {
  if (coinCountRAF) cancelAnimationFrame(coinCountRAF);
  coinCountRAF = 0;
}
function startCoinCount() {
  stopCoinCount();
  // Set the font size once for the whole transition.
  coinMoney.classList.toggle('long-saving', money(Math.max(coinShown, coinTarget)).length > 6);
  if (coinShown === coinTarget || reducedMotion.matches) {
    paintCoinSaving(coinTarget);
    return;
  }
  const from = coinShown,
    to = coinTarget,
    started = performance.now();
  const elapsed = coinAnimation ? Number(coinAnimation.currentTime) || 0 : 0;
  const naturalDuration = Math.min(
    dm.countMax,
    dm.countBase + dm.countSpeed * Math.sqrt(Math.abs(to - from)),
  );
  const duration = Math.min(naturalDuration, Math.max(180, coinReturn - elapsed));
  function frame(now) {
    const t = Math.max(0, Math.min(1, (now - started) / duration));
    const eased = t * t * (3 - 2 * t);
    paintCoinSaving(t === 1 ? to : from + (to - from) * eased);
    if (t < 1) coinCountRAF = requestAnimationFrame(frame);
    else {
      coinCountRAF = 0;
      coinMoney.classList.toggle('long-saving', money(to).length > 6);
    }
  }
  coinCountRAF = requestAnimationFrame(frame);
}
function setCoinSavings(n, animate) {
  const changed = n !== coinTarget;
  coinTarget = n;
  if (!animate || !n || visualVariant !== 2 || reducedMotion.matches) {
    stopCoinCount();
    paintCoinSaving(n);
    coinMoney.classList.toggle('long-saving', money(n).length > 6);
    return;
  }
  const elapsed = coinAnimation ? Number(coinAnimation.currentTime) || 0 : 0;
  if (changed && coinAnimation && elapsed >= coinReveal && elapsed < coinReturn) startCoinCount();
}
// Explicitly mask the entire front (including the SVG and glass) while the reward faces the viewer.
let frontMask = null;
function finishCoin() {
  if (frontMask) {
    frontMask.cancel();
    frontMask = null;
  }
  clearTimeout(coinRevealTimer);
  coinRevealTimer = 0;
  clearTimeout(coinStaticTimer);
  coinStaticTimer = 0;
  mainRing.removeAttribute('data-static-back');
  mainRing.classList.remove('is-turning');
  stopCoinCount();
  paintCoinSaving(coinTarget);
  coinMoney.classList.toggle('long-saving', money(coinTarget).length > 6);
}
function stopCoin() {
  if (coinAnimation) {
    const previous = coinAnimation;
    coinAnimation = null;
    previous.cancel();
  }
  finishCoin();
}
function rotateCoin() {
  if (visualVariant !== 2 || lastRate <= 0 || coinAnimation || coinStaticTimer) return;
  if (reducedMotion.matches || !heroRotor.animate) {
    paintCoinSaving(coinTarget);
    coinMoney.classList.toggle('long-saving', money(coinTarget).length > 6);
    mainRing.dataset.staticBack = 'true';
    coinStaticTimer = setTimeout(finishCoin, coinHold);
    return;
  }
  mainRing.classList.add('is-turning');
  const animation = heroRotor.animate(coinFrames, {
    duration: coinDuration,
    fill: 'none',
    easing: 'linear',
  });
  coinAnimation = animation;
  frontMask = heroRotor.querySelector('.coin-face--front').animate(
    [
      { offset: 0, opacity: 1 },
      { offset: 0.072, opacity: 1 },
      { offset: 0.073, opacity: 0 },
      { offset: 0.716, opacity: 0 },
      { offset: 0.717, opacity: 1 },
      { offset: 1, opacity: 1 },
    ],
    { duration: coinDuration, easing: 'linear' },
  );
  coinRevealTimer = setTimeout(() => {
    coinRevealTimer = 0;
    if (coinAnimation === animation) startCoinCount();
  }, coinReveal);
  animation.onfinish = () => {
    if (coinAnimation !== animation) return;
    coinAnimation = null;
    finishCoin();
  };
  animation.oncancel = () => {
    if (coinAnimation === animation) {
      coinAnimation = null;
      finishCoin();
    }
  };
}
function chooseVariant(next) {
  if (visualVariant === next) return;
  stopCoin();
  visualVariant = next;
  $('heroVariants').dataset.variant = String(next);
  variantButtons.forEach((b, i) => b.setAttribute('aria-pressed', String(next === i + 1)));
  // Selecting a variant never triggers a celebration; the next threshold does.
  setCoinSavings(coinTarget, false);
}
variantButtons.forEach((b, i) => {
  b.addEventListener('click', () => chooseVariant(i + 1));
  b.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const next = e.key === 'Home' ? 1 : e.key === 'End' ? 2 : 3 - visualVariant;
    chooseVariant(next);
    variantButtons[next - 1].focus({ preventScroll: true });
  });
});

// Separate tilt layer: pointer motion never competes with the flip transform.
const heroTilt = $('heroTilt'),
  glints = mainRing.querySelectorAll('.spec-window i');
let tiltRAF = 0,
  tiltLast = 0,
  tiltBox = null,
  tiltX = 0,
  tiltY = 0,
  tiltZ = 0,
  targetX = 0,
  targetY = 0,
  targetZ = 0;
function tiltFrame(now) {
  const dt = tiltLast ? Math.min(48, now - tiltLast) : 16.67;
  tiltLast = now;
  const k = 1 - Math.exp(-dt / dm.tiltResponse);
  tiltX += (targetX - tiltX) * k;
  tiltY += (targetY - tiltY) * k;
  tiltZ += (targetZ - tiltZ) * k;
  const near = Math.abs(targetX - tiltX) + Math.abs(targetY - tiltY) + Math.abs(targetZ - tiltZ) < 0.035;
  if (near) {
    tiltX = targetX;
    tiltY = targetY;
    tiltZ = targetZ;
  }
  heroTilt.style.transform =
    tiltX || tiltY || tiltZ
      ? 'rotateX(' +
        tiltX.toFixed(3) +
        'deg) rotateY(' +
        tiltY.toFixed(3) +
        'deg) translateZ(' +
        tiltZ.toFixed(3) +
        'px)'
      : '';
  const light =
    'translate3d(' +
    ((tiltY * df.shineTravel) / df.tilt).toFixed(2) +
    '%,' +
    ((-tiltX * df.shineTravel) / df.tilt).toFixed(2) +
    '%,0) scaleY(' +
    df.shineRatio +
    ') rotate(' +
    df.glareAngle +
    'deg)';
  for (const spot of glints) spot.style.transform = light;
  if (near) {
    tiltRAF = 0;
    tiltLast = 0;
  } else tiltRAF = requestAnimationFrame(tiltFrame);
}
function scheduleTilt() {
  if (!tiltRAF) tiltRAF = requestAnimationFrame(tiltFrame);
}
function moveTilt(e) {
  if (reducedMotion.matches || e.pointerType !== 'mouse') return;
  mainRing.classList.add('has-light');
  if (!tiltBox) tiltBox = mainRing.getBoundingClientRect();
  if (!tiltBox.width || !tiltBox.height) return;
  const x = Math.max(-1, Math.min(1, (2 * (e.clientX - tiltBox.left)) / tiltBox.width - 1));
  const y = Math.max(-1, Math.min(1, (2 * (e.clientY - tiltBox.top)) / tiltBox.height - 1));
  targetX = -y * df.tilt;
  targetY = x * df.tilt;
  targetZ = df.lift;
  scheduleTilt();
}
function resetTilt(immediate = false) {
  mainRing.classList.remove('has-light');
  tiltBox = null;
  targetX = targetY = targetZ = 0;
  if (immediate || reducedMotion.matches) {
    if (tiltRAF) cancelAnimationFrame(tiltRAF);
    tiltRAF = tiltLast = tiltX = tiltY = tiltZ = 0;
    heroTilt.style.removeProperty('transform');
  } else if (tiltRAF || tiltX || tiltY || tiltZ) scheduleTilt();
}
mainRing.addEventListener('pointerenter', moveTilt, { passive: true });
mainRing.addEventListener('pointermove', moveTilt, { passive: true });
mainRing.addEventListener('pointerleave', () => resetTilt(), { passive: true });
mainRing.addEventListener('pointercancel', () => resetTilt(), { passive: true });
window.addEventListener(
  'resize',
  () => {
    tiltBox = null;
  },
  { passive: true },
);
window.addEventListener(
  'scroll',
  () => {
    tiltBox = null;
  },
  { passive: true },
);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) resetTilt(true);
});
const scene = createWaveScene($('motionStage'), mainRing, reducedMotion);
function clearCelebration() {
  clearTimeout(celebrationTimer);
  celebratingRate = 0;
  activeAnimations.forEach((animation) => animation.cancel());
  activeAnimations = [];
}
// One impact per newly crossed threshold. Transform only the live tile.
const gentleRewardSpring = Array.from({ length: 41 }, (_, i) => {
  const t = i / 40;
  const x = i === 0 || i === 40 ? 0 : Math.exp(-5.8 * t) * Math.sin(2 * Math.PI * 1.65 * t);
  return {
    offset: t,
    transform: `scale(${1 - 0.018 * x},${1 - df.rewardStretch * x}) translateY(${1.2 * x}px)`,
  };
});
function impact(rate) {
  if (reducedMotion.matches) return;
  const open = $('discountSheet').classList.contains('is-open');
  const tile = $(open ? 'sheetReward' : 'reward');
  const label = $(open ? 'sheetRate' : 'currentRate');
  const segment = $(open ? 'sheetTrack' : 'track').children[rates.indexOf(rate)];
  play(tile, gentleRewardSpring, { duration: dm.impact, easing: 'linear' });
  play(
    label,
    [
      { opacity: 0.82, transform: 'scale(.96)' },
      { offset: 0.42, opacity: 1, transform: 'scale(1.045)' },
      { opacity: 1, transform: 'scale(1)' },
    ],
    { duration: dm.emphasis, easing: dm.curve },
  );
  play(
    segment,
    [
      { transform: 'scaleY(1)' },
      { offset: 0.38, transform: 'scaleY(1.14)' },
      { transform: 'scaleY(1)' },
    ],
    { duration: dm.emphasis, easing: dm.curve },
  );
}
function renderCopy(rate, next) {
  const win = celebratingRate === rate && rate > 0;
  const saved = money((value * rate) / 100);
  const header = win
    ? translate('Скидка применена')
    : next < 0
      ? translate('Максимум')
      : translate('Ещё') + ' ' + money(levels[next] - value) + translate(' до ') + rates[next] + '%';
  const text = rate ? translate('Экономия ') + saved : translate('На всю корзину');
  for (const [id, r, t, c] of [
    ['reward', 'currentRate', 'headline', 'rewardCaption'],
    ['sheetReward', 'sheetRate', 'sheetHeadline', 'sheetCaption'],
  ]) {
    if ($(r).textContent !== rate + '%') $(r).textContent = rate + '%';
    if ($(t).textContent !== header) $(t).textContent = header;
    if ($(c).textContent !== text) $(c).textContent = text;
    $(id).dataset.rate = String(rate);
    $(id).classList.toggle('win', win);
  }
  $('stageTitle').textContent =
    translate('В корзине ') + money(value) + '. ' + translate('Скидка') + ' ' + rate + '%. ';
  $('stageSubtitle').textContent = win ? text : header;
}
function update(n, animate = true, force = false) {
  value = Math.max(dr.minimum, Math.min(dr.maximum, n));
  const next = levels.findIndex((x) => x > value);
  const rate = next === 0 ? 0 : rates[next < 0 ? rates.length - 1 : next - 1];
  const rising = animate && rate > 0 && (force || rate > lastRate);
  if (force || !animate || rate !== lastRate) clearCelebration();
  lastRate = rate;
  if (!rate) stopCoin();
  const saving = (dr.rounding === 'nearest-ruble' ? Math.round : Math.floor)((value * rate) / 100);
  setCoinSavings(saving, animate);
  $('range').value = $('sheetRange').value = value;
  for (const input of [$('range'), $('sheetRange')]) {
    input.style.setProperty(
      '--position',
      (100 * (value - dr.minimum)) / (dr.maximum - dr.minimum) + '%',
    );
    input.setAttribute('aria-valuetext', money(value));
  }
  $('amount').textContent = $('sheetAmount').textContent = money(value);
  $('saving').textContent = (saving ? '−' : '') + money(saving);
  $('total').textContent = money(value - saving);
  $('add').disabled = value >= dr.maximum;
  $('remove').disabled = value <= dr.minimum;
  const tip =
    value >= levels[levels.length - 1]
      ? translate('Начать заново с 0%')
      : translate('Добавить товары на ') + money(dr.add);
  $('headerAdd').setAttribute('aria-label', tip);
  $('headerAdd').title = tip;
  rings.forEach((ring) => renderRing(ring, value, rate));
  renderRing($('brandRing'), value, rate);
  $('brandRate').textContent = translate('В корзине ') + money(value);
  $('brandSaving').textContent = translate('Экономия ') + money(saving);

  for (const track of [$('track'), $('sheetTrack'), $('brandTrack')]) {
    [...track.children].forEach((el, i) => {
      const start = levels[i - 1] || 0;
      el.style.setProperty(
        '--fill',
        Math.max(0, Math.min(100, ((value - start) / (levels[i] - start)) * 100)) + '%',
      );
    });
  }
  if (rising) {
    celebratingRate = rate;
    rings.forEach((ring) => {
      if (ring !== mainRing || visualVariant === 1) spring(ring);
    });
    if (visualVariant === 2) {
      if (force && !coinAnimation && !reducedMotion.matches) paintCoinSaving(0);
      rotateCoin();
    }
    scene.fire();
    celebrationTimer = setTimeout(() => {
      clearCelebration();
      renderCopy(
        lastRate,
        levels.findIndex((x) => x > value),
      );
    }, dm.success);
  }
  renderCopy(rate, next);
  if (rising) impact(rate);
}
function change(n) {
  update(n);
}
function resetDemo() {
  update(dr.minimum, false);
  scene.fire(true);
}
function replay(to) {
  $('motionStage').scrollIntoView({ block: 'center', behavior: 'auto' });
  scene.show();
  update(to, true, true);
}
$('range').oninput = (e) => change(+e.target.value);
$('headerAdd').onclick = () =>
  value >= levels[levels.length - 1] ? resetDemo() : change(value + dr.add);
$('add').onclick = () => change(value + dr.add);
$('remove').onclick = () => change(value - dr.add);
$('headerReset').onclick = $('reset').onclick = resetDemo;
$('replay').onclick = () => replay(levels[1]);
$('maxReplay').onclick = () => replay(levels[levels.length - 1]);
function onMotionChange() {
  scene.clear();
  stopCoin();
  resetTilt(true);
  update(value, false);
}
if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', onMotionChange);
else reducedMotion.addListener(onMotionChange);
for (const el of [$('range'), $('sheetRange')]) {
  el.min = dr.minimum;
  el.max = dr.maximum;
  el.step = dr.step;
}
for (const el of [$('headerAdd'), $('add')]) el.textContent = '+' + money(dr.add);
$('remove').textContent = '− ' + money(dr.add);
for (const el of [$('track'), $('sheetTrack')]) {
  el.innerHTML = levels.map(() => '<i></i>').join('');
  el.nextElementSibling.innerHTML = levels
    .map((n, i) => '<span>' + rates[i] + '% · ' + money(n).slice(0, -2) + '</span>')
    .join('');
}
update(dr.initial, false);
chooseVariant(2);
(() => {
  const layer = $('discountSheet'),
    panel = $('sheetPanel'),
    handle = $('sheetDrag');
  let owner = null,
    hold = null,
    drag = null,
    endTimer = 0;
  const overlayTransition = () => (reducedMotion.matches ? 0 : dm.overlayOut);
  function close(restore = true) {
    if (!owner) return;
    const former = owner;
    owner = null;
    drag = null;
    former.setAttribute('aria-expanded', 'false');
    hold.removeAttribute('inert');
    hold = null;
    panel.style.removeProperty('transform');
    layer.classList.remove('dragging', 'is-open');
    layer.setAttribute('aria-hidden', 'true');
    layer.setAttribute('inert', '');
    clearTimeout(endTimer);
    endTimer = setTimeout(() => {
      if (!owner) layer.hidden = true;
    }, overlayTransition());
    if (restore) former.focus({ preventScroll: true });
  }
  function open(ring) {
    const host = ring.closest('.hero-stage,.zoom-pin');
    if (!host) return;
    if (owner) close(false);
    clearTimeout(endTimer);
    owner = ring;
    hold = ring.closest('.hero-controls,.zoom-copy');
    host.appendChild(layer);
    layer.hidden = false;
    layer.removeAttribute('inert');
    layer.removeAttribute('aria-hidden');
    owner.setAttribute('aria-expanded', 'true');
    // One layout read commits the local start position after reparenting.
    void panel.offsetHeight;
    layer.classList.add('is-open');
    $('sheetClose').focus({ preventScroll: true });
    hold.setAttribute('inert', '');
  }
  rings.forEach((ring) => {
    ring.setAttribute('aria-controls', 'sheetPanel');
    ring.setAttribute('aria-expanded', 'false');
    ring.addEventListener('click', () => open(ring));
  });
  $('sheetClose').addEventListener('click', () => close());
  layer.addEventListener('click', (event) => {
    if (event.target === layer) close();
  });
  layer.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    }
  });
  document.addEventListener(
    'pointerdown',
    (event) => {
      if (owner && !layer.contains(event.target) && !owner.contains(event.target)) close(false);
    },
    true,
  );
  document.addEventListener('focusin', (event) => {
    if (owner && !layer.contains(event.target) && owner !== event.target) close(false);
  });
  handle.addEventListener('pointerdown', (event) => {
    if (!owner || !event.isPrimary || event.button !== 0) return;
    handle.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, y: event.clientY, at: performance.now(), offset: 0 };
    layer.classList.add('dragging');
  });
  handle.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    drag.offset = Math.max(0, event.clientY - drag.y);
    panel.style.transform = 'translateY(' + drag.offset + 'px)';
  });
  function drop(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const dismiss =
      event.type === 'pointerup' &&
      (drag.offset > dm.dragDismiss ||
        (drag.offset > dm.dragFlick && drag.offset / (performance.now() - drag.at + 1) > dm.dragSpeed));
    drag = null;
    layer.classList.remove('dragging');
    panel.style.removeProperty('transform');
    if (dismiss) close();
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    handle.addEventListener(type, drop);
  $('sheetRange').addEventListener('input', (event) => change(+event.target.value));
})();

// Skeleton appearance for below-the-fold content, once per element.
// Decorative only: pointer/keyboard activation immediately reveals content.
(() => {
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const pending = new Map();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target,
          plate = pending.get(el);
        observer.unobserve(el);
        if (!plate) continue;
        plate.classList.add('run');
        const done = () => reveal(el);
        plate.addEventListener(
          'animationend',
          (e) => {
            if (e.target === plate) done();
          },
          { once: true },
        );
        setTimeout(done, dm.skeleton + 100);
      }
    },
    { threshold: 0.025, rootMargin: '0px 0px -12px 0px' },
  );
  function reveal(el) {
    const plate = pending.get(el);
    if (!plate) return;
    observer.unobserve(el);
    plate.remove();
    pending.delete(el);
    el.classList.remove('scroll-plate-owner');
  }
  function reset() {
    for (const el of [...pending.keys()]) reveal(el);
    observer.disconnect();
  }
  const groups = document.querySelectorAll(
    '#brand .brand-head,#brand .palette,#brand .token-explainer,#research .chapter,#research .editorial,#rite .chapter,#rite .headline-row,#rite .rounds,#examples .chapter,#examples h2,#examples .zoom-pin,#demo .chapter,#demo .checkout,#nps .chapter,#nps h2,#nps>p,#nps .nps-feature,#nps .data-box,#pirates .chapter,#pirates .headline-row,#pirates .flow-description,#pirates .flow-board,#pirates .insight,#pirates .econ-head,#pirates .econ,.takeaway h2,.takeaway p,.references',
  );
  for (const el of groups) {
    const rect = el.getBoundingClientRect();
    if (rect.top < innerHeight - 12 || !rect.width || !rect.height) continue;
    const plate = document.createElement('span');
    plate.setAttribute('aria-hidden', 'true');
    plate.className = 'scroll-plate';
    if (/^(H2|H3|P)$/.test(el.tagName) || el.classList.contains('chapter')) plate.classList.add('text');
    if (['relative', 'static'].includes(getComputedStyle(el).position))
      el.classList.add('scroll-plate-owner');
    el.appendChild(plate);
    pending.set(el, plate);
    observer.observe(el);
  }
  function revealOnAction(e) {
    for (const el of pending.keys()) if (el.contains(e.target)) reveal(el);
  }
  for (const event of ['pointerdown', 'focusin']) document.addEventListener(event, revealOnAction, true);
  window.addEventListener('beforeprint', reset);
  const change = () => {
    if (reducedMotion.matches) reset();
  };
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', change);
  else reducedMotion.addListener(change);
})();
(() => {
  const nav = document.getElementById('riteSwitch');
  const tabs = Array.from(nav.querySelectorAll('button'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
  nav.hidden = false;
  nav.setAttribute('role', 'tablist');
  nav.setAttribute('aria-label', translate('Итерации исследования RITE'));
  function select(index, focus = false) {
    tabs.forEach((t, i) => {
      t.setAttribute('aria-selected', String(i === index));
      t.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) tabs[index].focus({ preventScroll: true });
  }
  tabs.forEach((t, i) => {
    t.setAttribute('role', 'tab');
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', t.id);
    panels[i].tabIndex = 0;
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const next = { ArrowRight: (i + 1) % 3, ArrowLeft: (i + 2) % 3, Home: 0, End: 2 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(next, true);
    });
  });
  select(0);
})();
// Only visible numbers animate once. A second, fixed-width copy reserves space
// and holds the final value for assistive technology and text selection.
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const all = [...document.querySelectorAll('[data-to]')];
  if (!('IntersectionObserver' in window) || motion.matches) return;
  let frame = 0;
  const live = new Map();
  function tick(now) {
    frame = 0;
    for (const [node, item] of live) {
      const t = Math.min(1, Math.max(0, (now - item.at) / item.duration));
      if (t === 1) {
        item.reading.textContent = item.final;
        live.delete(node);
        continue;
      }
      const a = t * t * (3 - 2 * t);
      const n = item.from + (item.to - item.from) * a;
      const abs = Math.abs(n).toFixed(item.digits).split('.');
      const number =
        abs[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') +
        (abs[1] ? (english ? '.' : ',') + abs[1] : '');
      const text = item.sign + number + item.unit;
      if (item.reading.textContent !== text) item.reading.textContent = text;
    }
    if (live.size) frame = requestAnimationFrame(tick);
  }
  const watch = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target,
          d = el.dataset;
        watch.unobserve(el);
        const to = Number(d.to),
          from = Number(d.from);
        live.set(el, {
          at: performance.now(),
          duration: from ? 780 : 980,
          from,
          to,
          digits: +d.digits,
          sign: to < 0 ? '−' : +d.plus ? '+' : '',
          unit: d.unit,
          reading: el.querySelector('.reading'),
          final: el.querySelector('.fixed').textContent,
        });
      }
      if (live.size && !frame) tick(performance.now());
    },
    { threshold: 0, rootMargin: '0px 0px 4px 0px' },
  );
  function finish() {
    watch.disconnect();
    if (frame) cancelAnimationFrame(frame);
    for (const item of live.values()) item.reading.textContent = item.final;
    frame = 0;
    live.clear();
  }
  if (motion.addEventListener) motion.addEventListener('change', finish);
  else motion.addListener(finish);
  window.addEventListener('beforeprint', finish);
  all.forEach((el) => watch.observe(el));
})();
(() => {
  for (const img of document.querySelectorAll('.zoom-device img,details.evidence img')) {
    if (img.complete) continue;
    const done = () => img.classList.remove('pending');
    img.classList.add('pending');
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }
  if (document.documentElement.classList.contains('boot')) {
    requestAnimationFrame(() => setTimeout(window.finishIntro, 360));
  }
})();
(() => {
  const root = document.querySelector('#pirates');
  const B = 10000;
  const modes = [...root.querySelectorAll('.era')];
  const rows = [...root.querySelectorAll('.level')];
  const area = root.querySelector('.flow-board');
  const curves = [...area.querySelectorAll('path')];
  const cascade = rows.map((row, i) => ({
    row,
    path: curves[i],
    count: row.querySelector('.population'),
    rate: row.querySelector('.share'),
    a: Number(row.dataset.before),
    b: Number(row.dataset.after),
  }));
  const economy = [...root.querySelectorAll('.measure')].map((el) => ({
    el,
    a: +el.dataset.before,
    b: +el.dataset.after,
    unit: el.dataset.unit,
    digits: +el.dataset.digits,
  }));
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rounded = (x, d = 0) =>
    x
      .toFixed(d)
      .replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
      .replace('.', english ? '.' : ',');
  const percent = (n) => rounded((n * 100) / B, 1) + '%';
  const label = $('detailLabel'),
    reason = $('detailText'),
    gain = $('detailGain'),
    live = $('eraAnnouncement');
  let level = 2,
    goal = 1,
    value = 1,
    start = 1,
    t0 = 0,
    frame = 0,
    span = 720;
  // A shared linear scale across both cohorts. Each segment starts at its own
  // count, then flows into the next stage. No currency values on this axis.
  function ribbon(i, wide, narrow) {
    const y = i * 80 + 4,
      h = 72;
    const a = 300 - wide,
      b = 300 + wide,
      c = 300 + narrow,
      d = 300 - narrow;
    return (
      'M' +
      a +
      ' ' +
      y +
      ' H' +
      b +
      ' C' +
      b +
      ' ' +
      (y + 25) +
      ' ' +
      c +
      ' ' +
      (y + 47) +
      ' ' +
      c +
      ' ' +
      (y + h) +
      ' H' +
      d +
      ' C' +
      d +
      ' ' +
      (y + 47) +
      ' ' +
      a +
      ' ' +
      (y + 25) +
      ' ' +
      a +
      ' ' +
      y +
      ' Z'
    );
  }
  const write = (node, text) => {
    if (node.textContent !== text) node.textContent = text;
  };
  function draw(p) {
    value = p;
    for (let i = 0; i < cascade.length; i++) {
      const q = cascade[i],
        r = cascade[i + 1] || q;
      const n = q.a + (q.b - q.a) * p,
        m = r.a + (r.b - r.a) * p;
      q.path.setAttribute('d', ribbon(i, (n * 294) / 6800, (m * 294) / 6800));
      write(q.count, rounded(n));
      write(q.rate, percent(n));
    }
    for (const q of economy) write(q.el, rounded(q.a + (q.b - q.a) * p, q.digits) + q.unit);
  }
  const note = (q) => (goal ? q.row.dataset.note : q.row.dataset.prior);
  function describe() {
    const row = cascade[level];
    live.textContent =
      (goal ? translate('После') : translate('До')) +
      translate(' внедрения. ') +
      row.row.dataset.title +
      ' — ' +
      rounded(goal ? row.b : row.a) +
      translate(' из 10 000. ') +
      note(row);
  }
  function select(i, focus = false) {
    level = i;
    cascade.forEach((q, j) => {
      q.row.setAttribute('aria-pressed', String(i === j));
      q.path.classList.toggle('chosen', i === j);
    });
    const curr = cascade[i],
      addition = curr.b - curr.a;
    write(label, curr.row.dataset.title);
    write(reason, note(curr));
    write(gain, (addition > 0 ? '+' : '') + rounded(addition) + translate(' чел.'));
    write($('detailPair'), percent(curr.a) + ' → ' + percent(curr.b));
    if (focus) curr.row.focus();
    if (!motion.matches && reason.animate) {
      reason.animate(
        [
          { opacity: 0.35, transform: 'translateY(3px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 230, easing: 'ease-out' },
      );
    }
    describe();
  }
  function settle() {
    cancelAnimationFrame(frame);
    frame = 0;
    draw(goal);
    describe();
  }
  function tick(now) {
    frame = 0;
    const t = Math.max(0, Math.min(1, (now - t0) / span));
    if (t >= 1) {
      settle();
      return;
    }
    const ease = t * t * t * (10 + t * (-15 + 6 * t));
    draw(start + (goal - start) * ease);
    frame = requestAnimationFrame(tick);
  }
  function switchTo(index) {
    if (goal === index) return;
    cancelAnimationFrame(frame);
    start = value;
    goal = index;
    write(reason, note(cascade[level]));
    root.dataset.period = goal ? 'after' : 'before';
    modes.forEach((el, j) => el.setAttribute('aria-pressed', String(goal === j)));
    if (motion.matches || Math.abs(goal - start) < 0.001) {
      settle();
      return;
    }
    span = 320 + 420 * Math.sqrt(Math.abs(goal - start));
    t0 = performance.now();
    frame = requestAnimationFrame(tick);
  }
  rows.forEach((row, i) => {
    row.addEventListener('click', () => select(i));
    row.addEventListener('keydown', (e) => {
      const at = { ArrowUp: (i + 4) % 5, ArrowDown: (i + 1) % 5, Home: 0, End: 4 }[e.key];
      if (at === undefined) return;
      e.preventDefault();
      select(at, true);
    });
    row.addEventListener('pointerenter', () => curves[i].classList.add('over'));
    row.addEventListener('pointerleave', () => curves[i].classList.remove('over'));
  });
  modes.forEach((el, i) => {
    el.addEventListener('click', () => switchTo(i));
    el.addEventListener('keydown', (e) => {
      const end = { ArrowLeft: 0, ArrowRight: 1, Home: 0, End: 1 }[e.key];
      if (end === undefined) return;
      e.preventDefault();
      modes[end].focus({ preventScroll: true });
      switchTo(end);
    });
  });
  if (motion.addEventListener) motion.addEventListener('change', settle);
  else motion.addListener(settle);
  window.addEventListener('beforeprint', settle);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) settle();
  });
  draw(1);
  select(2);
})();
(() => {
  const get = (id) => document.getElementById(id);
  const groups = {
    color: translate('Цвет'),
    type: translate('Типографика'),
    space: translate('Отступы'),
    radius: translate('Скругления'),
    size: translate('Размеры'),
    fx: translate('Эффекты'),
    motion: translate('Движение'),
    rules: translate('Расчёт'),
    alias: translate('Связи'),
  };
  const labels = {
    accent: translate('Акцент'),
    surface: translate('Карточка'),
    subtle: translate('Подложка'),
    ink: translate('Текст'),
    canvas: translate('Фон'),
  };
  for (const [k, v] of Object.entries(labels)) {
    const box = document.createElement('div'),
      chip = document.createElement('i'),
      name = document.createElement('strong'),
      hex = document.createElement('span');
    chip.style.background = 'var(--color-' + k + ')';
    name.textContent = v;
    hex.textContent = discountTokens.color[k];
    box.append(chip, name, hex);
    document.querySelector('.palette').appendChild(box);
  }
  const select = get('tokenGroup'),
    rows = get('tokenRows'),
    copy = get('copyTokens'),
    fallback = get('copyFallback');
  for (const [k, v] of Object.entries(groups)) select.add(new Option(v, k));
  const draw = () => {
    const group = select.value;
    rows.textContent = '';
    for (const [key, val] of Object.entries(discountTokens[group])) {
      const row = document.createElement('div'),
        name = document.createElement('span'),
        datum = document.createElement('span');
      row.className = 'token-row';
      name.textContent = key;
      datum.textContent =
        (Array.isArray(val) ? val.join(' · ') : val) +
        (group === 'motion' &&
        typeof val === 'number' &&
        !['frequency', 'damping', 'dragDismiss', 'dragFlick', 'dragSpeed'].includes(key)
          ? translate(' мс')
          : ['dragDismiss', 'dragFlick'].includes(key)
            ? ' px'
            : key === 'dragSpeed'
              ? translate(' px/мс')
              : '');
      if (group === 'color' && CSS.supports('color', val)) {
        const chip = document.createElement('i');
        chip.className = 'sample';
        chip.style.background = val;
        datum.prepend(chip);
      }
      row.append(name, datum);
      rows.appendChild(row);
    }
    rows.scrollTop = 0;
    get('tokenCount').textContent =
      Object.keys(discountTokens).reduce((a, b) => a + Object.keys(discountTokens[b]).length, 0) +
      (english ? ' tokens' : ' токена');
  };
  select.addEventListener('change', draw);
  draw();
  let notice;
  copy.onclick = async () => {
    const json = JSON.stringify(discountTokens, null, 2);
    let ok = false;
    try {
      await navigator.clipboard.writeText(json);
      ok = true;
    } catch (e) {
      fallback.hidden = false;
      fallback.value = json;
      fallback.focus();
      fallback.select();
      try {
        ok = document.execCommand('copy');
      } catch (e) {}
      if (ok) {
        fallback.hidden = true;
        copy.focus({ preventScroll: true });
      }
    }
    clearTimeout(notice);
    copy.textContent = ok ? translate('Скопировано') : translate('Выделить JSON');
    get('copyHint').textContent = ok
      ? translate('Токены скопированы')
      : translate('Выделенный текст можно скопировать вручную');
    notice = setTimeout(() => (copy.textContent = translate('Скопировать JSON')), 2200);
  };
  document.querySelector('.alias span').lastChild.textContent = discountTokens.color.accent;
})();
