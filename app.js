const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
function closeMenu(){ menu.setAttribute('aria-expanded','false');nav.classList.remove('open'); }
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const tabs=[...document.querySelectorAll('[role="tab"]')];
function activateTab(tab){tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!active;});}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activateTab(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=tabs[(i+1)%tabs.length];if(e.key==='ArrowLeft')next=tabs[(i-1+tabs.length)%tabs.length];if(e.key==='Home')next=tabs[0];if(e.key==='End')next=tabs.at(-1);if(next){e.preventDefault();activateTab(next);next.focus();}});});
const photoButtons=[...document.querySelectorAll('.gallery-photo')];
const filters=[...document.querySelectorAll('[data-filter]')];
let visiblePhotos=photoButtons;
filters.forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));photoButtons.forEach(p=>p.hidden=filter!=='all'&&p.dataset.category!==filter);visiblePhotos=photoButtons.filter(p=>!p.hidden);document.getElementById('photo-grid').classList.toggle('filtered',filter!=='all');}));
const dialog=document.getElementById('lightbox');
let selected=0,openedBy=null;
function showPhoto(position){selected=(position+visiblePhotos.length)%visiblePhotos.length;const photo=visiblePhotos[selected].querySelector('img');const large=document.getElementById('large-photo');large.src=photo.src;large.alt=photo.alt;document.getElementById('photo-caption').textContent=photo.alt;const source=document.getElementById('photo-source');source.href=visiblePhotos[selected].dataset.source||'https://pembina.ca/p/golf-course';source.textContent=(visiblePhotos[selected].dataset.credit||'Municipality of Pembina')+' ↗';document.getElementById('photo-count').textContent=`${selected+1} / ${visiblePhotos.length}`;}
photoButtons.forEach(button=>button.addEventListener('click',()=>{openedBy=button;showPhoto(visiblePhotos.indexOf(button));dialog.showModal();document.body.classList.add('modal-open');}));
document.getElementById('close-photo').addEventListener('click',()=>dialog.close());
document.getElementById('prev-photo').addEventListener('click',()=>showPhoto(selected-1));
document.getElementById('next-photo').addEventListener('click',()=>showPhoto(selected+1));
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();showPhoto(selected+1);}if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(selected-1);}});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');openedBy?.focus();});
document.getElementById('year').textContent=new Date().getFullYear();
