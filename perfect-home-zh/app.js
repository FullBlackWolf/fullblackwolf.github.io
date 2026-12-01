'use strict';
fetch('downloads/Perfect-Girlfriend-Patreon-release.json').then(r=>r.ok?r.json():Promise.reject()).then(release=>{const output=document.getElementById('girlfriend-patreon-download-size');if(output)output.textContent=`Windows · ${(release.installer_bytes/1048576).toFixed(1)} MB · v0.5 Patreon`;}).catch(()=>{});
fetch('downloads/Perfect-Home-Patreon-release.json').then(r=>r.ok?r.json():Promise.reject()).then(release=>{const output=document.getElementById('patreon-download-size');if(output)output.textContent=`Windows · ${(release.installer_bytes/1048576).toFixed(1)} MB · v1.14.1 Patreon`;}).catch(()=>{});
fetch('downloads/release.json').then(r=>r.ok?r.json():Promise.reject()).then(release=>{
  document.getElementById('download-size').textContent=`Windows · ${(release.installer_bytes/1048576).toFixed(1)} MB · v1.14.1`;
}).catch(()=>{});
fetch('downloads/Perfect-Girlfriend-release.json').then(r=>r.ok?r.json():Promise.reject()).then(release=>{
  const output=document.getElementById('girlfriend-download-size');if(output)output.textContent=`Windows · ${(release.installer_bytes/1048576).toFixed(1)} MB · v0.4`;
}).catch(()=>{});
const loveButtons=[...document.querySelectorAll('[data-love-button]')],loveCounts=[...document.querySelectorAll('[data-love-count]')],loveStatuses=[...document.querySelectorAll('[data-love-status]')];
const showStatus=text=>loveStatuses.forEach(output=>output.textContent=text);
const endpoint='https://dorr-hearts-counter.snowfox-8392.chatgpt.site/api/hearts';
let total=-1,pending=0;
async function requestCount(method){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  try{
    const response=await fetch(endpoint,{method,mode:'cors',credentials:'omit',cache:'no-store',signal:controller.signal,...(method==='POST'?{headers:{'Content-Type':'application/json'},body:'{}'}:{})});
    if(!response.ok)throw Error('Count unavailable');const data=await response.json();
    if(!Number.isSafeInteger(data.count)||data.count<0)throw Error('Invalid count');
    total=Math.max(total,data.count);loveCounts.forEach(output=>output.textContent=`全网累计 ${new Intl.NumberFormat('zh-CN').format(total)} 次`);
  }finally{clearTimeout(timer)}
}
const refreshCount=()=>requestCount('GET').catch(()=>{if(total<0)loveCounts.forEach(output=>output.textContent='统计暂不可用')});
refreshCount();
loveButtons.forEach(loveButton=>loveButton.addEventListener('click',async()=>{
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const heart=document.createElement('span');heart.className='floating-heart';heart.textContent='♥';heart.setAttribute('aria-hidden','true');loveButton.append(heart);setTimeout(()=>heart.remove(),1200)}
  pending++;showStatus('');loveButtons.forEach(button=>button.setAttribute('aria-busy','true'));
  try{try{await requestCount('POST')}catch{await requestCount('POST')}showStatus('爱心已送达。')}
  catch{showStatus('暂时没连上云端，请再点一次。')}
  finally{if(!--pending)loveButtons.forEach(button=>button.removeAttribute('aria-busy'))}
}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshCount()});
window.addEventListener('focus',refreshCount);setInterval(()=>{if(!document.hidden)refreshCount()},30000);
const contact=document.getElementById('contact-dialog');
document.querySelectorAll('[data-contact-button]').forEach(button=>button.addEventListener('click',()=>{document.getElementById('contact-status').textContent='';contact.showModal()}));
document.getElementById('contact-close').addEventListener('click',()=>contact.close());
contact.addEventListener('click',e=>{if(e.target===contact){const r=contact.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)contact.close()}});
document.getElementById('copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('drchenjunpeng@hotmail.com');document.getElementById('contact-status').textContent='邮箱已复制。'}catch{document.getElementById('contact-status').textContent='请选中上面的邮箱地址复制。'}});
