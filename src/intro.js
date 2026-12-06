// Runs in the head, before paint. Returning home never flashes the greeting.
(() => {
 const root=document.documentElement;
 root.dataset.intro='skip';
 try {
  const key='niran-intro-seen';
  if(!sessionStorage.getItem(key)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   sessionStorage.setItem(key,'1');
   root.dataset.intro='play';
  }
 } catch { /* If storage is blocked, omit the intro rather than repeat it. */ }
 addEventListener('pageshow',event=>{
  if(event.persisted){root.dataset.intro='skip';document.querySelector('.hello-loader')?.remove();}
 });
})();
