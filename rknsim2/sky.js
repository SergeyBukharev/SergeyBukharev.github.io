// Logical pixels. The mountain, observatory and tree line are rendered once per viewport.
function random(seed) {
  let s = seed | 0;
  return () => ((s = Math.imul(s, 1664525) + 1013904223 | 0) >>> 0) / 4294967296;
}

function mix(a, b, t) {
  const k = Math.max(0, Math.min(1, t));
  const channel = (x,y) => Math.round((x & 255) * (1-k) + (y & 255) * k);
  return (channel(a >> 16, b >> 16) << 16) | (channel(a >> 8, b >> 8) << 8) | channel(a,b);
}

function pen(data, w, h, left=0, top=0) {
  function dot(x,y,c) {
    x = Math.round(x)-left;
    y = Math.round(y)-top;
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const i = (y*w+x)*4;
    data[i] = c >>> 16;
    data[i+1] = c >>> 8 & 255;
    data[i+2] = c & 255;
    data[i+3] = 255;
  }
  function line([x,y],[u,v],c) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))));
    for (let i=0; i<=n; i++) dot(x+(u-x)*i/n,y+(v-y)*i/n,c);
  }
  return {dot,line};
}

// Needle clusters hang from the branches. Snow caps catch more light on the left.
function pine(dot,x,base,height,rng,[bark,shadow,needles,snow,light]) {
  const top = base-height, lean = (rng()-.5)*height*.09;
  const width = .11 + rng()*.11;
  const stem = y => x+lean*(1-y/height);
  for (let y=0; y<height; y++) {
    dot(stem(y), top+y, bark);
    if (height > 55 && y > height*.52) dot(stem(y)-1, top+y, shadow);
  }
  const heavy = rng()>.45;
  for (let y=height*.8; y>0; y-=1.25+rng()*3+height*.012) {
    for (const d of [-1,1]) {
      const length = 1 + width*y*(.5 + rng()*.93);
      const slope = .27+rng()*.52;
      const thick = Math.max(2,length*.36);
      const cap = rng() < (d > 0 ? .6 : .88);
      const sun = heavy && d < 0 && cap;
      const lift = Math.floor(rng()*3);
      for (let i=0; i<length; i++) {
        const xx=stem(y)+i*d;
        const drift=1+.65*Math.sin(i*(1.3+.32*rng())+y);
        const yy=top+y+lift+Math.round(i*slope+drift*.75);
        const tuft=Math.ceil(thick*(.7+drift*.28+rng()*.48));
        const crust=cap ? Math.round((heavy ? 1.7 : 1.1)*drift) : 0;
        for (let j=-crust;j<tuft;j++) {
          const tone=j<0 ? snow : j>tuft*.55 || i<length*.15 ? shadow : needles;
          dot(xx,yy+j,tone);
        }
        if (sun && drift>1 && i>length*.18) dot(xx,yy-crust,light);
        if (i<length*.9 && rng()<.11) dot(xx,yy+tuft,shadow);
        if (i<length*.1) dot(xx,yy+tuft,bark);
      }
    }
  }
}

const foreground = [0x514976,0x655887,0x887ab3,0xad9edb,0xd5c6ff];
export function drawPine(ctx,x,base,height,seed) {
  const colors = foreground.map(c => '#' + c.toString(16).padStart(6,'0'));
  ctx.save();
  pine((a,b,c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(a),Math.round(b),1,1);
  }, x,base,height,random(seed),colors);
  ctx.restore();
}

