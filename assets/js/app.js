
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');function closeMenu(){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');document.body.classList.remove('menu-is-open')}toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);document.body.classList.toggle('menu-is-open',open);if(open&&matchMedia('(max-width:760px)').matches)nav.querySelector('.menu-close').focus()});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus()}});document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let count=0;document.querySelectorAll('.dish').forEach(d=>{d.hidden=b.dataset.filter!=='all'&&d.dataset.category!==b.dataset.filter;if(!d.hidden)count++});document.querySelector('#filter-status').textContent=count+' menu items shown.'}));document.querySelector('#year').textContent=new Date().getFullYear();


// Account for the real header and fixed action bar, including device safe areas.
(()=>{const root=document.documentElement;const top=document.querySelector('.demo');const header=document.querySelector('header');const bottom=document.querySelector('.mobile-cta,.mobile-book,.mobile');function sizeHero(){const topHeight=(top?.getBoundingClientRect().height||0)+(header?.getBoundingClientRect().height||0);const bottomHeight=bottom&&getComputedStyle(bottom).display!=='none'?bottom.getBoundingClientRect().height:0;root.style.setProperty('--demo-top-height',topHeight+'px');root.style.setProperty('--demo-bottom-height',bottomHeight+'px')}sizeHero();window.addEventListener('resize',sizeHero);if('ResizeObserver'in window){const observer=new ResizeObserver(sizeHero);[top,header,bottom].filter(Boolean).forEach(element=>observer.observe(element))}})();

// Dismiss menu links when clicking outside the navigation controls.
document.addEventListener('click',event=>{if(nav.classList.contains('open')&&!nav.contains(event.target)&&!toggle.contains(event.target))closeMenu()});

const menuClose=document.querySelector('.menu-close');
menuClose.addEventListener('click',()=>{closeMenu();toggle.focus()});
// Keep keyboard focus in the fullscreen mobile menu while it is open.
nav.addEventListener('keydown',event=>{
 if(event.key!=='Tab'||!nav.classList.contains('open')||!matchMedia('(max-width:760px)').matches)return;
 const items=[...nav.querySelectorAll('button,a')];const first=items[0],last=items[items.length-1];
 if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
 else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
});
window.addEventListener('resize',()=>{if(innerWidth>760)closeMenu()});
