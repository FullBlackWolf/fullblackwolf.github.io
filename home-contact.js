(() => {
 const copy=document.getElementById('copy-qq'),status=document.getElementById('qq-status'),manual=document.getElementById('qq-manual-copy');
 if(!copy||!status||!manual)return;
 copy.addEventListener('click',async()=>{
  try{
   if(!navigator.clipboard?.writeText)throw Error('Clipboard unavailable');
   await navigator.clipboard.writeText('6184485');
   status.textContent='QQ 号 6184485 已复制，来找多尔玩吧。';
   copy.textContent='已复制';manual.hidden=true;
  }catch{
   manual.hidden=false;manual.focus();manual.select();
   status.textContent='QQ 号是 6184485，可选中或长按号码复制。';
  }
 });
})();
