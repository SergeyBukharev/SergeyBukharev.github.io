// Painted once into the far parallax layer at the game's logical pixel scale.
function mix(a,b,t) {
  t=Math.max(0,Math.min(1,t));
  const part=(a,b)=>Math.round((a&255)*(1-t)+(b&255)*t);
  return part(a>>16,b>>16)<<16 | part(a>>8,b>>8)<<8 | part(a,b);
}

function painter(ctx,w,h) {
  const frame=ctx.createImageData(w,h), data=frame.data;
  let seed=62717;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
  function dot(x,y,c) {
    x=Math.round(x); y=Math.round(y);
    if(x<0||x>=w||y<0||y>=h) return;
    const i=(y*w+x)*4;
    data[i]=c>>16; data[i+1]=(c>>8)&255; data[i+2]=c&255; data[i+3]=255;
  }
  function line(x,y,u,v,c) {
    const n=Math.ceil(Math.max(1,Math.abs(x-u),Math.abs(y-v)));
    for(let i=0;i<=n;i++) dot(x+(u-x)*i/n,y+(v-y)*i/n,c);
  }
  return {w,h,rand,dot,line,frame};
}

// Coastlines in orthographic projection, looking towards the eastern Atlantic.
const coasts=[
  [[-35,-27],[-20,-29],[-9,-33],[12,-31],[14,-26],[28,-22],[43,-24],[46,-15],
   [55,0],[65,1],[50,17],[45,28],[48,37],[39,41],[38,50],[31,58],[29,65],
   [19,73],[11,75],[3,60],[0,48],[1,33],[-7,19],[-7,12],[-21,8],[-32,12],
   [-47,4],[-56,-7],[-46,-15],[-46,-21],[-39,-22]],
  [[-30,-37],[-31,-45],[-20,-46],[-26,-54],[-18,-53],[-12,-59],[1,-62],[3,-70],
   [10,-66],[23,-76],[24,-84],[48,-80],[58,-74],[61,-68],[69,-68],[81,-51],
   [89,-39],[96,-16],[89,-5],[86,-1],[80,-12],[72,-19],[67,-16],[62,-21],
   [51,-19],[40,-29],[24,-29],[17,-34],[10,-34],[9,-43],[2,-46],[5,-38],
   [-4,-41],[-10,-48],[-17,-46],[-20,-39]],
  [[39,-27],[54,-24],[58,-15],[71,-13],[62,-6],[56,-5],[47,-17]],
  [[-83,-43],[-73,-58],[-56,-53],[-58,-45],[-67,-40],[-71,-30],[-79,-23],[-88,-26]],
  [[-83,14],[-74,13],[-61,21],[-52,26],[-59,34],[-65,47],[-74,58],[-81,44],[-86,24]],
  [[-60,-65],[-53,-79],[-28,-87],[-19,-80],[-30,-72],[-41,-62]],
  [[-1,-73],[13,-84],[24,-81],[16,-76],[5,-69],[-4,-69]],
  [[51,38],[58,31],[55,47],[51,49]], [[-20,-56],[-19,-64],[-15,-59],[-14,-56]],
  [[-26,-58],[-23,-62],[-22,-58]]
];

// Value noise for clouds, coastlines and rock facets. The same sky returns on reload.
function noise(x,y) {
  const a=Math.floor(x), b=Math.floor(y);
  const u=x-a, v=y-b;
  function sample(x,y) {
    let s=Math.imul(x,374761393)+Math.imul(y,668265263);
    s=Math.imul(s^(s>>>13),1274126177);
    return ((s^(s>>>16))>>>0)/4294967296-.5;
  }
  return (sample(a,b)*(1-u)+sample(a+1,b)*u)*(1-v)+(sample(a,b+1)*(1-u)+sample(a+1,b+1)*u)*v;
}

