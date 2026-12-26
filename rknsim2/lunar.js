// One unit = one pixel in the yard camera. Architecture is baked only when a
// module comes online. Only the crew, rover and beacons move between frames.
const ink = '#25244c', steel = '#656798', shade = '#40416f', alloy = '#989ed0',
  white = '#f5eeff', frost = '#c9cdf4', cyan = '#66f9ff', blue = '#337abc',
  gold = '#ffc66a', orange = '#e87651', red = '#fa685e';

function pen(ctx) {
  function rect(x,y,w,h,c) {
    ctx.fillStyle=c;
    ctx.fillRect(x,y,w,h);
  }
  function line(x,y,u,v,c) {
    const n=Math.max(Math.abs(u-x),Math.abs(v-y),1);
    for(let i=0;i<=n;i++)rect(Math.round(x+(u-x)*i/n),Math.round(y+(v-y)*i/n),1,1,c);
  }
  function oval(x,y,w,h,c) {
    for(let i=-h;i<=h;i++){
      const d=Math.round(w*Math.sqrt(1-(i/h)**2));
      rect(x-d,y+i,2*d+1,1,c);
    }
  }
  return {rect,line,oval};
}

function habitat(p,x,y,r,lights) {
  const {rect,line,oval}=p;
  const foot=y-17;
  oval(x+9,y,r+9,7,'#44416d99');
  // Horizontal bands of shaded glass under a segmented pressure shell.
  for(let j=0;j<=r;j++){
    const u=Math.round(Math.sqrt(r*r-j*j));
    const a=x-u, b=x+u, k=foot-j;
    rect(a-2,k,u*2+5,1,ink);
    rect(a,k,2*u+1,1,j>r*.76?'#79e5ff':j>r*.54?'#4aace5':j>r*.32?'#4175bb':'#304b94');
    const glint=Math.floor(u*.25);
    if(glint)rect(a,k,glint,1,j>r*.52?'#a5faff':'#54afdc');
    rect(b-glint,k,glint+1,1,j>r*.53?'#4581ca':'#323b81');
    for(const f of [-1,-.6,0,.6,1]){
      const xx=x+Math.round(u*f);
      rect(xx-1,k,3,1,shade);
      rect(xx-1,k,2,1,f>0?alloy:frost);
      rect(xx-1,k,1,1,f>0?frost:white);
    }
    if([.34,.68].some(f=>j===Math.floor(r*f))){
      rect(a,k,2*u+1,1,white);
      rect(a,k+1,2*u+1,1,steel);
    }
  }
  for(let i=-r+6;i<r-7;i+=5){
    const h=2+Math.abs(i*29%7);
    rect(x+i,foot-h,4,h,ink);
    rect(x+i+1,foot-h+1,2,1,cyan);
  }
  rect(x-6,foot-r-3,12,4,shade);
  rect(x-5,foot-r-3,10,2,white);
  rect(x-1,foot-r-9,2,6,ink);
  rect(x-1,foot-r-10,2,2,red);
  rect(x-r-4,foot,r*2+9,16,ink);
  rect(x-r-2,foot+2,r*2+5,11,alloy);
  rect(x-r-2,foot+4,r*2+5,8,shade);
  rect(x-r-4,foot+1,r*2+9,2,white);
  rect(x-r-1,foot+13,r*2+2,1,steel);
  for(let i=-r;i<r-4;i+=9){
    rect(x+i,foot+5,7,6,ink);
    rect(x+i+1,foot+6,5,3,lights?cyan:'#628bbc');
    rect(x+i+1,foot+6,4,1,lights?white:'#84b5d3');
    rect(x+i+3,foot+6,1,3,shade);
  }
  for(const s of [-1,1]){
    const xx=x+s*(r-6);
    rect(xx-2,foot,5,18,ink);
    rect(xx-1,foot+1,3,14,s<0?white:alloy);
    rect(xx-1,foot+5,3,3,orange);
    rect(xx-4,foot+17,9,2,shade);
  }
  // Recessed airlock and ramp.
  rect(x-10,y-20,21,20,ink);
  rect(x-8,y-19,17,17,frost);
  rect(x-6,y-17,13,15,steel);
  rect(x-5,y-15,11,14,ink);
  rect(x-4,y-12,9,11,blue);
  rect(x-3,y-12,7,11,lights?cyan:alloy);
  rect(x,y-12,1,11,shade);
  rect(x-4,y-17,9,2,gold);
  for(let i=0;i<7;i++){
    const d=6+(i>>1);
    line(x-d,y+i,x+d,y+i,i%2?steel:frost);
  }
}