function observatory({dot,line}, cx,cy,r,horizon,rng) {
  const scale=r/130;
  const dark=0x7364ad, mid=0x8676c0, metal=0x9887d1, lit=0xb9a8f2;
  // Local u runs along the major axis of the rim, v along the feed arm.
  const at = (u,v) => [cx+scale*(.88*u+.475*v),cy+scale*(.88*v-.475*u)];
  const beam = (u,v,x,y,c) => line(at(u,v),at(x,y),c);
  const point = (u,v,c) => dot(...at(u,v),c);
  const ring = (a,b,z,t) => at(a*Math.cos(t), z+b*Math.sin(t));
  const path = (a,b,z,ink,from=0,to=Math.PI*2) => {
    let last=ring(a,b,z,from);
    const n=Math.ceil((to-from)*a);
    for(let i=1;i<=n;i++){
      const p=ring(a,b,z,from+(to-from)*i/n);
      line(last,p,ink);
      last=p;
    }
  };
  const [ax,ay]=at(10,85);
  const ground=horizon+28;
  for (let i=-9;i<=9;i++) line([ax+i*scale,ay],[ax+i*1.6*scale,ground],i<-5 ? lit : i<1 ? metal : mid);
  for(let i=-1;i<=1;i+=2) {
    line([ax+i*6,ay],[ax+i*28,ground],mid);
    line([ax+i*9,ay+6],[ax-i*12,ground],metal);
  }
  for(let j=0;j<7;j++){
    beam(-49,60+j,-5,95+j,mid);
    beam(-5,95+j,43,82+j,metal);
    beam(43+j,82,55+j,54,mid);
  }
  for(let j=-10;j<=10;j++) beam(-2,72+j,19,72+j,Math.abs(j)>8 ? dark : mid);
  beam(-48,60,-4,96,lit);
  beam(43,82,55,54,lit);
  path(10,9,75,dark);
  path(7,6,75,lit);

  // Two concentric trusses with diagonal cross-braces under the reflector.
  const hoops = [[130,56,1],[110,47,20],[67,29,43]];
  for (let j=0;j<2;j++) {
    const outer=hoops[j], inner=hoops[j+1], n=j ? 21 : 40;
    for (let i=0;i<=n;i++) {
      const a=(i-.5)*Math.PI/n, b=i*Math.PI/n, c=(i+.5)*Math.PI/n;
      line(ring(...outer,a),ring(...inner,b),mid);
      line(ring(...outer,c),ring(...inner,b),i%2 ? dark : mid);
      line(ring(...outer,b),ring(...inner,b),metal);
    }
    path(...inner,mid,0,Math.PI);
    path(inner[0],inner[1],inner[2]+1,dark,0,Math.PI);
  }

  // Invert the projected paraboloid so panel seams follow the bowl.
  const radius=Math.ceil(r*1.1);
  for (let y=-radius;y<=radius;y++) for (let x=-radius;x<=radius;x++) {
    const u=(.88*x-.475*y)/r, v=(.475*x+.88*y)/scale;
    if (u*u+v*v/(56*56)>1) continue;
    const dy=(56-Math.sqrt(Math.max(0,56*56-88*(v-22*(1-u*u)))))/44;
    const dist=Math.hypot(u,dy), angle=Math.atan2(dy,u);
    const panel=angle*22/Math.PI;
    const seam=Math.abs(panel-Math.round(panel))*dist;
    const frost = Math.sin(Math.floor(panel)*13.7+Math.floor(dist*7)*4.9)*.044;
    const shade=.42+.34*dy-.18*u+.18*dist+frost+(rng()-.5)*.075;
    let c=mix(0x8171ba,0xbaabf1,shade);
    if (seam<.018 && dist>.18) c=mix(c,mid,.23);
    if (Math.abs(dist*7-Math.round(dist*7)) <.025) c=mix(c,mid,.22);
    if(rng()<.025) c=mix(c,rng()>.5 ? dark : lit,.21);
    dot(cx+x,cy+y,c);
  }
  path(130,56,0,mid);
  path(129,55,0,lit,Math.PI,Math.PI*2);
  path(128,55,1,metal,0,Math.PI);
  path(26,10,22,lit);
  path(23,9,21,mid);
  for(let j=-6;j<=6;j++) {
    const half=17*Math.sqrt(1-j*j/36);
    beam(-half,21+j,half,21+j,j>3 ? metal : mid);
  }
  beam(-7,-69,1,20,lit);
  beam(-6,-69,2,20,mid);
  for (let i=-2;i<=2;i++) beam(i,13,i,23,metal);

  // Receiver and four stays. The far pair passes behind the centre feed.
  for (const [u,v] of [[-115,-26],[-86,42],[92,-39],[109,31]]) {
    beam(-3,-78,u,v,mid);
    beam(-2,-78,u+1,v,metal);
    beam(u-2,v,u+2,v,dark);
    point(u,v-1,lit);
  }
  for (let i=-18;i<=18;i++){
    beam(i,-82,i,-71,i<10 ? mid : dark);
    if(i%4===0) beam(i,-80,i,-73,metal);
  }
  for(const y of [-85,-82,-77,-71]) beam(-19,y,19,y,y===-85 ? lit : dark);
  for(let i=-16;i<16;i+=8) {
    beam(i,-84,i+4,-77,lit);
    beam(i+4,-77,i+8,-84,lit);
  }
  beam(-20,-85,-30,-78,dark);
  beam(-30,-78,-53,-25,mid);
  beam(20,-85,31,-77,dark);
  beam(31,-77,63,-51,mid);
}

