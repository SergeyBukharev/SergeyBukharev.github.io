// All coordinates are local to the snowy island. Its top is y = 0.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const pi = Math.PI, tau = 2 * pi;
const snow = 0xe6efff, scarlet = 0xff2434, cherry = 0xcf0b26, gold = 0xffb020;
const pine = [0x00564b, 0x047554, 0x089162, 0x23ae73];

function island() {
  const pieces = [];
  // Group the entire sculpture by vertex colour to keep it to a single draw call.
  function add(geometry, color, x, y, z, turn = 0, tilt = 0) {
    geometry.rotateX(tilt);
    geometry.rotateZ(turn);
    geometry.translate(x, y, z);
    if (geometry.index) geometry = geometry.toNonIndexed();
    geometry.deleteAttribute('uv');
    const rgb = new T.Color(color);
    const position = geometry.attributes.position;
    const colors = new Float32Array(position.count * 3);
    // Cool reflected light in the lower folds, warmer light at the top.
    for (let i = 0; i < position.count; ++i) {
      const shade = Math.max(0, 1 - Math.max(0, position.getY(i)) / 3);
      colors[i*3] = rgb.r * (1 - .26 * shade);
      colors[i*3+1] = rgb.g * (1 - .19 * shade);
      colors[i*3+2] = rgb.b * (1 - .07 * shade);
    }
    geometry.setAttribute('color', new T.BufferAttribute(colors, 3));
    pieces.push(geometry);
  }
  function oval(color, x, y, z, w, h = w, d = w, turn, tilt) {
    const n = w > .45 ? 32 : w > .1 ? 16 : 10;
    add(new T.SphereGeometry(1, n, n / 2).scale(w, h, d), color, x, y, z, turn, tilt);
  }
  function box(color, x, y, z, w, h, d, bevel, turn) {
    add(new RoundedBoxGeometry(w, h, d, 3, bevel), color, x, y, z, turn);
  }
  function outline(points, depth, bevel, hole) {
    const shape = new T.Shape(points.map(([x,y]) => new T.Vector2(x,y)));
    if (hole) shape.holes.push(new T.Path(hole.map(([x,y]) => new T.Vector2(x,y))));
    return new T.ExtrudeGeometry(shape, {
      depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 6, curveSegments: 12
    }).translate(0,0,-depth/2);
  }
  function four(x) {
    const face = outline([
      [.15,2.82],[.77,2.82],[.77,1.12],[1.07,1.12],[1.07,.65],[.77,.65],
      [.77,.06],[.24,.06],[.24,.65],[-1.04,.65],[-1.04,1.13]
    ], .6, .095, [[.24,1.12],[.24,2.24],[-.54,1.12]]);
    add(face, scarlet, x, 0, 0);
    // Snow clings to the top and the short horizontal ledge.
    box(snow,x+.45,2.955,0,1.02,.245,1.01,.12);
    oval(snow,x+.49,3.034,.02,.48,.16,.416);
    oval(snow,x+.76,2.88,.395,.158,.219,.108);
    oval(snow,x+.09,2.902,.38,.152,.149,.118);
    oval(snow,x+1.02,1.231,0,.255,.11,.46);
  }
  function wreath() {
    const y0 = 1.46;
    add(new T.TorusGeometry(1.08,.39,18,72),pine[0],0,y0,.025);
    for (let i=0; i<24; ++i) {
      const a = i * tau/24;
      const at = (r,along=0) => [r*Math.cos(a)-along*Math.sin(a), y0+r*Math.sin(a)+along*Math.cos(a)];
      oval(pine[1+i%2],...at(1.10),.12,.45,.255,.346,a-.46);
      oval(pine[i%3+1],...at(1.26,.075),.31,.17,.335,.167,a-.65);
      oval(pine[i%2+1],...at(.93,.035),.34,.16,.278,.175,a+.54);
      if (i%2 === 0 && i!==6) {
        const big = i%4 === 0;
        oval(big ? scarlet : gold,...at(big ? 1.15 : 1.045),.536,big ? .161 : .131);
        oval(big ? gold : scarlet,...at(big ? .926 : 1.28,.163),.496,.064);
      } else if (i%4===1) {
        oval(snow,...at(1.13,.083),.485,.066);
      }
    }
    // Folded ribbon loops and two tails on the wreath.
    for (const s of [-1,1]) {
      const tail = outline([[-.125,0],[.125,0],[.125,-.69],[0,-.58],[-.125,-.69]],.066,.026);
      add(tail,cherry,s*.12,2.94,.596,s*.42);
      const loop = new T.Shape();
      loop.moveTo(0,.03);
      loop.bezierCurveTo(.47,.45,.68,.42,.68,0);
      loop.bezierCurveTo(.68,-.37,.5,-.39,0,-.035);
      const part = new T.ExtrudeGeometry(loop,{depth:.21,bevelThickness:.06,bevelSize:.06,bevelSegments:5});
      if (s < 0) part.rotateY(pi).translate(0,0,.21);
      add(part,scarlet,0,2.955,.618,s*.09);
    }
    box(0xff3742,0,2.96,.833,.36,.393,.34,.12);
  }
  function parcel(x,z,size,color,wrap) {
    const h = size*.88;
    box(color,x,h/2,z,size,h,size,.058);
    box(color,x,h*.86,z,size*1.05,h*.3,size*1.05,.042);
    box(wrap,x,h*.518,z,size*.19,h*1.04,size*1.07,.018);
    box(wrap,x,h*1.01,z,size*1.066,.04,size*.19,.017);
    for (const s of [-1,1]) {
      const loop = new T.TorusGeometry(.143,.041,8,24).scale(size,size*.66,size);
      add(loop,wrap,x+s*size*.141,h+size*.13,z,s*.51);
    }
    oval(wrap,x,h+size*.098,z,size*.079);
  }
  function fir(x,z,size) {
    const tier = (y,r,h,color) => {
      const cone = new T.LatheGeometry([[0,0],[.8,.012],[.96,.036],[1,.084],[.98,.15],
        [.14,.93],[.07,.986],[0,1]].map(([u,v])=>new T.Vector2(u*r*size,v*h*size)),32);
      add(cone,color,x,y*size,z);
    };
    for (let i=0;i<3;++i) {
      const r = .31-i*.05, y = i*.267;
      tier(y,r,.48,pine[1+i]);
      tier(y+.078,r*.91,.42,snow);
    }
  }

  // A rounded slab of snow with a blue rim and small drifts.
  const profile = [[0,-.67],[.55,-.66],[.84,-.6],[.936,-.512],[.989,-.37],[1,-.25],
    [.989,-.145],[.946,-.065],[.87,-.022]];
  for (let i=41; i>=0; --i) profile.push([i/48,-.02*(i/42)**6]);
  add(new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),144).scale(4.72,1,2.06),snow,0,0,0);
  // Bake the contact shadows into the snow. No extra texture or render pass.
  const ground = pieces[0].attributes;
  const contacts = [[-3.4,.86,.58,.53],[-2.4,0,.83,.7],[0,.03,1.14,.7],
    [3.29,.03,.84,.76],[2.78,.94,.67,.56],[2.08,1.18,.43,.4]];
  for (let i=0; i<ground.position.count; i++) {
    if (ground.position.getY(i) < -.06) continue;
    const x = ground.position.getX(i), z = ground.position.getZ(i);
    let occlusion = 0;
    for (const [cx,cz,w,d] of contacts) {
      occlusion += Math.exp(-(((x-cx)/w)**2 + ((z-cz)/d)**2));
    }
    const a = Math.min(occlusion,1);
    ground.color.setXYZ(i,.79*(1-.77*a),.863*(1-.69*a),1-.47*a);
  }
  fir(-3.86,-.715,2.09);
  fir(-3.27,-.785,3.18);
  fir(3.87,-.86,2.07);
  fir(3.36,-.81,3.64);
  four(-2.882);
  four(2.882);
  wreath();
  oval(snow,-2.36,.002,.504,.618,.142,.405);
  oval(snow,1.13,-.013,.536,.72,.119,.45);
  oval(snow,-.626,-.021,.554,.562,.128,.417);
  parcel(2.78,.939,.778,0x009077,gold);
  parcel(2.082,1.208,.522,scarlet,gold);
  oval(snow,3.245,-.027,1.029,.362,.18,.318);
  oval(snow,1.546,.052,1.386,.123);
  // Tiny snowman in a woolly cap.
  const sx = -3.411;
  oval(snow,sx,.387,.85,.467,.462,.455);
  oval(scarlet,sx,.739,.871,.375,.122,.373,-.112);
  box(cherry,sx-.151,.562,1.266,.151,.417,.1,.045,-.23);
  oval(snow,sx,1.029,.882,.366);
  for (const off of [-.051,.181]) oval(0x182235,sx+off,1.055,1.206,.042,.052,.042);
  const nose = new T.ConeGeometry(.061,.24,18);
  nose.rotateX(pi/2).rotateY(.48);
  add(nose,0xff7100,sx+.126,.971,1.315);
  oval(cherry,sx-.055,1.303,.863,.32,.291,.32,.142);
  oval(scarlet,sx-.018,1.252,.876,.374,.127,.374,.142);
  oval(snow,sx-.141,1.59,.866,.121);
  for (const [x,y,z,r] of [[-3.71,.132,.922,.186],[-2.72,.086,1.242,.12],
    [-1.959,.08,.983,.1],[-1.67,.016,1.024,.049],[.737,.076,1.114,.082],[3.63,.062,.787,.132]]) {
    oval(snow,x,y,z,r);
  }
  const mesh = new T.Mesh(mergeGeometries(pieces), new T.MeshStandardMaterial({
    vertexColors:true, roughness:.61
  }));
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

