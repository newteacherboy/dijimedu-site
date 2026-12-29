(()=>{
const dialog=document.querySelector('dialog');
if(dialog){
 document.querySelectorAll('[data-game]').forEach(button=>button.onclick=()=>{
  dialog.querySelector('#choice').textContent=button.dataset.game;
  dialog.showModal()
 });
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}}
}
const input=document.querySelector('.dm-search');
const norm=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ı','i').replaceAll('.','');
if(input)input.oninput=()=>{
 const words=norm(input.value).trim().split(/\s+/);let n=0;
 for(const card of document.querySelectorAll('[data-card]')){
 const text=norm([...card.children].map(c=>c.textContent).join(' '));
 card.hidden=!words.every(w=>text.includes(w));if(!card.hidden)n++;
 }
 document.querySelector('[role=status]').textContent=n+' konu bulundu';
};
for(const img of document.images){
 const fallback=()=>{img.removeEventListener('error',fallback);img.src='/papi-head.png';img.classList.add('fallback')};
 img.addEventListener('error',fallback);if(img.complete&&!img.naturalWidth)fallback()
}
})();

/* Shared public-page analytics loader (consent is managed by site-analytics.js). */
(()=>{if(window.dmSiteAnalytics||document.querySelector('script[data-dm-site-analytics]'))return;const s=document.createElement('script');s.dataset.dmSiteAnalytics='1';s.src='/assets/site-analytics.js?v=1';document.head.append(s);})();

/* Shared blog navigation (not dependent on analytics consent). */
(function(){if(typeof document==='undefined'||typeof location==='undefined'||!/^\/blog\/(?!$|index\.html$)/.test(location.pathname)||document.querySelector('script[data-dm-blog-shell]'))return;var s=document.createElement('script');s.setAttribute('data-dm-blog-shell','1');s.src='/assets/blog-shell.js?v=20261229-1';document.head.appendChild(s);})();
