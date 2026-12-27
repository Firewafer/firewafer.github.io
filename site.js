(() => {
 const menu = document.querySelector('.menu-btn'), nav = document.querySelector('.nav-links');
 if(menu && nav){ const close = () => {nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});}
 const gallery=document.querySelector('.gallery'), prev=document.querySelector('#gallery-prev'), next=document.querySelector('#gallery-next');
 if(gallery && prev && next){
  const update=()=>{prev.disabled=gallery.scrollLeft<4;next.disabled=gallery.scrollLeft+gallery.clientWidth>=gallery.scrollWidth-4;};
  const scroll=(dir)=>{const card=gallery.querySelector('.screen');gallery.scrollBy({left:dir*(card.offsetWidth+16)*2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};
  prev.addEventListener('click',()=>scroll(-1));next.addEventListener('click',()=>scroll(1));gallery.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
 }
 const modal=document.querySelector('#screenshot-modal');
 if(modal){
  let trigger;
  document.querySelectorAll('.screen').forEach(button=>button.addEventListener('click',()=>{trigger=button;const source=button.querySelector('img');modal.querySelector('img').src=source.src;modal.querySelector('img').alt=source.alt;modal.querySelector('.lightbox-caption').textContent=button.querySelector('figcaption').textContent;modal.showModal();modal.querySelector('button').focus()}));
  modal.querySelector('button').addEventListener('click',()=>modal.close());
  modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
  modal.addEventListener('close',()=>{if(trigger)trigger.focus()});
 }
})();