function sparkles() {
  const group = new T.Group();
  const shape = new T.Shape();
  shape.moveTo(0,1);
  shape.quadraticCurveTo(.12,.16,.72,0);
  shape.quadraticCurveTo(.12,-.16,0,-1);
  shape.quadraticCurveTo(-.12,-.16,-.72,0);
  shape.quadraticCurveTo(-.12,.16,0,1);
  const star = new T.ExtrudeGeometry(shape,{depth:.22,bevelThickness:.045,bevelSize:.042,bevelSegments:3});
  star.center();
  const material = new T.MeshStandardMaterial({color:gold,roughness:.37});
  for (const [x,y,z,s] of [[-4.23,2.78,.19,.201],[-1.331,3.47,.06,.136],[1.459,3.331,.5,.231],[4.46,2.196,0,.113]]) {
    const mesh = new T.Mesh(star,material);
    mesh.position.set(x,y,z);
    mesh.scale.setScalar(s);
    group.add(mesh);
  }
  return group;
}

function flakes() {
  const result = new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:0xecf6ff}),58);
  const matrix = new T.Matrix4();
  const fract = x => x - Math.floor(x);
  const random = n => fract(Math.sin(n * 12.978 + 78.233) * 43758.5453);
  function update(time) {
    for (let i=0; i<result.count; i++) {
      const u = fract(random(i+90) + time*(.043+.026*random(i+222)));
      const x = (random(i)-.5)*9.79 + .1*Math.sin(time+i);
      const radius = (.018+.041*random(i+310)) * Math.min(1, u*6,(1-u)*5);
      matrix.makeScale(radius,radius,radius);
      matrix.setPosition(x,4.375-u*5.027,i%4===1?1.636:-1.925);
      result.setMatrixAt(i,matrix);
    }
    result.instanceMatrix.needsUpdate = true;
  }
  return {mesh:result,update};
}