// Keep the original panels and lattice in the wreckage. Sample backwards through
// each rotation so even the one-pixel struts stay solid at phone resolutions.
function wreck(stage, source, patch, ox,oy,scale,ground) {
  const {width:w,height:h}=patch;
  const pixels=new Uint32Array(patch.data.buffer);
  pixels.fill(0);
  const {dot,line}=pen(patch.data,w,h);
  const shade=0x675993, steel=0x8172b5, snow=0xcebeff;
  const teeth=[0,6,-2,3,-6,-3,5,-4];
  const wire=(color,...points)=>{
    const at=([x,y])=>[ox+x*scale,oy+y*scale];
    for(let i=1;i<points.length;i++)line(at(points[i-1]),at(points[i]),color);
  };
  const piece=(angle,dx,dy,side)=>{
    const a=Math.cos(angle), b=Math.sin(angle);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const u=(x-ox)/scale-dx, v=(y-oy)/scale-dy;
      const sx=a*u+b*v, sy=a*v-b*u;
      const i=Math.round(ox+sx*scale), j=Math.round(oy+sy*scale);
      if(i<0 || i>=w || j<0 || j>=h || !source[j*w+i])continue;
      // Stagger the tears along panel joints. First the rim goes, then
      // the feed snaps off and the reflector splits through the hub.
      const tooth=teeth[Math.floor(sy/6)&7];
      const rim=56+.68*(sy+35)+tooth-sx;
      const spine=sy+26-teeth[Math.floor(sx/9)&7];
      if(rim<0 || (side && (spine<0 || sy>73)))continue;
      const split=side*(sx-20+sy*.32+tooth);
      if(split<0)continue;
      pixels[y*w+x]=source[j*w+i];
      const edge=side ? Math.min(rim,split,spine) : rim;
      if(edge<3)dot(x,y,edge<1 && tooth>0 ? snow : edge<2 ? shade : steel);
    }
  };
  if(stage===1){
    piece(0,0,0,0);
    wire(shade,[60,-31],[45,-17],[47,-13],[33,-3],[35,1],[24,7]);
    wire(steel,[46,-16],[30,-17],[14,-10]);
    wire(shade,[76,-8],[92,-14],[94,-6],[100,8],[100,22]);
    wire(steel,[81,2],[92,-14],[86,9],[95,18]);
    wire(snow,[75,-9],[91,-15]);
    return;
  }
  const broken=stage===3;
  // In landscape the dish shrinks but the pines keep their logical height.
  const base=ground-(broken ? Math.max(20,16/scale) : 20);
  const pivot=base-(broken ? 14 : 46);
  // Snapped mast, bent braces and a loose cable.
  for(let j=0;j<7;j++){
    wire(j===0?snow:steel,[52+j,ground],[42+j,pivot],[56+j,pivot-17+j]);
  }
  wire(shade,[23,ground],[45,pivot+4],[77,ground]);
  wire(shade,[42,pivot],[70,pivot-24],[63,pivot+5],[88,base]);
  wire(steel,[43,pivot-3],[60,pivot+5],[70,pivot-24]);
  wire(shade,[69,pivot-19],[75,pivot-3],[82,pivot+4],[93,pivot+9],[105,pivot+10]);
  piece(.52,39,base-21,1);
  if(!broken){
    piece(1.06,23,base-52,-1);
    wire(steel,[-39,base-37],[-24,base-22],[4,base-27],[25,base-40]);
    wire(shade,[-29,base-34],[-24,base-22],[-17,base-39],[-8,base-25],[-3,base-44],[4,base-27],[10,base-42]);
    wire(shade,[-27,base-26],[-26,base-14],[-24,base-5],[-19,base+2]);
    wire(steel,[-46,base-96],[-17,base-86],[-15,base-82],[-4,base-81],[12,base-63]);
    wire(shade,[14,base-49],[20,base-68],[39,base-78],[50,base-100]);
    wire(steel,[19,base-54],[31,base-65],[40,base-76],[51,base-100]);
    wire(shade,[39,base-78],[52,base-60],[55,base-37]);
  }else{
    piece(-.14,-19,base-28,-1);
    wire(shade,[-103,base],[-88,base-35],[-63,base-27],[-50,base-36],[-27,base-5]);
    wire(steel,[-87,base-34],[-76,base-10],[-63,base-27],[-59,base-5]);
    wire(shade,[-54,base-29],[-65,base-51],[-38,base-33],[-36,base-66]);
    wire(steel,[-65,base-51],[-39,base-65],[-50,base-42],[-44,base-35]);
    wire(snow,[-66,base-52],[-40,base-66]);
    wire(shade,[-16,base-50],[-12,base-34],[-22,base-30],[-20,base-22],[-39,base-12]);
    wire(shade,[-4,base-42],[26,base-23],[48,base-19]);
    wire(steel,[1,base-38],[5,base-18],[18,base-26],[14,base-13],[26,base-23],[28,base-11]);
  }
}

