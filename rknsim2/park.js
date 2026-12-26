// Integer coordinates, relative to the centre of the apartment block's roof.
function pen(ctx) {
  const rect = (x,y,w,h,c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x),Math.round(y),w,h);
  };
  function line(x,y,u,v,c) {
    const d = Math.max(1, Math.abs(u-x), Math.abs(v-y));
    for (let i=0; i<=d; i++) rect(x+(u-x)*i/d,y+(v-y)*i/d,1,1,c);
  }
  function oval(x,y,rx,ry,c) {
    for (let i=-ry; i<=ry; i++) {
      const dx = Math.round(rx * Math.sqrt(1 - (i/(ry+.2))**2));
      rect(x-dx,y+i,dx*2+1,1,c);
    }
  }
  return {rect,line,oval};
}

const shadow='#978cd2', iron='#64598e', light='#eee5ff', ice='#d4caff';

export function ground(ctx) {
  const {rect,line,oval} = pen(ctx);
  let seed = 41;
  const random = max => {
    seed = seed * 16807 % 2147483647;
    return Math.floor(seed / 2147483647 * max);
  };

  // Irregular banks of snow, a packed path and the cold shadow of the flats.
  for(let x=-182;x<186;x+=12) {
    const edge = Math.max(0,Math.abs(x)-90);
    const top=18+edge*.68+random(6);
    rect(x,top,14,270-Math.round(top)-random(10),'#b2a4e7');
    oval(x,256-edge*.13,20+random(8),16+random(8),'#afa2ea');
  }
  rect(-161,83,322,174,'#b1a6ef');
  rect(-150,99,300,141,'#aca1e7');
  rect(-147,109,294,130,'#b6abf1');
  rect(-126,114,252,113,'#c0b5f9');
  rect(-83,224,166,38,'#bcb1f5');
  rect(-10,232,20,47,'#ada1e5');
  for(const x of [-138,138]) rect(x-3,108,6,121,'#ab9fe2');
  // Foundations remain visible when a roof and the floors below it are lost.
  for (const [x,y,w,h] of [[-99,65,198,32],[-195,98,50,124],[145,88,49,124]]) {
    rect(x,y,w,h,'#a89cdc');
    for(let i=0;i<110;i++){
      const u=x+random(w), v=y+random(h);
      rect(u,v,random(6)+1,1+random(2),['#bbb0ee','#c1b5ed','#9287c6'][i%3]);
      if(i%4===0)rect(u,v-1,2+random(3),1,'#d0c1ef');
    }
    for(let k=0;k<w;k+=7)rect(x+k,y+h,6,1+random(4),shadow);
  }
  for(let i=0;i<135;i++) {
    oval(random(236)-118,118+random(105),2+random(11),1+random(4),i%4?'#c5bafa':'#b9adf0');
  }
  for(let i=0;i<580;i++) {
    const x=random(282)-141,y=100+random(153);
    rect(x,y,1+random(3),1,i%2?'#cfc4ff':'#a398dd');
  }
  for(let i=0;i<68;i++) {
    const s=i%2?1:-1;
    rect(i*4-132,104+s+random(2),2,1,'#a297da');
    rect(i*4-132,235+s+random(3),2,1,'#9c91d9');
    rect(s*132+random(4),109+i*2,1,2,'#9d91d4');
  }
  for(let i=0;i<3;i++){
    oval(4,179,74-i*7,43-i*5,['#aea1eb','#a092dc','#897fc3'][i]);
  }

  function bench(x,y) {
    rect(x-10,y-1,19,3,shadow);
    for(const dx of [-7,6]) rect(x+dx,y-5,1,6,iron);
    rect(x-9,y-8,18,4,'#7b6ba2');
    rect(x-9,y-9,18,2,ice);
    rect(x-9,y-4,18,2,'#a888ac');
    rect(x-9,y-2,18,1,iron);
    rect(x+2,y-4,6,1,light);
  }
  function lightPost(x,y) {
    oval(x-2,y,4,1,shadow);
    rect(x-1,y-4,3,5,iron);
    rect(x,y-23,1,22,iron);
    rect(x-1,y-22,1,13,'#9b8ac1');
    rect(x-2,y-26,5,6,iron);
    rect(x-3,y-27,7,2,'#78679c');
    rect(x-2,y-28,5,1,light);
    rect(x-1,y-25,3,4,'#fff3ca');
    rect(x-1,y-24,3,2,'#fffef2');
    const g=ctx.createRadialGradient(x,y-23,0,x,y-23,12);
    g.addColorStop(0,'#ffe3ae66');
    g.addColorStop(1,'#fff4de00');
    rect(x-12,y-35,24,24,g);
  }
  function snowman(x,y) {
    oval(x,y,6,1,shadow);
    oval(x,y-3,4,4,ice);
    oval(x,y-4,3,3,light);
    oval(x,y-9,3,3,light);
    rect(x-2,y-14,4,3,iron);
    rect(x-3,y-12,6,1,iron);
    rect(x-1,y-9,1,1,iron);
    rect(x-4,y-8,3,1,'#e58b7b');
    rect(x-3,y-7,6,1,'#be6077');
    rect(x+1,y-7,1,4,'#cd728f');
    line(x-3,y-4,x-7,y-6,'#897099');
    line(x+2,y-4,x+6,y-7,'#897099');
  }
  function birch(x,y,h) {
    oval(x-3,y,8,2,shadow);
    rect(x-1,y-h,2,h,'#f1dfff');
    for(let i=0;i<h;i+=4) rect(x-random(2),y-i,1+random(2),1,'#776a9a');
    for(let i=0;i<h/2;i++){
      const dx=random(23)-11,dy=random(h/2);
      line(x,y-h+dy+6,x+dx,y-h+dy,'#a997d4');
      for(let j=0;j<12;j++)rect(x+dx-4+random(9),y-h+dy+random(6)-4,2,1,j%3?light:'#d4c1f5');
    }
  }

  // A pair of swings, the climbing frame and the low red slide.
  const metal='#8273ac';
  for(const x of [-119,-93]){
    line(x,121,x-2,139,iron);
    line(x,121,x+2,139,metal);
  }
  rect(-119,121,27,2,iron);
  rect(-119,120,27,1,ice);
  for(const x of [-115,-104]) {
    for(const dx of [0,7])rect(x+dx,123,1,12,metal);
    rect(x,135,8,2,'#c87596');
  }
  for(let i=0;i<5;i++)rect(88+i*6,118,1,17,iron);
  for(let i=0;i<4;i++)rect(88,118+i*4,25,1,metal);
  rect(88,117,25,1,light);
  for(let i=0;i<4;i++)rect(-114,173+i*3,8,1,iron);
  rect(-114,169,1,16,iron);
  rect(-107,169,1,16,iron);
  rect(-114,168,8,2,'#bc6c90');
  for(let i=0;i<15;i++){
    rect(-106+i,170+i,6,3,'#b36c9b');
    rect(-106+i,170+i,5,2,'#f09caa');
  }
  rect(-91,185,8,2,'#975380');
  bench(-95,208); bench(99,177); bench(103,202);
  snowman(97,153);
  for(const s of [-1,1]){
    lightPost(78*s,129);
    lightPost(78*s,217);
    birch(119*s,219,33);
    birch(134*s,257,41);
    birch(58*s,259,28);
    // Snow on shrubs.
    for(const x of [86,94,102,112]) {
      oval(s*x,244+random(4),4,3,'#8273a2');
      oval(s*x,243,4,2,ice);
    }
  }
}