function globe({dot,rand},cx,cy,r) {
  // Rasterise the land mask separately so the light and clouds can cross its edges.
  const land=new Uint8Array(201*201);
  for(const shape of coasts) {
    for(let y=-100;y<=100;y++){
      const crossings=[];
      for(let i=0;i<shape.length;i++){
        const [x0,y0]=shape[i], [x1,y1]=shape[(i+1)%shape.length];
        if((y0>y)!==(y1>y))crossings.push(Math.round(x0+(x1-x0)*(y-y0)/(y1-y0)));
      }
      crossings.sort((a,b)=>a-b);
      for(let i=0;i<crossings.length;i+=2) {
        const base=(y+100)*201+100;
        land.fill(1,base+crossings[i],base+crossings[i+1]+1);
      }
    }
  }
  for(let y=-r-2;y<=r+2;y++)for(let x=-r-2;x<=r+2;x++){
    const d=Math.hypot(x,y);
    if(d>r+2) continue;
    const z=Math.sqrt(Math.max(0,r*r-d*d));
    const sun=(.47*z-.7*x-.55*y)/r;
    const day=Math.round(Math.min(1,Math.max(0,sun*1.7+.08))*7)/7;
    const u=(x*.974+y*.226)*100/r, v=(y*.974-x*.226)*100/r;
    const warp=noise(u*.18,v*.18)*7+rand()*2-1;
    const continent=land[Math.round(v+warp+100)*201+Math.round(u+warp+100)];
    let color=continent ? mix(0x384583,0x79dab5,day) : mix(0x26296a,0x358beb,day);
    if(continent && noise(u*.08,v*.1)>.11) color=mix(color,0xf5ebb9,.43*day);
    if(!continent && z>10 && sun>.83) color=mix(color,0x60d8fa,.41);
    // Cloud belts wrap around the sphere. Curl two of the fronts into storms.
    const dx=u+(v>0?26:46), dy=v-(v>0?43:-31);
    const whirl=Math.max(0,1-Math.hypot(dx,dy)/35)**2*5;
    const a=u+dx*(Math.cos(whirl)-1)-dy*Math.sin(whirl);
    const b=(v+dy*(Math.cos(whirl)-1)+dx*Math.sin(whirl))*(1+u*u*.000032)+z*.28;
    const clouds=noise(a*.033,b*.14+Math.sin(a*.075)+warp*.11)+noise(a*.12,b*.25)*.45;
    if(clouds>.16||Math.abs(v)>83+warp) {
      const white=mix(0x485394,0xf6ffff,day);
      color=mix(color,white,clouds>.25 || Math.abs(v)>86 ? .94 : .55);
    }
    if(d>r-5)color=mix(color,0x9df4ff,(d-r+5)*.14*day);
    if(d>r-1)color=mix(0x5152b0,0xe5ffff,day);
    if(d>r+.5)color=mix(0x403b83,0x78cfff,day);
    dot(cx+x,cy+y,color);
  }
}

function space(p,horizon,hudBottom) {
  const {w,h,dot,line,rand}=p;
  const portrait=w-24<=h;
  // In portrait the balance sits over the middle of the sky. Place the globe
  // below the readout, or to its left if the viewport is nearly square.
  const beside=portrait && horizon-hudBottom<42;
  const room=portrait ? (beside ? 24 : (horizon-hudBottom-14)/2) : horizon*.4;
  const radius=Math.round(Math.min(75,room));
  const cx=beside?42:Math.round(w/2-(portrait?73:Math.max(0,Math.min(25,(w-620)*.2))));
  const offset=portrait ? (beside ? 5 : 2) : Math.min(20,horizon*.13);
  const cy=Math.round(horizon-radius-offset);
  for(let y=0;y<horizon+34;y++) {
    const base=mix(0x151636,0x775fa9,(y/(horizon+34))**1.55);
    for(let x=0;x<w;x++){
      const glow=1-((cx-x)**2+(cy-y)**2)/(radius*radius);
      const band=Math.max(0,1-Math.abs(y-horizon*.72+(x-w*.32)*.32)/69);
      let c=base;
      if(band>0)c=mix(base,0x9a76ce,band*(.12+noise(x/62,y/30)*.2+noise(x/31,y/9)*.12));
      if(glow>-.9)c=mix(c,0x619ef3,.55*((glow+.9)/.9)**3);
      dot(x,y,c);
    }
  }
  for(let i=0;i<w*horizon/168;i++) {
    const x=Math.floor(rand()*w),y=Math.floor(rand()*horizon);
    const glow=rand();
    if(glow>.973){
      line(x-2,y,x+2,y,0x797ccb); line(x,y-2,x,y+2,0x9698ec);
    }
    dot(x,y,mix(0x5d5597,0xfff3ff,glow));
  }
  globe(p,cx,cy,radius);
  return {cx,radius};
}

function peaks({w,dot,rand},base,depth,planet) {
  const colors=[
    [0x8b76b9,0xab95da,0xceabe6,0xf7d9ff],
    [0x625897,0x8275bd,0xb198e6,0xe6caff],
    [0x514983,0x7466aa,0x947ecb,0xbba3ef]
  ][depth];
  const phase=depth*317;
  const scale=[34,23,13][depth];
  const edge=[];
  for(let x=0;x<w;x++){
    const t=x+phase;
    const crags=1.5*Math.abs(noise(t/115,12))+.62*noise(t/37,1)+.35*noise(t/12,58)+.12*noise(t/4,17);
    const valley=Math.min(1,Math.abs(x-planet.cx)/(planet.radius*1.7));
    edge[x]=Math.round(base-[42,21,9][depth]-scale*crags*(depth?1:valley)+rand()*1.4);
  }
  for(let x=0;x<w;x++){
    const y0=edge[x];
    for(let y=y0;y<=base;y++) {
      const dy=y-y0, u=x+dy*.55+phase;
      const ridge=noise(u*.06,y*.035)+noise(u*.19,y*.085)*.51+rand()*.12;
      const slope=(edge[Math.max(0,x-4)]-edge[Math.min(w-1,x+4)])*.045;
      const light=ridge+slope+.095-dy*.01;
      let tone=light>.39?2:light>.06?1:0;
      if(dy<=1&&slope>-.04)tone=dy===0?3:2;
      dot(x,y,colors[tone]);
    }
  }
}

