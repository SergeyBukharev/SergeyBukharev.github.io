// One logical pixel is one sample of the courtyard canvas. Apart from the
// disappearing lights, every chip and fracture belongs to a fixed address.
const palette = {
  snow: '#dfd3ff', ice: '#c6b8f9', shade: '#aea0e5', drift: '#d3c5ff',
  wall: '#9384c2', lintel: '#a99bd9', dusk: '#7e70ad', stone: '#695c98',
  slate: '#554a80', ink: '#423963', glass: '#514878', violet: '#75689f',
};
const lamps = ['#ffe7ba', '#ffcaab', '#fff0ca', '#ffb6ae', '#ffceec'];
const clamp = n => Math.max(0, Math.min(1, n));

export function drawHouse(ctx, x, y, kind, damage = 0) {
  const back = kind === 'back', right = kind === 'right';
  const w = back ? 202 : 64, h = back ? 96 : 156;
  const {snow, ice, shade, drift, wall, lintel, dusk, stone, slate, ink, glass, violet} = palette;
  const seed = back ? 739 : right ? 119 : 13;
  const d = clamp(damage);
  const hash = (i, mod) => {
    const a = Math.imul(i + seed, 0x45d9f3b);
    const b = Math.imul(a ^ a >>> 16, 0x45d9f3b);
    return ((b ^ b >>> 16) >>> 0) % mod;
  };
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  if (right) { ctx.translate(w, 0); ctx.scale(-1, 1); }
  const box = (x, y, width, height, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  };
  const dot = (x, y, color) => box(x, y, 1, 1, color);
  function line(x, y, x2, y2, color) {
    const n = Math.max(Math.abs(x2 - x), Math.abs(y2 - y));
    if (!n) return dot(x,y,color);
    for (let i=0;i<=n;i++) dot(x + Math.round((x2-x)*i/n), y + Math.round((y2-y)*i/n), color);
  }
  function aerial(x, y) {
    box(x, y-10, 1, 12, violet);
    box(x-5, y-7, 11, 1, dusk);
    box(x-3, y-9, 1, 5, wall);
    box(x+3, y-9, 1, 5, wall);
    line(x, y-5, x-5, y, wall);
    line(x, y-5, x+4, y, wall);
    box(x-5, y-8, 5, 1, snow);
    box(x+1, y, 6, 1, shade);
  }
  function flue(x, y, width, height) {
    box(x+3, y+3, width, height-1, shade);
    box(x, y, width, height, wall);
    box(x+width-4, y+2, 4, height-2, dusk);
    box(x+1, y+height-2, 3, 1, lintel);
    box(x, y, width, 5, drift);
    box(x, y, width, 1, snow);
    box(x+2, y+4, 3, 2, ice);
    box(x+3, y+6, 1, 2, ice);
    if (height>10) {
      box(x+width-6, y-2, 2, 8, wall);
      box(x+width-7, y-2, 4, 1, slate);
      box(x+width-7, y-3, 4, 1, snow);
      box(x+width-3, y+6, 1, height-7, stone);
    }
  }
  function roof(x, y, width, height) {
    box(x, y, width, height, shade);
    box(x, y, width, 1, snow);
    box(x+1, y+2, width-2, height-2, ice);
    box(x+1, y+1, width-2, 2, lintel);
    box(x+1, y+2, width-2, 1, shade);
    // Horizontal wind-carved drifts on a flat concrete roof.
    for (let i=0;i<18;i++) {
      const a=x+3+hash(i,width-24), b=y+4+hash(i+30,height-12);
      const color=hash(i+51,6) ? drift : '#bcb0f1';
      box(a,b,10+hash(i+92,12),2,color);
      box(a+3,b-1,5+hash(i+19,11),4,color);
      box(a+6,b-2,3+hash(i+55,6),6,color);
    }
    box(x, y+height-4, width, 4, shade);
    box(x, y+height-5, width, 2, drift);
    box(x, y+height-5, width, 1, snow);
    box(x+1, y+height-1, width-2, 1, wall);
    for (let i=0;i<width-3;i+=3) {
      const icicle=hash(i+61,7);
      if (icicle<3) box(x+i+1,y+height-3,1,icicle+1,ice);
    }
  }
  function panels(x, y, cols, rows, cw, ch) {
    const fill=back ? [[wall,'#988ac7'],['#887bb9','#8d7eba'],[stone,'#70639d']]
                    : [['#8879b5','#8374b0'],['#786ba5','#7365a1'],['#62558e',stone]];
    for (let i=0;i<cols;i++) for(let j=0;j<rows;j++) {
      const a=x+i*cw, b=y+j*ch;
      box(a,b,cw,ch,fill[j][hash(a+b,2)]);
      box(a,b,1,ch,'#b4a5dd88');
      box(a,b,cw,1,'#d5c6ff55');
      box(a+1,b+ch-1,cw-1,1,'#493c7852');
      for(let k=0;k<5;k++)dot(a+hash(a*k+b,cw),b+hash(k+b*9+a,ch),'#46387321');
    }
  }
  function windowPane(x, y, width, height, powerOff) {
    const id=x*7+y;
    const on=d < powerOff;
    const light=lamps[hash(id+2,lamps.length)];
    const frame=on ? '#bda4b8' : wall;
    if (on) box(x-2,y-2,width+4,height+4,'#ffbbb32e');
    box(x-1,y-1,width+2,height+2,lintel);
    box(x-1,y-1,width+1,height+1,slate);
    box(x,y,width,height,on?light:glass);
    box(x,y,width,1,on?'#eb9f9d':ink);
    if (on) {
      box(x,y+2,width,2,'#ffffe447');
      if (hash(id+1,3)===0) { // Drawn curtains
        box(x,y,2,height,'#c17f9b');
        box(x+width-2,y,2,height,'#c17f9b');
        box(x+2,y,1,3,'#de939e');
        box(x+width-3,y,1,3,'#de939e');
      }
      if(hash(id+17,3)===1) {
        box(x+1,y+height-2,2,2,stone);
        dot(x+2,y+height-3,slate);
      } else if(hash(id+17,3)===2) {
        box(x+width-2,y+height-2,1,2,violet);
        dot(x+width-3,y+height-3,stone);
      }
    } else {
      box(x+1,y+1,1,height-2,'#756799');
    }
    for(let i=3;i<width-1;i+=4)box(x+i,y,1,height,frame);
    if(hash(id+19,3))box(x,y+2,width,1,frame);
    box(x-2,y+height,width+4,1,on?snow:ice);
    box(x-1,y+height+1,width+2,1,stone);
  }
  function balcony(x, y, width, on, color) {
    box(x,y,width,18,stone);
    windowPane(x+2,y+3,width-4,6,on);
    box(x+1,y+10,width-2,7,color);
    box(x+1,y+9,width-2,1,shade);
    box(x,y,width,1,ice);
    box(x,y+1,width,1,wall);
    for(let i=3;i<width-2;i+=4)box(x+i,y+11,1,5,'#4d407530');
  }
  function entry(x) {
    for(let j=0;j<2;j++) {
      box(x,37+18*j,10,17,wall);
      for(let i=0;i<3;i++){
        const y=39+18*j+i*5;
        box(x+1,y-1,8,4,shade);
        box(x+2,y,6,2,d<.34&&j===1&&i===1?lamps[1]:slate);
      }
    }
    box(x-1,75,12,17,slate);
    box(x,78,10,14,ink);
    box(x+1,79,8,13,glass);
    box(x+5,79,1,13,ink);
    box(x+1,77,8,1,d<.45?lamps[0]:violet);
    dot(x+4,86,shade);
    box(x-3,74,16,3,stone);
    box(x-3,74,16,1,ice);
    box(x-1,92,12,3,stone);
    box(x,93,10,1,wall);
  }
  function shops() {
    const pharmacy=d<.32, market=d<.53;
    box(47,73,109,19,slate);
    for (const x of [48,84,102,120,138]) {
      const on=x<100?pharmacy:market;
      const tint=x<100?'#cefff3':'#ffe6db';
      box(x+1,78,15,13,on?tint:glass);
      box(x+1,78,15,1,on?'#ffaebc':ink);
      for(let i=0;i<15;i++) {
        const sy=89-hash(x+i,4);
        box(x+1+i,sy,1,91-sy,on?['#aa8aad','#d89aa8','#b7a2ce'][hash(x+i,3)]:slate);
      }
      box(x+1,83,15,1,stone);
      box(x+8,78,1,13,stone);
      box(x+1,86,15,1,violet);
      if (on)box(x,80,17,10,'#ffdad529');
      box(x,77,17,1,wall);
      box(x+1,92,16,1,on?'#edcef4':wall);
    }
    box(63,81,19,13,stone);
    box(67,83,11,11,pharmacy?'#e3fff2':glass);
    box(68,84,3,10,pharmacy?'#9eb0bd':slate);
    box(73,84,3,10,pharmacy?'#abaac7':slate);
    box(61,80,22,3,slate);
    box(61,80,22,1,ice);
    box(65,74,15,8,pharmacy?'#658f9f':stone);
    const green=pharmacy?'#dbfff5':dusk;
    box(69,77,7,2,green);
    box(71,75,3,6,green);
    if(pharmacy)box(68,74,9,8,'#bfffea34');
    box(64,94,17,1,dusk);
    box(47,74,15,3,pharmacy?'#86b1b3':violet);
    box(101,74,55,2,market?'#ffc5ae':violet);
    box(120,72,14,7,stone);
    const neon=market?'#fff4d9':dusk;
    ['1110101','0010101','1110111','1000001','1110001'].forEach((row,j)=>{
      for(let i=0;i<7;i++)if(row[i]==='1')dot(123+i,73+j,neon);
    });
    for(const x of [50,54,57,86,89,94])box(x,75,2,1,pharmacy?snow:dusk);
    box(141,80,1,11,violet);
    box(150,80,1,11,violet);
    box(138,91,17,2,stone);
    box(137,93,19,1,dusk);
  }
  function facade() {
    box(7,34,188,59,slate);
    panels(7,36,10,3,19,18);
    box(195,36,2,57,stone);
    box(7,90,188,3,slate);
    for(const x of [0,195]) {
      box(x,22,7,54,stone);
      for(let j=0;j<3;j++) {
        const y=25+17*j;
        box(x,y,7,9,glass);
        box(x+2,y,1,9,wall);
        box(x+5,y,1,9,wall);
        box(x,y+8,7,8,j===2?'#a7779c':wall);
        box(x,y+8,7,1,ice);
      }
      box(x,21,7,4,shade);
      box(x,20,7,2,snow);
    }
    roof(7,5,188,32);
    flue(27,3,16,18);
    flue(157,3,16,18);
    for(const [x,y] of [[51,21],[69,12],[131,21]])flue(x,y,16,7);
    aerial(118,20);
    entry(31);entry(162);
    for(const [x,y,off] of [[14,41,.12],[14,59,.41],[51,41,.01],[51,59,.24],
         [69,41,.49],[69,59,0],[125,41,.19],[125,59,0],[144,41,.28],[144,59,.38],
         [182,41,.52],[182,59,.08],[14,77,0],[182,77,.31]]) {
      windowPane(x,y,(x===69||x===125)?11:7,7,off);
    }
    balcony(83,37,19,.16,dusk);
    balcony(102,37,19,0,'#a977a7');
    balcony(83,55,19,0,wall);
    balcony(102,55,19,.28,dusk);
    // Small dish and its bracket over the corner store.
    box(141,54,1,7,slate);
    box(138,52,6,5,shade);
    box(139,51,4,7,shade);
    box(139,52,3,1,ice);
    shops();
    for (const x of [9,192]) {
      box(x,37,1,53,stone);
      box(x+1,37,1,52,lintel);
      box(x-1,89,2,3,stone);
    }
  }
  function gable() {
    box(0,3,57,151,slate);
    // The glazed galleries face the courtyard.
    for (let i=0;i<7;i++) {
      const y=9+19*i;
      box(56,y,8,19,stone);
      box(56,y,8,1,drift);
      const lit=hash(i,3)===1 && d<(i+1)*.063;
      box(57,y+1,7,8,lit?lamps[i%lamps.length]:glass);
      box(59,y+1,1,8,lintel);
      box(61,y+1,1,8,lintel);
      box(57,y+9,7,8,i===5?'#a57da9':wall);
      box(56,y+9,8,1,ice);
    }
    box(0,93,57,60,stone);
    panels(0,93,3,3,19,20);
    box(1,151,55,4,slate);
    for(const x of [2,54]){
      box(x,93,1,59,stone);
      box(x+1,93,1,58,wall);
      box(x-1,150,2,4,slate);
    }
    for(let i=0;i<3;i++) {
      const y=99+i*20;
      windowPane(25,y,7,8,(right?[.22,0,.01]:[.45,.12,.01])[i]);
      if(i!==1) {
        const x=i===0?44:9;
        box(x,y,5,4,violet);
        box(x,y,5,1,shade);
        box(x+1,y+2,3,1,slate);
      }
    }
    roof(0,1,57,94);
    flue(6,10,31,12);
    flue(8,73,right?20:28,11);
    flue(41,24,8,8);
    aerial(24,16);
    if(right){
      flue(33,73,14,11);
      aerial(27,68);
    }else{
      flue(39,68,8,8);
      box(34,30,3,7,wall);
      box(33,30,5,2,snow);
    }
  }

  // Grow each fracture along the same fault on every redraw.
  function fracture(a,b,progress,length) {
    if(progress<=0)return;
    let px=a, py=b;
    for(let i=0;i<Math.floor(length*clamp(progress));i++) {
      const dx=hash(i*33+a,3)-1;
      const next=px+dx*(1+hash(b+i,2));
      box(Math.min(px,next),py,1+Math.abs(next-px),1,slate);
      if(i%6===1) {
        const sign=hash(i+a,2)?1:-1;
        line(px,py,px+sign*3,py+2,stone);
        dot(px+sign*3,py+3,stone);
      }
      dot(px+1,py,wall);
      dot(px,py,ink);
      px=next;py++;
    }
  }
  function cracked() {
    const count=back?8:4;
    for(let i=0;i<count;i++) {
      const a=back?18+23*i:8+i*13;
      const b=h-63+hash(i+122,25);
      fracture(a,b,(d-.15-hash(i+31,40)/100)*3.2,36);
    }
    if(d<.28)return;
    for(let i=0;i<(d-.28)*w*.9;i++) {
      const a=back?8+hash(313*i,w-18):hash(313*i,w-12);
      const b=h-55+hash(i+741,47);
      box(a,b,2+hash(i,3),2,stone);
      box(a+1,b+1,2,2,slate);
      dot(a+1,b+1,ink);
    }
  }
  const collapse=clamp((d-.43)/.57);
  // Each bay gives way at a different time. Integer clipping avoids
  // half-transparent diagonal seams along the torn roofline.
  function breakLine() {
    const heights=[];
    for(let i=0;i<w;i++) {
      const section=Math.floor((i+hash(Math.floor(i/5),5))/13);
      const sub=Math.floor(i/4);
      const delay=hash(section+44,42)/100;
      const t=clamp((collapse-delay)/(1-delay));
      const edge=hash(section+56,21)+hash(sub+866,7)+hash(i+146,3);
      const balcony = i>=w-7 || (back && i<7);
      heights.push(Math.floor((balcony?h+1:h-7-edge)*t));
    }
    ctx.beginPath();
    ctx.moveTo(0,h);
    for(let i=0;i<w;i++) {
      ctx.lineTo(i,heights[i]);
      ctx.lineTo(i+1,heights[i]);
    }
    ctx.lineTo(w,h);
    ctx.closePath();
    ctx.clip();
    return heights;
  }
  function rubble(heights) {
    // Broken brick, steel rods and the shadow of each exposed slab.
    const minX=back?7:0,maxX=w-7;
    for(let i=minX;i<maxX;i++) {
      const y=heights[i];
      if(y<8)continue;
      const deep=hash(i+98,5)+2;
      box(i,y,1,deep,hash(i,3)?slate:ink);
      box(i,y,1,2,hash(i,5)?wall:stone);
      dot(i,y,hash(i+9,4)?shade:ice);
      if(hash(i*3+77,7)===1) {
        const dx=hash(i+991,9)-4;
        const m=Math.min(y,3+hash(i+49,7));
        line(i,y+1,i+dx,y-m,slate);
        dot(i+dx+1,y-m,dusk);
      }
    }
    for(let i=0;i<w*collapse*.77;i++) {
      const a=1+hash(i+993,w-9);
      const b=h-1-hash(i+472,4+Math.floor(12*collapse));
      const width=2+hash(i+385,6);
      box(a,b,width,3,slate);
      box(a,b,width,2,[stone,dusk,wall,'#aa82a8'][hash(i+92,4)]);
      box(a+1,b-1,width-1,1,hash(i*3+341,4)?lintel:ice);
      dot(a,b+2,ink);
    }
    for(let i=0;i<w*collapse/22;i++){
      const a=hash(i+277,w-16), b=h-7-hash(i+20,9);
      const sign=hash(i,2)?1:-1;
      for(let j=0;j<12;j++){
        const py=b+Math.floor((j-6)/3)*sign;
        box(a+j,py,1,4,stone);
        box(a+j,py,1,2,wall);
        dot(a+j,py-1,j%7?ice:shade);
        dot(a+j,py+3,ink);
      }
    }
  }
  if (collapse>0) ctx.save();
  const heights=collapse>0?breakLine():null;
  if (back) facade(); else gable();
  if (d>.15) cracked();
  if (heights) {
    ctx.restore();
    rubble(heights);
  }
  ctx.restore();
}
