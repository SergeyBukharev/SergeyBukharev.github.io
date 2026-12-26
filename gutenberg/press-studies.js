/* All detail views use the same coordinate system and visible-surface solver as the working press. */
(() => {
  const parts = [
    [/^(sleeper|cross-sleeper|cheek|winter|head)/, 'Две стойки связывают верхнюю балку с основанием и опорой ложа.'],
    [/^(spindle|lever|handle|nut)/, 'Рычаг с рукоятью поворачивает винт в неподвижной гайке.'],
    [/^(platen|saddle|swivel)/, 'Поворотный подпятник на плоской прижимной плите.'],
    [/^(rail|runner|carriage-bed|bed-stone|trestle)/, 'Каретка на двух направляющих, под ней поперечная опора.'],
    [/^(chase|furniture|type-column|quoin)/, 'Две полосы набора закреплены в раме пробельным материалом и клиньями.'],
    [/^(tympan|frisket|sheet|hinge)/, 'Лист на тимпане с откидной рамкой и двумя петлями.']
  ];
  const steps = [
    [parts[4][0], {}, 'Два маца переносят краску на выступающие части набора.'],
    [/^(tympan|hinge)/, {}, 'Лист укладывают на открытый тимпан.'],
    [/^(tympan|frisket|sheet|hinge|chase|furniture|type-column|quoin|carriage-bed|bed-stone)/,
      {fold:.37}, 'Рамка поворачивается на петлях и закрывает набор.'],
    [/^(carriage-bed|bed-stone|rail[-0-9]|runner|tympan|frisket|sheet|chase|platen|saddle|swivel|hinge)/,
      {fold:1, travel:.48}, 'Каретка движется по направляющим к прижимной плите.'],
    [/^(carriage-bed|bed-stone|runner|tympan|sheet|chase|platen|saddle|swivel|spindle|lever|handle|nut|hinge)/,
      {fold:1, travel:1, press:1}, 'Винт опустил плиту и прижал лист к набору.'],
    [/^sheet/, {printed:true, fold:-.21}, 'Свежий оттиск с двумя полосами текста и чистыми полями.']
  ];
  const details = [...document.querySelectorAll('.anatomy-list details')];

  // Print balls have a rounded leather pad and a turned wooden handle.
  function inkBall(scene,x,y,z) {
    const at = (r,h,i) => [x+r*Math.cos(i*Math.PI/14), y+r*Math.sin(i*Math.PI/14), z+h];
    const profile = [[11,0],[16,2],[19,6],[20,11],[19,16],[16,19],[14,20],[14,23],
      [7,23],[5,26],[4,39],[5,44],[6,46],[6,48],[4,50],[0,50]];
    for(let j=1;j<profile.length;j++) {
      const [r,h]=profile[j-1], [radius,height]=profile[j];
      for(let i=0;i<28;i++) {
        const points=[at(r,h,i),at(r,h,i+1),at(radius,height,i+1)];
        if(radius)points.push(at(radius,height,i));
        scene.face(points, {name:'ball'+x+'/'+j+'-'+i,material:j<=5?'ink':'timber'});
      }
    }
  }

  // These arrows live outside the mechanism. The coordinates refer to the
  // bounds of the projected cutaway, so their weight scales with the drawing.
  function motionGuide(id,x,y,w,h) {
    const p=(u,v)=>(x+u*w)+' '+(y+v*h);
    let paths;
    switch(id){
      case 'step-1':
        paths=[.035,.95].map(u=>'M'+p(u,.42)+'L'+p(u,.57));
        break;
      case 'step-2':
        paths=['M'+p(.46,.17)+'Q'+p(.68,.14)+' '+p(.74,.38)];
        break;
      case 'step-3':
        paths=['M'+p(.61,.88)+'L'+p(.97,.68)];
        break;
      case 'step-4':
        paths=[.14,.86].map(u=>'M'+p(u,.3)+'L'+p(u,.51));
        break;
      default: return '';
    }
    const marker=id+'-tip';
    return `<defs><marker id="${marker}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M1 1L8 5L1 9" fill="none" stroke="#54654a" stroke-width="1.4" stroke-linejoin="round"/>
    </marker></defs>`+paths.map(d=>`<path d="${d}" fill="none" stroke="#54654a" stroke-width="${Math.max(w,h)*.005}" marker-end="url(#${marker})"/>`).join('');
  }

  function study(rule,pose,label,id) {
    const scene=makeGutenbergPress(pose);
    scene.faces=scene.faces.filter(f=>rule.test(f.name));
    scene.groundCasters=scene.groundCasters.filter(f=>rule.test(f.name));
    if(id==='step-0'){
      inkBall(scene,-24,220,149);
      inkBall(scene,24,173,167);
    }
    if(id==='step-1'){
      // Suspend the loose sheet above the frame, before lowering the frisket.
      const hinge=makeGutenbergPress.geometry.hingeZ;
      const transform=([x,y,z])=>[x,278+y*Math.cos(.11),hinge+z+y*Math.sin(.11)];
      scene.box('loose-sheet',-57,5,35,114,142,.5,{bevel:0,material:'paper',transform});
    }
    const bounds=scene.faces.map(f=>f.box);
    const x=Math.min(...bounds.map(b=>b[0])), y=Math.min(...bounds.map(b=>b[1]));
    const w=Math.max(...bounds.map(b=>b[2]))-x, h=Math.max(...bounds.map(b=>b[3]))-y;
    const pad=Math.max(12,Math.max(w,h)*.075);
    const svg=scene.render({viewBox:[x-pad,y-pad,w+2*pad,h+2*pad].join(' '), label, prefix:id+'-'});
    return svg.replace('</svg>',motionGuide(id,x,y,w,h)+'</svg>');
  }

  // Render only an opened assembly. Keeping the SVG also makes repeat visits instant.
  function showPart(detail,i) {
    if(!detail.open)return;
    const block=detail.querySelector('.part-study');
    if(block.firstChild)return;
    block.innerHTML=study(parts[i][0],{},parts[i][1],'part-'+i);
  }
  details.forEach((detail,i)=>{
    detail.id='press-part-'+(i+1);
    const block=document.createElement('div');
    block.className='part-study';
    detail.querySelector('.detail-body').before(block);
    detail.addEventListener('toggle',()=>showPart(detail,i));
    if(detail.open)whenNear(detail,()=>showPart(detail,i));
  });

  const illustration=document.createElement('div');
  illustration.className='step-study';
  document.querySelector('.step-panel').before(illustration);
  const renderings=[];
  function whenNear(element,callback){
    if(!('IntersectionObserver' in window))return callback();
    const observer=new IntersectionObserver(entries=>{
      if(!entries.some(entry=>entry.isIntersecting))return;
      observer.disconnect();
      callback();
    },{rootMargin:'480px'});
    observer.observe(element);
  }
  function showStep(i){
    if(illustration.dataset.step===String(i))return;
    renderings[i]??=study(...steps[i],'step-'+i);
    illustration.innerHTML=renderings[i];
    illustration.dataset.step=i;
  }

  // Anchor each leader on its visible face, including in the exploded view.
  const art=document.getElementById('press-art');
  function labelPress(scene){
    const split=scene.modelState.apart;
    const links=[
      [0,1,-238,[99,20,251]],
      [1,1,-366,[5,32,411+split*54]],
      [2,-1,-221,[-48,105,232+split*54]],
      [3,1,-17,[62,91,122]],
      [4,-1,-79,[-28,217,149+split*47]],
      [5,-1,43,[-17,366,167+split*20]]
    ];
    const svg=art.querySelector('svg');
    svg.setAttribute('role','group');
    const labels=links.map(([i,side,level,anchor])=>{
      const [x,y]=scene.project(anchor), tx=side<0?-536:376, elbow=side<0?-328:176;
      const start=side<0?tx:tx-168;
      const name=details[i].querySelector('h3').textContent;
      return `<g class="part-label">
        <a href="#${details[i].id}" class="part-link" data-part="${i}">
          <rect x="${start}" y="${level-31}" width="168" height="46" fill="transparent"/>
          <text x="${tx}" y="${level-11}" text-anchor="${side<0?'start':'end'}"><tspan>0${i+1}</tspan>　${name}</text>
        </a>
        <path d="M${tx} ${level}H${elbow}L${x} ${y}" fill="none"/>
        <circle cx="${x}" cy="${y}" r="3.4"/>
      </g>`;
    }).join('');
    svg.insertAdjacentHTML('beforeend',`<g class="part-links">${labels}</g>`);
  }
  art.addEventListener('click',e=>{
    const link=e.target.closest('.part-link');
    if(!link)return;
    const detail=details[Number(link.dataset.part)];
    detail.open=true;
    showPart(detail,Number(link.dataset.part));
    detail.querySelector('summary').focus({preventScroll:true});
  });
  whenNear(illustration,()=>showStep(Number(illustration.dataset.step || 0)));
  window.pressStudies={showStep,labelPress};
})();