function rocket(p,x,y){
  const {rect,line,oval}=p;
  oval(x+11,y,52,7,'#3839649e');
  rect(x-39,y-5,82,5,ink);
  rect(x-40,y-6,83,2,frost);
  for(let i=-35;i<40;i+=6)rect(x+i,y-3,3,2,gold);
  // Open gantry, with a walkway at the crew hatch and a striped mast.
  const m=x+24;
  for(let i=0;i<8;i++){
    const b=y-7-i*14;
    line(m,b,m+11,b-13,shade);
    line(m+11,b,m,b-13,steel);
    rect(m,b-13,12,2,shade);
    rect(m,b-14,12,1,alloy);
  }
  for(const j of [m,m+11]){
    rect(j-1,y-120,3,114,ink);
    rect(j-1,y-120,1,114,frost);
  }
  for(const d of [45,94]){
    rect(x+10,y-d,29,5,shade);
    rect(x+10,y-d,29,2,frost);
    rect(x+13,y-d-4,26,1,orange);
    for(let a=13;a<=39;a+=5)rect(x+a,y-d-4,1,4,orange);
  }
  rect(m-3,y-124,18,5,shade);
  rect(m-3,y-125,18,2,white);
  rect(m+5,y-136,2,11,shade);
  rect(m+5,y-137,2,2,red);
  for(let i=-1;i<=1;i++){
    rect(x+i*10-4,y-19,9,12,ink);
    rect(x+i*10-3,y-14,7,5,steel);
    rect(x+i*10-4,y-10,9,2,shade);
  }
  // Lit ceramic tiles, cylindrical right-hand shadow and a vermilion nose.
  for(let j=0;j<132;j++){
    const w=j<90?13:Math.max(0,Math.round(13-(j-90)**2/133));
    const k=y-18-j;
    rect(x-w-1,k,2*w+3,1,ink);
    const stripe=j>106||j<10||j===83||j===84;
    rect(x-w,k,w*2+1,1,stripe?red:frost);
    if(w<3)continue;
    rect(x-w+1,k,Math.floor(w*.5),1,stripe?'#ffa186':white);
    rect(x+Math.floor(w*.36),k,Math.ceil(w*.64)+1,1,stripe?'#bf4256':alloy);
    rect(x+w-2,k,3,1,stripe?'#872f51':steel);
  }
  for(const d of [33,78,104])rect(x-13,y-d,27,1,steel);
  oval(x-2,y-94,7,7,ink);
  oval(x-2,y-94,5,5,blue);
  rect(x-5,y-97,5,2,cyan);
  rect(x-5,y-95,2,2,white);
  rect(x+3,y-66,3,18,steel);
  for(let j=0;j<3;j++)rect(x-8,y-69+j*3,6,1,shade);
  for(let j=0;j<29;j++){
    const w=2+Math.floor(j*.34);
    for(const s of [-1,1]){
      const a=x+(s===1?13:-12-w);
      rect(a,y-43+j,w,1,ink);
      rect(a+1,y-42+j,w-2,1,s<0?red:'#be4154');
    }
  }
}

function solar(p,x,y){
  const {rect,line}=p;
  rect(x-3,y-19,7,19,shade);
  rect(x-2,y-18,2,16,frost);
  rect(x-11,y-3,23,4,ink);
  rect(x-9,y-3,19,2,alloy);
  for(let i=0;i<23;i++){
    const a=x-28+Math.floor((22-i)*.38);
    rect(a-1,y-32+i,52,1,ink);
    rect(a,y-33+i,50,1,i%11===0?frost:'#273466');
    if(i%11)for(let j=0;j<6;j++) {
      rect(a+1+j*8,y-33+i,7,1,i<10?'#3b5bad':'#374e9b');
      rect(a+j*8,y-33+i,1,1,alloy);
      if(i%3===1)rect(a+1+j*8,y-33+i,7,1,'#5382d3');
    }
  }
  line(x-28,y-10,x+21,y-10,steel);
}

