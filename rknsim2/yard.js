import { drawSky, drawPine } from './sky.js?v=740969e1';
import { drawHouse } from './houses.js?v=8d709eb8';
import { ground } from './park.js?v=8ebcf493';
import { camera, district } from './district.js?v=f9da2123';
import { drawLunarSky } from './lunar-sky.js?v=4a0ed37f';
import { drawStation, drawCrew } from './lunar.js?v=e075aab3';

const buildings = [
  [-208, 68, 'left', 64, 156],
  [-101, 0, 'back', 202, 96],
  [144, 56, 'right', 64, 156]
];
const jackets = ['#945378','#483d77','#a15c63','#47718e','#614b86','#557c8b'];
// Walking paths wrap around the machine and the two playgrounds.
const paths = [
  [[-131,106],[128,106],[134,123],[133,227],[106,233],[-104,233],[-134,227]],
  [[-66,100],[63,101],[84,107],[126,110],[132,143],[128,218],[86,228],[-85,230],[-128,224],[-130,105]],
  [[-129,150],[-86,150],[-84,191],[-128,192],[-127,217],[-87,220],[-88,193],[-127,191]],
  [[129,182],[87,182],[87,142],[124,141],[124,185],[127,214],[89,215],[87,182]]
].map(points => {
  let length=0;
  const segments=points.map(([x,y],i) => {
    const [u,v]=points[(i+1)%points.length];
    const start=length;
    length+=Math.hypot(u-x,v-y);
    return {x,y,u,v,start,end:length};
  });
  return {segments,length};
});

function walk(id, t) {
  const route = paths[[0,1,2,0,3,1][id%6]];
  const direction = id%2 ? -1 : 1;
  const s = (id * 137.3 + 42 + direction * t*(10+id%7)) % route.length;
  const distance = s<0 ? s+route.length : s;
  const {x,y,u,v,start,end}=route.segments.find(part => distance<part.end);
  const k=(distance-start)/(end-start);
  return {x:Math.round(x+(u-x)*k), y:Math.round(y+(v-y)*k),
    facing:u<x?-direction:direction, step:Math.floor(t*5+id)%4};
}

function pedestrian(ctx,id,t) {
  const {x,y,facing,step}=walk(id,t);
  const stride=[0,1,0,-1][step], bob=Math.abs(stride);
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(facing,1);
  const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
  const coat=jackets[id%jackets.length], ink='#463c68', hat=id%3===1?'#efe2fa':'#cd7585';
  box(-4,-1,8,2,'#7166ac65');
  box(-2-stride,-4,2,4-bob,ink);
  box(1+stride,-4,2,4,ink);
  ctx.translate(0,bob);
  box(-2,-9,5,6,coat);
  box(2,-8,1,4,ink);
  box(-2,-12,4,4,ink);
  box(0,-11,3,3,'#edc1ac');
  box(-2,-13,5,3,hat);
  box(-1,-14,2,1,hat);
  box(1,-10,1,1,ink);
  box(-1,-8,4,1,hat);
  box(-3+stride,-7,2,3,coat);
  box(-3+stride,-5,2,1,ink);
  if(id%4===0)box(-4+stride,-4,3,3,'#bb907b');
  ctx.restore();
}

// Separate loops keep the birds apart as they bank and turn, even on phones.
function birds(ctx,w,h,horizon,t,shift) {
  const portrait=w<=h;
  const rise=Math.min(9,horizon*(portrait ? .024 : .045));
  ctx.fillStyle='#62538a';
  function glide(cx,cy,span,phase,flap,depth) {
    const bx=Math.round(w*(cx+span*Math.sin(phase))-shift*depth);
    const by=Math.round(horizon*cy+rise*Math.cos(phase)+Math.sin(phase*3)*rise*.32);
    const wing=Math.round(Math.sin(flap)*2);
    ctx.fillRect(bx,by,2,1);
    for (let side=-1;side<=1;side+=2) {
      ctx.fillRect(bx+side*2,by+Math.sign(wing),2,1);
      ctx.fillRect(bx+side*4,by+wing,2,1);
    }
  }
  // On phones the counter covers the sky above the dish.
  glide(portrait ? .15 : .24, portrait ? .83 : .24, .10, t*.22+.38, t*5.1-1, 4);
  glide(.51, portrait ? .91 : .55, .12, t*.15+3.7, t*4.2+.5, 3);
  glide(portrait ? .85 : .82, portrait ? .76 : .39, .11, t*.27-.6, t*6.3+2.2, 6);
}

