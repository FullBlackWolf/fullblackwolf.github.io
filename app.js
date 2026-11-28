(() => {
  const body = document.body;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let effects = !reduced && localStorage.getItem('dorr-effects') !== 'off';
  const fx = document.querySelector('.fx-toggle');
  const toast = document.querySelector('.toast');
  let toastTimer;
  function notify(message) { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200); }
  function setFX() { body.classList.toggle('fx-off', !effects); fx.setAttribute('aria-pressed', String(effects)); fx.querySelector('span').textContent = effects ? 'ON' : 'OFF'; }
  fx.addEventListener('click', () => { effects = !effects; localStorage.setItem('dorr-effects', effects ? 'on' : 'off'); setFX(); notify(effects ? '星尘与爪印，重新上线。' : '特效已关闭，安静逛逛。'); });
  setFX();
  const fine = window.matchMedia('(pointer: fine)').matches;
  const cursor = document.querySelector('.cursor');
  const paw = cursor.innerHTML;
  const mouse = { x: -1000, y: -1000 };
  let lastPaw = 0;
  if (fine) {
    window.addEventListener('pointermove', e => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      cursor.style.left = `${e.clientX + 10}px`; cursor.style.top = `${e.clientY + 10}px`; cursor.style.opacity = 1;
      if (effects && performance.now() - lastPaw > 130) {
        lastPaw = performance.now();
        const trail = document.createElement('span'); trail.className = 'paw-trail'; trail.innerHTML = paw;
        trail.style.left = `${e.clientX - 8}px`; trail.style.top = `${e.clientY - 8}px`; body.appendChild(trail); setTimeout(() => trail.remove(), 1000);
      }
      const stage = document.querySelector('[data-parallax]');
      if (stage && effects) { stage.style.setProperty('--px', `${(e.clientX / innerWidth - .5) * 16}px`); stage.style.setProperty('--py', `${(e.clientY / innerHeight - .5) * 10}px`); }
    }, { passive: true });
    document.addEventListener('pointerover', e => cursor.classList.toggle('hover', !!e.target.closest('a, button')));
    document.addEventListener('pointerleave', () => {cursor.style.opacity = 0; mouse.x = -1000; mouse.y = -1000;});
    document.querySelectorAll('[data-tilt]').forEach(card => {
      card.addEventListener('pointermove', e => { if (!effects) return; const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; card.style.setProperty('--rx', `${(y - .5) * -7}deg`); card.style.setProperty('--ry', `${(x - .5) * 7}deg`); card.style.setProperty('--mx', `${x * 100}%`); card.style.setProperty('--my', `${y * 100}%`); });
      card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
    });
  }
  const mascots = document.querySelectorAll('.mascot');
  function blink() { if (effects && !document.hidden) { mascots.forEach(m => m.classList.add('blink')); setTimeout(() => mascots.forEach(m => m.classList.remove('blink')), 250); } setTimeout(blink, 3600 + Math.random() * 2700); }
  setTimeout(blink, 2600);
  mascots.forEach(m => { m.addEventListener('pointerenter', () => {if(effects)m.classList.add('shy');}); m.addEventListener('pointerleave', () => m.classList.remove('shy')); });
  const canvas = document.getElementById('particles'), ctx = canvas.getContext('2d');
  let width, height, stars = [], tick = 0;
  const academic = body.dataset.page === 'academic';
  function resize() { width = innerWidth; height = innerHeight; const dpr = Math.min(devicePixelRatio || 1, 2); canvas.width = width * dpr; canvas.height = height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); stars = Array.from({length: width < 760 ? 25 : 65}, () => ({x:Math.random()*width,y:Math.random()*height,r:.3+Math.random()*1.4,s:.08+Math.random()*.25,phase:Math.random()*6})); }
  resize(); window.addEventListener('resize', resize, {passive:true});
  const ecg = document.getElementById('ecg'); let ecgctx = ecg?.getContext('2d');
  function drawECG() { if (!ecgctx) return; const r = ecg.getBoundingClientRect(); if(ecg.width!==Math.round(r.width)||ecg.height!==Math.round(r.height)){ecg.width=Math.round(r.width);ecg.height=Math.round(r.height);} const w=ecg.width,h=ecg.height; ecgctx.clearRect(0,0,w,h); ecgctx.strokeStyle='#e6cf96';ecgctx.lineWidth=6.5;ecgctx.lineCap='round';ecgctx.lineJoin='round';ecgctx.beginPath();for(let x=0;x<w;x+=2){const phase=((x+tick*.9)%300)/300;let y=0;if(phase>.38&&phase<.44)y=-Math.sin((phase-.38)/.06*Math.PI)*10;if(phase>.48&&phase<.50)y=(phase-.48)/.02*16;if(phase>.50&&phase<.53)y=16-(phase-.50)/.03*95;if(phase>.53&&phase<.57)y=-79+(phase-.53)/.04*104;if(phase>.57&&phase<.60)y=25-(phase-.57)/.03*25;if(phase>.68&&phase<.80)y=-Math.sin((phase-.68)/.12*Math.PI)*20;const base=h*.57+Math.sin(x/w*4)*35; x===0?ecgctx.moveTo(x,base+y):ecgctx.lineTo(x,base+y);}ecgctx.stroke(); }
  let lastFrame=0;
  function animate(time) {requestAnimationFrame(animate);if(!effects||document.hidden||time-lastFrame<32)return;lastFrame=time;tick++;ctx.clearRect(0,0,width,height);ctx.fillStyle=academic?'#c69cae':'#b1e6cb';for(const s of stars){s.y-=s.s;if(s.y<0)s.y=height;const dx=s.x-mouse.x,dy=s.y-mouse.y,d=Math.hypot(dx,dy);const px=s.x+(d<120?dx*.025:0),py=s.y+(d<120?dy*.025:0);ctx.globalAlpha=.25+Math.sin(tick*.012+s.phase)*.2;ctx.beginPath();ctx.arc(px,py,s.r,0,Math.PI*2);ctx.fill();if(d<110){ctx.strokeStyle=academic?'#e3a7bc22':'#b3f9d627';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(mouse.x,mouse.y);ctx.stroke();}}ctx.globalAlpha=1;drawECG();}
  drawECG();requestAnimationFrame(animate);
  const observer = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);} }),{threshold:.06});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el)); body.classList.add('js-reveal');
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});let count=0;document.querySelectorAll('.publication').forEach(p=>{p.hidden=filter!=='all'&&p.dataset.kind!==filter;if(!p.hidden){count++;p.classList.add('visible');}});document.querySelector('.pub-count').textContent=`${count} 篇代表成果`;}));
  const dialog=document.querySelector('.honors-dialog');
  document.querySelector('[data-honors]')?.addEventListener('click',()=>dialog.showModal());
  dialog?.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
  dialog?.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  const loveButton=document.getElementById('love-button');
  if(loveButton){
    const output=document.getElementById('love-count'),status=document.getElementById('love-status');
    const endpoint='https://countapi.mileshilliard.com/api/v1/';
    const counterKey='fullblackwolf_dr_dorr_home_love_20261128_9b8e21';
    let total=-1;
    let pendingHearts=0;
    function heartBubbles(event){
      if(!effects||reduced)return;
      let layer=document.querySelector('.heart-bubble-layer');
      if(!layer){layer=document.createElement('div');layer.className='heart-bubble-layer';layer.setAttribute('aria-hidden','true');body.appendChild(layer);}
      const rect=loveButton.getBoundingClientRect(),x=event.clientX||rect.left+rect.width/2,y=event.clientY||rect.top+rect.height/2;
      const colors=['#ffb0ce','#f26ca6','#f9cee0','#ff8bbb','#edc680','#fbe5ee'];
      const amount=innerWidth<760?42:68;
      while(layer.children.length>180)layer.firstElementChild.remove();
      for(let i=0;i<amount;i++){
        const bubble=document.createElement('span');bubble.className='heart-bubble';
        bubble.innerHTML='<svg viewBox="0 0 32 32"><path d="M16 28S3 20 3 11a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 9-13 17-13 17Z"/></svg>';
        bubble.style.left=x+'px';bubble.style.top=y+'px';bubble.style.color=colors[i%colors.length];
        bubble.style.width=(10+Math.random()*29)+'px';
        bubble.style.setProperty('--drift',((Math.random()-.5)*Math.min(innerWidth*.85,650))+'px');
        bubble.style.setProperty('--rise',(-180-Math.random()*450)+'px');
        bubble.style.setProperty('--spin',((Math.random()-.5)*160)+'deg');
        bubble.style.setProperty('--delay',(i<18?Math.random()*150:Math.random()*1500)+'ms');
        bubble.style.setProperty('--duration',(1500+Math.random()*1600)+'ms');
        layer.appendChild(bubble);setTimeout(()=>bubble.remove(),5000);
      }
    }
    function showCount(count){if(!Number.isSafeInteger(count)||count<0)throw Error('Invalid shared count');total=Math.max(total,count);output.value=new Intl.NumberFormat('zh-CN').format(total);}
    async function heartRequest(action){const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);try{const response=await fetch(endpoint+action+'/'+counterKey+'?t='+Date.now(),{mode:'cors',credentials:'omit',cache:'no-store',signal:controller.signal});if(!response.ok)throw Error('Counter unavailable');const data=await response.json();showCount(Number(data.value));}finally{clearTimeout(timeout);}}
    async function refreshHearts(){try{await heartRequest('get');if(status.dataset.failed==='true'){status.textContent='所有访客共享的主页爱心统计';delete status.dataset.failed;}}catch{if(total<0){status.textContent='统计暂未连接，点击爱心可重试';status.dataset.failed='true';}}}
    loveButton.addEventListener('click',async event=>{
      heartBubbles(event);
      pendingHearts++;loveButton.setAttribute('aria-busy','true');
      loveButton.classList.remove('heart-pop');void loveButton.offsetWidth;loveButton.classList.add('heart-pop');
      status.textContent='正在送出爱心…';
      try{await heartRequest('hit');status.textContent='收到啦！多尔用毛茸茸的爪子接住了你的爱心 ♡';delete status.dataset.failed;
        if(effects){document.querySelectorAll('.mascot').forEach(m=>m.classList.add('qaq'));setTimeout(()=>document.querySelectorAll('.mascot').forEach(m=>m.classList.remove('qaq')),1900);}
      }catch{status.textContent='网络暂时未返回结果，正在重新读取统计…';status.dataset.failed='true';await refreshHearts();}
      finally{pendingHearts--;if(!pendingHearts)loveButton.removeAttribute('aria-busy');}
    });
    refreshHearts();
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshHearts();});
    setInterval(()=>{if(!document.hidden)refreshHearts();},30000);
  }
})();