export function create(gl) {
  const renderer = new T.WebGLRenderer({canvas:gl.canvas,context:gl,alpha:true,antialias:true});
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-5.26,5.26,3.156,-3.156,.2,60);
  const key = new T.DirectionalLight(0xfff2df,2.27);
  key.position.set(-4,6,6);
  key.castShadow = true;
  Object.assign(key.shadow.camera, {left:-5.4,right:5.4,top:5.4,bottom:-5.4,near:1,far:22});
  key.shadow.mapSize.set(1024,1024);
  key.shadow.normalBias = .027;
  key.shadow.bias = -.00015;
  key.shadow.radius = 5;
  const rim = new T.DirectionalLight(0xfff7ee,1.38);
  rim.position.set(2,1.9,-5);
  const fill = new T.DirectionalLight(0x9acaff,.71);
  fill.position.set(4,0,2);
  const stars = sparkles();
  const snowflakes = flakes();
  scene.add(new T.HemisphereLight(0xf4f7ff,0x919bc9,1.48),key,rim,fill,island(),stars,snowflakes.mesh);

  function render(time,yaw,pitch) {
    const angle = .073 + yaw;
    camera.position.set(14*Math.sin(angle),1.59+14*Math.tan(.254+pitch),14*Math.cos(angle));
    camera.lookAt(0,1.59,0);
    stars.children.forEach((item,i) => {
      item.rotation.y = .66*Math.sin(time*1.36+i);
      item.rotation.z = .102*Math.cos(time+i);
    });
    snowflakes.update(time);
    renderer.render(scene,camera);
  }
  return {
    render,
    resize(w) { renderer.setSize(w,Math.round(w*.6),false); },
    dispose() {
      scene.traverse(object => {
        object.geometry?.dispose();
        object.material?.dispose();
        if (object.isInstancedMesh) object.dispose();
      });
      key.shadow.dispose();
      renderer.dispose();
    }
  };
}