export function drawStation(ctx,built,activity) {
  const p=pen(ctx), {rect,line,oval}=p;
  // Elliptical docking apron and its illuminated perimeter.
  oval(0,174,139,69,'#6965a2');
  oval(0,172,138,67,'#aaa6d4');
  oval(0,172,133,65,'#8986bd');
  oval(0,172,95,55,shade);
  oval(0,170,95,55,alloy);
  oval(0,170,91,53,steel);
  for(let i=0;i<40;i++){
    const a=Math.PI*i/20,x=Math.round(115*Math.cos(a)),y=172+Math.round(60*Math.sin(a));
    rect(x-2,y-1,4,2,i%5?frost:gold);
  }
  // Service tunnels and their structural rings.
  rect(-149,60,255,18,shade);
  rect(-149,60,255,5,frost);
  rect(-149,65,255,1,alloy);
  for(let i=-144;i<106;i+=10){
    rect(i,58,3,20,ink);
    rect(i,58,2,15,alloy);
    rect(i,58,2,6,white);
  }
  habitat(p,-132,77,28,activity>0);
  habitat(p,-23,89,57,true);
  rocket(p,110,80);
  for(const s of [-1,1]){
    const x=159*s;
    for(let i=0;i<3;i++){
      const y=129+i*42;
      oval(x+5,y,23,3,'#514879');
      solar(p,x,y);
    }
    for(let i=0;i<3;i++){
      // Three signal buoys per side light up as bases connect.
      const a=s*(70+i*18);
      rect(a-2,80,5,14,ink);
      rect(a-1,84,2,9,alloy);
      rect(a-3,77,7,6,shade);
      rect(a-2,78,5,3,i<built?cyan:'#837fac');
      rect(a-4,93,9,2,shade);
    }
    for(let i=0;i<4;i++){
      const a=s*(24+i*14);
      rect(a-3,235,7,4,shade);
      rect(a-2,235,5,2,i<activity?cyan:alloy);
    }
    for(let i=0;i<5;i++){
      const y=125+i*20, a=s*(130+Math.round(6*Math.cos(i)));
      rect(a-2,y-7,4,8,shade);
      rect(a-2,y-8,4,2,white);
      rect(a-1,y-6,2,2,gold);
    }
  }
  // Cables to the solar arrays and an expedition pennant.
  for(const s of [-1,1])for(let j=0;j<2;j++){
    line(s*(149+j*4),215,s*(128+j*4),229,shade);
    line(s*(128+j*4),229,s*(92+j*4),235,shade);
  }
  rect(-89,39,2,40,shade);
  rect(-89,39,1,40,white);
  rect(-87,40,15,9,red);
  rect(-85,42,11,2,white);
  rect(-81,44,3,3,white);
}

function astronaut(ctx,p,id,t) {
  const {rect,oval}=p;
  const a=id*2.4+t*(.092+id*.003)*(id%2?-1:1);
  const x=Math.round(Math.cos(a)*(113+(id*11)%14));
  const y=172+Math.round(Math.sin(a)*(67+(id*3)%7));
  const step=Math.sin(t*3+id*1.6), lift=Math.round(Math.max(0,Math.abs(step)*4-1));
  const stride=Math.round(2*step);
  const trim=[orange,blue,red,'#49b6bd'][id%4];
  oval(x,y,6-lift,1,'#494879aa');
  ctx.save();
  ctx.translate(x,y-lift);
  ctx.scale(Math.sin(a)*(id%2?-1:1)<0?1:-1,1);
  for (const s of [-1,1]){
    rect(s*stride-1,-5,3,4,alloy);
    rect(s*stride-1,-2,4,2,ink);
  }
  rect(-5,-11,3,7,shade);
  rect(-5,-11,2,5,alloy);
  rect(-3,-11,7,8,ink);
  rect(-2,-11,5,7,frost);
  rect(-2,-8,5,2,trim);
  rect(-2-stride,-8,2,3,white);
  rect(-2-stride,-5,2,1,ink);
  rect(-4,-16,9,6,ink);
  rect(-3,-17,7,8,ink);
  rect(-2,-16,5,6,white);
  rect(-3,-15,7,5,frost);
  rect(-1,-15,6,5,ink);
  rect(0,-14,4,3,'#c36942');
  rect(0,-14,4,2,gold);
  rect(0,-14,2,1,white);
  rect(-3,-13,1,2,trim);
  ctx.restore();
}

export function drawCrew(ctx,t,people) {
  const p=pen(ctx), {rect,oval}=p;
  for(let i=0;i<people;i++)astronaut(ctx,p,i,t);
  // The rover crosses the apron, slows at each end and turns back.
  const x=Math.round(166*Math.cos(t*.154)),y=252+Math.round(6*Math.sin(t*.31));
  oval(x+2,y,19,3,'#514c80');
  rect(x-14,y-10,29,8,ink);
  rect(x-13,y-10,27,4,frost);
  rect(x-12,y-6,25,2,orange);
  rect(x-6,y-17,14,7,frost);
  rect(x-5,y-16,12,5,shade);
  rect(x-4,y-15,9,2,cyan);
  rect(x-11,y-22,1,12,ink);
  rect(x-12,y-23,3,2,gold);
  for(let i=-1;i<=1;i++){
    oval(x+10*i,y-3,4,4,ink);
    oval(x+10*i,y-3,2,2,steel);
    rect(x+10*i+(Math.floor(t*6)%3)-1,y-4,1,2,frost);
  }
  if(Math.sin(t*3)>0) {
    rect(139,-58,3,3,red);
    rect(140,-58,1,1,white);
    rect(-24,21,2,2,red);
    rect(x-12,y-23,3,2,red);
  }
}
