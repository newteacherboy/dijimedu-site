/* Shared blog navigation (not dependent on analytics consent). */
;(function(){if(typeof document==='undefined'||typeof location==='undefined'||!/^\/blog\/(?!$|index\.html$)/.test(location.pathname)||document.querySelector('script[data-dm-blog-shell]'))return;var s=document.createElement('script');s.setAttribute('data-dm-blog-shell','1');s.src='/assets/blog-shell.js?v=20261229-1';document.head.appendChild(s);})();
(function(){
'use strict';
const modal=document.querySelector('dialog');
if(modal){
 for(const btn of document.querySelectorAll('[data-join]'))btn.onclick=()=>modal.showModal();
 modal.querySelector('.close').onclick=()=>modal.close();
 modal.onclick=e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}};
 const toggle=document.querySelector('.toggle');
 toggle.onclick=()=>{const hide=document.querySelector('.pairs').classList.toggle('hide');toggle.setAttribute('aria-pressed',String(hide));toggle.textContent=hide?'Türkçeleri göster':'Türkçeleri gizle'};
}
for(const img of document.querySelectorAll('.dm-card img,.cover')){
 function fallback(){img.removeEventListener('error',fallback);img.classList.add('fallback');img.src='/papi-head.png'}
 img.addEventListener('error',fallback);
 if(img.complete&&!img.naturalWidth)fallback();
}
const search=document.querySelector('[data-board-search]');
if(search){const cards=Array.from(document.querySelectorAll('[data-board-card]'));const normalize=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu,'').replace(/ı/g,'i');search.addEventListener('input',()=>{let count=0;const s=normalize(search.value).trim();for(const c of cards){const show=!s||s.split(/\s+/).every(w=>normalize(c.textContent).includes(w));c.hidden=!show;if(show)count++;}const output=document.querySelector('[data-search-status]');if(output)output.textContent=count+' sonuç';});}
})();

/* Shared public-page analytics loader (consent is managed by site-analytics.js). */
(()=>{if(window.dmSiteAnalytics||document.querySelector('script[data-dm-site-analytics]'))return;const s=document.createElement('script');s.dataset.dmSiteAnalytics='1';s.src='/assets/site-analytics.js?v=1';document.head.append(s);})();
