(()=>{
  'use strict';
  const config=document.currentScript.dataset;
  const el=id=>document.getElementById(id);
  const total=Number(config.size),meter=el('boot-meter');
  let count=0,failed=false;
  const number=n=>n.toLocaleString('ru-RU');
  meter.max=total;
  function add(bytes){
    if(failed)return;
    count+=bytes;
    meter.value=count;
    el('boot-percent').textContent=Math.min(100,Math.floor(100*count/total))+'%';
    el('boot-size').textContent=number(Math.floor(count/1024))+' / '+number(Math.floor(total/1024))+' КиБ';
    if(count===total)el('boot-state').textContent='Создаём комнату';
  }
  function error(message){
    failed=true;
    el('loading').hidden=false;
    el('boot-state').textContent=message;
    el('boot-retry').hidden=false;
    el('boot-retry').onclick=()=>location.reload();
  }
  function ready(){
    if(failed)return;
    el('loading').hidden=true;
    document.body.dataset.ready='true';
  }
  window.pxBoot={add,error,ready};
  add(0);
  if(!config.code)return;
  // Restore the portfolio card on return from a same-tab visit. A shared
  // link, installed app or embedded game retains the normal home link.
  if (window.top === window && history.length > 1) {
    try {
      const arrival = JSON.parse(sessionStorage.getItem('portfolio.navigation'));
      const ref = new URL(document.referrer);
      if (ref.origin === location.origin && ['/', '/new/'].includes(ref.pathname) &&
          arrival?.from === ref.href && arrival.to === location.href) {
        sessionStorage.removeItem('portfolio.navigation');
        document.querySelector('.back-site').addEventListener('click', e => {
          if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          history.back();
        });
      }
    } catch { /* referrer or storage unavailable */ }
  }
  // The build supplies decoded byte lengths. Content-Length often describes
  // Brotli/gzip bytes and is not comparable to bytes from a response stream.
  async function read(path,type){
    const response=await fetch(path);
    if(!response.ok)throw Error(path+' HTTP '+response.status);
    const chunks=[];
    if(response.body){
      const stream=response.body.getReader();
      for(;;){
        const {value,done}=await stream.read();
        if(done)break;
        chunks.push(value);add(value.byteLength);
      }
    }else{
      const data=await response.arrayBuffer();
      chunks.push(data);add(data.byteLength);
    }
    return new Blob(chunks,{type});
  }
  function mount(blob,tag){
    return new Promise((resolve,reject)=>{
      const url=URL.createObjectURL(blob),node=document.createElement(tag);
      if(tag==='link'){node.rel='stylesheet';node.href=url;}
      else node.src=url;
      node.onload=()=>{URL.revokeObjectURL(url);resolve()};
      node.onerror=()=>{URL.revokeObjectURL(url);reject(Error(tag))};
      document.head.appendChild(node);
    });
  }
  async function load(){
    const [style,code]=await Promise.all([read(config.style,'text/css'),read(config.code,'text/javascript')]);
    if(count!==total)throw Error('Incomplete game data');
    await mount(style,'link');
    await Promise.all([document.fonts.load('800 20px Manrope','Играть'),document.fonts.load('500 16px Plex','012')]);
    await mount(code,'script');
    if(failed)return;
    if(!document.body.dataset.ready)throw Error('Initialization failed');
    if('serviceWorker' in navigator&&isSecureContext){
      navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
        .then(async registration=>{
          // A portfolio service worker may already control the parent scope.
          const worker=registration.installing || registration.waiting;
          if (registration.active?.state==='activated') return;
          if (!worker) return navigator.serviceWorker.ready;
          await new Promise((resolve,reject)=>{
            const check=()=>{
              if (worker.state==='activated') resolve();
              if (worker.state==='redundant') reject();
            };
            worker.addEventListener('statechange',check);
            check();
          });
        })
        .then(()=>document.body.dataset.offline='ready')
        .catch(()=>document.body.dataset.offline='unavailable');
    }
  }
  load().catch(err=>{
    console.error(err);
    error(location.protocol==='file:'?'Для папки web нужен веб-сервер':'Не удалось загрузить игру');
  });
})();