export function drawSky(ctx,w,h,horizon,stage=0) {
  const data=ctx.createImageData(w,h);
  const ink=pen(data.data,w,h), {dot,line}=ink;
  const rng=random(7181);
  const radius=Math.min(144,horizon*.69,w*.35);
  const cy=horizon-radius*.75-Math.max(0,horizon-215)*.25;
  const cx=w/2+24;
  const ridge=horizon*.58;
  for(let y=0;y<=Math.min(h-1,Math.ceil(ridge)+40);y++) {
    const c=y>ridge ? mix(0xc6b6ff,0xa393d8,(y-ridge)/horizon) : mix(0xb09fec,0xc6b6ff,y/ridge);
    for(let x=0;x<w;x++) dot(x,y,c);
  }
  for(let i=0;i<w*.05;i++) {
    const x=rng()*w, y=rng()*ridge*.94;
    dot(x,y,0xd7cbff);
    if(i%10===0) {
      dot(x,y-1,0xc9baff);
      dot(x,y+1,0xc9baff);
      dot(x,y,0xf5e6ff);
    }
  }
  const hills=[0xb8a9f3,0xb3a3ed,0xaf9ee7,0xa796df];
  for(let j=0;j<hills.length;j++) {
    let offset=0;
    for(let x=0;x<w;x++) {
      offset=offset*.96+(rng()-.5)*1.28;
      const k=(x-cx)/73;
      const y0=ridge+14*j+16*Math.cos(k+1.7*j)+5*Math.sin(2.3*k+j*2)+offset;
      for(let y=Math.round(y0);y<=horizon;y++) dot(x,y,hills[j]);
    }
  }
  // Faint blocks on the far ridge.
  for(let i=0;i<8;i++){
    const x=Math.floor(w*.17+i*24-90);
    const y=Math.round(ridge+rng()*20);
    const c=i%3 ? 0xb3a4ec : 0xb09fea;
    for(let j=0;j<21;j++) line([x+j,y],[x+j,y+55],c);
    if (i%3===1) {
      line([x+4,y],[x+4,y-8],c);
      dot(x+4,y-9,0xede1ff);
    }
  }

  // Haze below the far buildings, with a cool shadow in the gaps between trees.
  for(let x=0;x<w;x++) {
    const edge=Math.round(ridge+37+9*Math.cos((x-cx)/84)+2*Math.sin(x/27));
    for(let y=edge;y<horizon;y++) dot(x,y,mix(0xad9de4,0xb4a4ea,(y-edge)/(horizon-edge)));
  }
  for(let y=horizon;y<h;y++) {
    const c=mix(0xb4a4ea,0x8475b1,(y-horizon)/90);
    for(let x=0;x<w;x++) dot(x,y,c);
  }
  // Draw the observatory only once, before the forest consumes the same RNG.
  // Save the clean sky behind it and leave room for the tree silhouettes.
  const size=Math.ceil(radius*1.17);
  const left=Math.round(cx)-size, top=Math.max(0,Math.floor(cy-radius*.8));
  const pw=size*2, ph=horizon+29-top;
  const dish=ctx.createImageData(pw,ph);
  observatory(pen(dish.data,pw,ph,left,top),cx,cy,radius,horizon,rng);
  const scene=new Uint32Array(data.data.buffer);
  const sky=new Uint32Array(pw*ph);
  for(let y=0;y<ph;y++){
    const i=(top+y)*w+left;
    sky.set(scene.subarray(i,i+pw),y*pw);
    scene.fill(0,i,i+pw);
  }
  const layers=[
    [0x9183bb,0x9c8cd1,0xa99adb,0xb2a4e8,0xc3b5f6],
    [0x8174ac,0x9181c2,0x9c8ecb,0xb5a6e5,0xc5baf8],
    [0x75699f,0x8677b3,0x9687c8,0xab9ddd,0xc4b5f5],
    [0x706398,0x7c70ab,0x8b7bbc,0xa89ad9,0xb7a7e8]
  ];
  for(let y=horizon,row=0;y<h+100;row++){
    const layer=Math.min(3,row);
    const height=35+layer*17;
    for(let x=-20;x<w+25;x+=height*(.107+rng()*.155)){
      const base=y+height*(.49+.26*rng())+7*Math.sin(x/47+row*.9);
      const color = layers[layer];
      const shade = rng()*.25;
      const tree = color.map(c => mix(c, rng()>.6 ? 0xb7a9ef : 0x77689c, shade));
      pine(dot,x,base,height*(.62+.58*rng()),rng,tree);
    }
    y+=height*.42;
  }
  // Snow-covered transmission cables dip between two poles on the right.
  if (w>620) {
    const pole=(x,y) => {
      line([x-1,y],[x-1,y+55],0x655888);
      line([x,y],[x,y+55],0x746598);
      line([x+1,y],[x+1,y+55],0xa895cf);
      for (const py of [y+3,y+10]) {
        line([x-10,py],[x+10,py],0x655888);
        line([x-10,py-1],[x+10,py-1],0xc7b5fa);
        for (const a of [-9,-4,4,9]) line([x+a,py-3],[x+a,py-1],0x706399);
      }
    };
    const px=w-88, py=h-41;
    for(let j=-1;j<=1;j++) {
      for(let x=-56; x<118; x++) {
        const t=x<0 ? x/56 : x/81;
        const y=py+j*2-(x<0 ? 4 : 49)*t-29*t*t;
        dot(px+x+j*6,y,0xcebcff);
        dot(px+x+j*6,y+1,0x8578ac);
      }
    }
    pole(px-56,py-25);
    pole(px,py);
    pole(px+81,py-78);
  }
  ctx.putImageData(data,0,0);
  // Retain only the small foreground cutout when the full sky buffer is released.
  const trees=new Uint32Array(pw*ph);
  for(let y=0;y<ph;y++){
    const i=(top+y)*w+left;
    trees.set(scene.subarray(i,i+pw),y*pw);
  }
  const original=new Uint32Array(dish.data.buffer);
  const patch=ctx.createImageData(pw,ph);
  const pixels=new Uint32Array(patch.data.buffer);
  function setDamage(level) {
    if(level)wreck(level,original,patch,cx-left,cy-top,radius/130,(horizon-cy)*130/radius);
    else pixels.set(original);
    for(let i=0;i<pixels.length;i++)pixels[i]=trees[i] || pixels[i] || sky[i];
    ctx.putImageData(patch,left,top);
  }
  setDamage(stage);
  return setDamage;
}