function station({dot,line,rand},x,y,dir) {
  const shadow=0x453b74, steel=0x7866a8, light=0xc9b6f8;
  const beam=(u,v,a,b,c)=>line(x+dir*u,y+v,x+dir*a,y+b,c);
  // Two tiny lit pressure domes behind the receiver.
  for(const [u,r] of [[26,9],[-48,12]]) {
    for(let i=-r;i<=r;i++){
      const crown=-7-Math.round(Math.sqrt(r*r-i*i));
      beam(u+i,0,u+i,crown,i*dir<0?steel:shadow);
      beam(u+i,crown,u+i,crown,light);
      if(i%3)beam(u+i,-9,u+i,-10,0xffccbc);
    }
    for(const a of [-1,1])beam(u+a*2,-7-r,u+a*r*.6,-11,0x9e8bd1);
  }
  for(let i=-50;i<53;i+=10){
    const high=2+Math.floor(rand()*8);
    for(let j=0;j<9;j++)beam(i+j,0,i+j,-high,j<3?steel:shadow);
    beam(i,-high,i+8,-high,light);
    if(rand()>.32)beam(i+2,-high+3,i+4,-high+3,0xffbfaa);
  }
  for(const a of [-34,-30,29]){
    const top=a===-34?-41:a===-30?-26:-18;
    beam(a,0,a,top,shadow);
    beam(a-2,top+6,a+2,top+6,steel);
    dot(x+a*dir,y+top,0xff968f);
    dot(x+a*dir,y+top-1,0xffedbc);
  }
  for(let i=-1;i<=1;i+=2)beam(i*8,-4,i*2,-22,shadow);
  beam(0,-22,0,-4,shadow);
  // Shallow tilted parabolic dish, feed arm and support braces.
  for(let i=-17;i<=17;i++) {
    const v=-19+i*.48-i*i*.029;
    beam(i,v,i,v-2,shadow);
    beam(i,v-3,i,v-3,light);
  }
  beam(-16,-37,9,-39,shadow);
  beam(16,-21,9,-39,shadow);
  beam(7,-39,10,-39,0xff9c89);
}

function plain(p,base) {
  const {w,h,dot,line,rand}=p;
  for(let y=base;y<h;y++){
    const d=y-base;
    const c=d<126 ? mix(0xb0a1da,0x857ebe,d/126):mix(0x857ebe,0x524e86,(d-126)/300);
    line(0,y,w-1,y,c);
  }
  for(let i=0;i<w*(h-base)/120;i++){
    const x=rand()*w,y=base+rand()*(h-base);
    line(x,y,x+rand()*11,y,rand()>.5 ? 0x9387c6:0x8176b5);
  }
  function crater(x,y,r) {
    const k=.18+Math.min(.23,(y-base)/850);
    for(let j=-Math.ceil(k*r*1.35);j<=k*r*1.35;j++)for(let i=-r*1.3;i<=r*1.3;i++) {
      const t=Math.hypot(i,j/k)/r+noise((x+i)*.16,j*.18)*.15;
      if(t>1.14)continue;
      const lit=i+j/k<0;
      let c=t>1?lit?0xc4aee8:0x695d9b : lit?0x594e8e:0xa297d5;
      if(Math.hypot(i-r*.13,j/k-r*.13)<r*.71)c=0x7368a7;
      dot(x+i,y+j,c);
    }
  }
  for(const sign of [-1,1]){
    for(let n=0;n<(w/2-244)/38;n++){
      const x=w/2+sign*(241+rand()*(w/2-247));
      const y=base+18+n*61+rand()*26;
      const r=Math.floor(13+rand()*24);
      crater(x,y,r);
      crater(x-sign*r*.82,y+r*.57,Math.ceil(r*.25));
      crater(x+sign*r*.49,y-r*.59,Math.ceil(r*.18));
    }
    const x=w/2+sign*143;
    crater(x,base+248+sign*17,sign===1?28:41);
    crater(x+36,base+236+sign*17,7);
  }
  for(let i=0;i<w*(h-base)/1000;i++){
    const x=Math.floor(rand()*w),y=Math.floor(base+rand()*(h-base));
    if(Math.abs(x-w/2)<212&&y<base+214)continue;
    const r=Math.floor(1+rand()**4*Math.min(9,(y-base)/28));
    line(x-r,y,x+r*2.7,y,0x504779);
    for(let j=-r;j<=r;j++){
      const height=Math.ceil((r-Math.abs(j+.18*r)*.72)*.82);
      line(x+j,y,x+j,y-height,j>0?0x544b83:0x8073ae);
      dot(x+j,y-height,j>0?0x8b7ab8:0xc8b5f0);
    }
  }
}

export function drawLunarSky(ctx,w,h,horizon,hudBottom=230) {
  const p=painter(ctx,w,h);
  const base=horizon+34;
  const planet=space(p,horizon,hudBottom);
  peaks(p,base,0,planet);
  peaks(p,base,1,planet);
  station(p,Math.round(w/2)-Math.min(234,Math.round(w*.34)),base-11,1);
  station(p,Math.round(w/2)+Math.min(269,Math.round(w*.38)),base-9,-1);
  peaks(p,base,2,planet);
  plain(p,base);
  ctx.putImageData(p.frame,0,0);
}