function layer(w,h) {
  const canvas=document.createElement('canvas');
  canvas.width=w;
  canvas.height=h;
  return canvas.getContext('2d');
}

export function createYard(canvas, target, lunar = false) {
  const ctx=canvas.getContext('2d',{alpha:false});
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const desktop=matchMedia('(hover:hover) and (pointer:fine) and (min-width:768px)');
  let view, sky, snow, block, front, sizeTimer;
  let dishStage=0, setDishDamage;
  let activity=0;
  let aim=0, shift=0, frame=0, elapsed=0, last=0;
  let state= district(0,target), latest=0;
  const flakes=Array.from({length:190},()=>[Math.random(),Math.random(),Math.random()]);
  let dust=[];
  function buildBlock() {
    block.clearRect(0,0,block.canvas.width,block.canvas.height);
    block.save();
    block.translate(218,lunar?76:8);
    if(lunar)drawStation(block,dishStage,activity);
    else buildings.forEach(([x,y,kind],i)=>drawHouse(block,x,y,kind,state.damage[i]));
    block.restore();
  }

  function resize() {
    const {width,height,top}=canvas.getBoundingClientRect();
    if(!width || !height) return;
    const controlsTop=document.querySelector('.actions').getBoundingClientRect().top;
    view=camera(width,height,controlsTop-top);
    const {w,h,horizon,center,button}=view;
    canvas.width=w;
    canvas.height=h;
    ctx.imageSmoothingEnabled=false;
    root.style.setProperty('--case',100*button/w+'vw');
    root.style.setProperty('--machine-y',100*(horizon+center)/h+'%');
    sky=layer(w+24,h);
    if(lunar) {
      const hud=Math.round((document.querySelector('.counter').getBoundingClientRect().bottom-top)*h/height);
      drawLunarSky(sky,w+24,h,horizon,hud);
      snow=front=setDishDamage=null;
      block=layer(436,320);
      buildBlock();
      paint();
      return;
    }
    setDishDamage=drawSky(sky,w+24,h,horizon,dishStage);
    snow=layer(440,320);
    snow.translate(220,0);
    ground(snow);
    for(let i=-114;i<115;i+=9){
      drawPine(snow,i,53+Math.round(10*Math.sin(i)),40+Math.round(8*Math.cos(i)),i+137);
    }
    for (const side of [-1,1]) {
      for (let i=0; i<9; i++) {
        drawPine(snow,side*(109+i*9),46+Math.round(19*Math.sin(i*3))+i*5,36+(i*39%27),i+24);
        drawPine(snow,side*(189+i%4*7),92+14*i,50+(i*41%23),i+64);
      }
    }
    block=layer(436,246);
    buildBlock();
    front=layer(w+24,h);
    // The outer trees hide the edge of the clearing. Keep a path at the centre.
    const floor=horizon+246;
    for(let x=-26; x<w+64; x+=10) {
      const jitter=Math.sin(x*41.73);
      const d=Math.abs(x-w/2-12);
      const treeHeight=Math.round(41+12*jitter+Math.min(45,d*.25));
      const base=Math.round(floor+45+14*Math.cos(x*4));
      if(d>24 && d<261)drawPine(front,x,base,treeHeight,x+125);
    }
    for(let x=-5; x<w+42; x+=16){
      if(Math.abs(x-w/2-12)<26 && h-floor<80)continue;
      drawPine(front,x,h+Math.round(Math.sin(x)*20)+25,63+Math.round(21*Math.cos(x)),x+311);
    }
    paint();
  }

  function debris(i,amount){
    const [x,y,,width,height]=buildings[i];
    const collapse=Math.max(0,(state.damage[i]-.43)/.57);
    const a=x+6+Math.random()*(width-12);
    const b=y+Math.max(.26,collapse)*height;
    for(let n=0;n<amount;n++){
      dust.push({a,b,start:elapsed,vx:(Math.random()-.5)*51,vy:-Math.random()*20,
        ttl:.4+Math.random()*.5, color:n%3?'#eee0ff':'#706697'});
    }
    if(dust.length>96)dust.splice(0,dust.length-96);
  }

  function paint() {
    const {w,h,horizon}=view;
    const t=elapsed;
    const x=Math.floor(w/2);
    ctx.drawImage(sky.canvas,Math.round(-12+shift*5),0);
    if(lunar) {
      ctx.drawImage(block.canvas,x-218,horizon-76);
      ctx.save();
      ctx.translate(x,horizon);
      drawCrew(ctx,t,crewSize());
      ctx.restore();
      return;
    }
    ctx.drawImage(snow.canvas,x-220,horizon);
    ctx.drawImage(block.canvas,x-218,horizon-8);
    ctx.save();
    ctx.translate(x,horizon);
    for(let i=0;i<state.people;i++)pedestrian(ctx,i,t);
    for(const p of dust){
      const age=t-p.start;
      ctx.fillStyle=p.color;
      ctx.globalAlpha=Math.max(0,1-age/p.ttl);
      ctx.fillRect(Math.round(p.a+p.vx*age),Math.round(p.b+p.vy*age+66*age*age),2,2);
    }
    if(dust.length)dust=dust.filter(p=>t-p.start<p.ttl);
    ctx.restore();
    ctx.drawImage(front.canvas,Math.round(-12-shift*8),0);
    birds(ctx,w,h,horizon,t,shift);
    ctx.fillStyle='#fff6ff';
    for(const [a,b,s] of flakes) {
      const x=(a*w+t*(2+s*3)+Math.sin(t+b*12)*4+w)%w;
      const y=(b*h+t*(6+s*11))%h;
      ctx.globalAlpha=.24+s*.57;
      ctx.fillRect(Math.floor(x),Math.floor(y),s>.96?2:1,1);
    }
    ctx.globalAlpha=1;
  }

  function animate(now) {
    if(now-last>=1000/25){
      elapsed+=Math.min(80,now-last)/1000;
      last=now;
      shift+=(aim-shift)*.13;
      paint();
    }
    frame=requestAnimationFrame(animate);
  }
  function resume() {
    cancelAnimationFrame(frame);
    if(document.hidden)return;
    if(reduced.matches) {
      shift=0;
      dust=[];
      paint();
    } else {
      last=performance.now();
      frame=requestAnimationFrame(animate);
    }
  }
  window.addEventListener('pointermove',event=>{
    if(desktop.matches && !reduced.matches && event.pointerType==='mouse')aim=event.clientX/innerWidth*2-1;
  },{passive:true});
  document.addEventListener('pointerleave',()=>{aim=0;});
  window.addEventListener('resize',()=>{
    clearTimeout(sizeTimer);
    // Switch flight paths and button geometry immediately on rotation.
    if (view && (view.w > view.h) !== (innerWidth > innerHeight)) return resize();
    sizeTimer=setTimeout(resize,90);
  });
  document.addEventListener('visibilitychange',resume);
  reduced.addEventListener('change',resume);
  resize();
  resume();

  function crewSize() { return 6 + activity; }
  return {
    get population() { return lunar ? crewSize() : state.people; },
    setTotal(total,builtCount=dishStage,onMoon=false,modules=0) {
      const stage=Math.min(3,Math.max(0,builtCount));
      if(lunar!==onMoon) {
        lunar=onMoon;
        activity=modules;
        dishStage=stage;
        latest=total;
        state=district(total,target);
        dust=[];
        resize();
        return;
      }
      if(lunar) {
        if(stage!==dishStage || activity!==modules) {
          dishStage=stage;
          activity=modules;
          buildBlock();
          if(reduced.matches)paint();
        }
        return;
      }
      const dishChanged=stage!==dishStage;
      if(total===latest && !dishChanged)return;
      if(dishChanged){
        dishStage=stage;
        setDishDamage?.(stage);
      }
      if(total<latest)dust=[];
      latest=total;
      const next=district(total,target);
      const prev=state;
      state=next;
      const changed=next.damage.map((d,i)=>d!==prev.damage[i]);
      if(changed.some(Boolean)){
        buildBlock();
        if(!reduced.matches)changed.forEach((v,i)=>{
          if(v && state.damage[i]>prev.damage[i])debris(i,14);
        });
      }
      if(reduced.matches && (dishChanged || changed.some(Boolean) || state.people!==prev.people))paint();
    },
    hit(){
      if(!lunar && !reduced.matches && state.people>0)debris(Math.floor(Math.random()*3),4);
    }
  };
}
