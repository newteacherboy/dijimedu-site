(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s);

// Shared navigation for the catalog and individual lessons.
const lessonNav={"a1":"<nav class=\"study-filters\" aria-label=\"Konu anlatımı gezinme\"><details><summary>A1 · Başlangıç</summary><div class=\"study-options\"><a href=\"/blog/ingilizce-konu-anlatimi/a1/\" aria-current=\"page\">A1 · Başlangıç</a><a href=\"/blog/ingilizce-konu-anlatimi/a2/\">A2 · Temel</a><a href=\"/blog/ingilizce-konu-anlatimi/b1/\">B1 · Orta</a><a href=\"/blog/ingilizce-konu-anlatimi/b2/\">B2 · Orta Üstü</a><a href=\"/blog/ingilizce-konu-anlatimi/\">Tüm Seviyeler</a></div></details><details><summary>Konu türünü seç</summary><div class=\"study-options\"><a href=\"/blog/ingilizce-konu-anlatimi/a1/#a1-grammar\">Dil Bilgisi</a><a href=\"/blog/ingilizce-konu-anlatimi/a1/#a1-vocabulary\">Kelimeler</a><a href=\"/blog/ingilizce-konu-anlatimi/a1/#a1-communication\">İletişim</a><a href=\"/blog/ingilizce-konu-anlatimi/a1/#a1-pronunciation\">Telaffuz</a></div></details></nav>","a2":"<nav class=\"study-filters\" aria-label=\"Konu anlatımı gezinme\"><details><summary>A2 · Temel</summary><div class=\"study-options\"><a href=\"/blog/ingilizce-konu-anlatimi/a1/\">A1 · Başlangıç</a><a href=\"/blog/ingilizce-konu-anlatimi/a2/\" aria-current=\"page\">A2 · Temel</a><a href=\"/blog/ingilizce-konu-anlatimi/b1/\">B1 · Orta</a><a href=\"/blog/ingilizce-konu-anlatimi/b2/\">B2 · Orta Üstü</a><a href=\"/blog/ingilizce-konu-anlatimi/\">Tüm Seviyeler</a></div></details><details><summary>Konu türünü seç</summary><div class=\"study-options\"><a href=\"/blog/ingilizce-konu-anlatimi/a2/#a2-grammar\">Dil Bilgisi</a><a href=\"/blog/ingilizce-konu-anlatimi/a2/#a2-vocabulary\">Kelimeler</a><a href=\"/blog/ingilizce-konu-anlatimi/a2/#a2-communication\">İletişim</a><a href=\"/blog/ingilizce-konu-anlatimi/a2/#a2-pronunciation\">Telaffuz</a></div></details></nav>","b1":"<nav class=\"study-filters\" aria-label=\"Konu anlatımı gezinme\"><details><summary>B1 · Orta</summary><div class=\"study-options\"><a href=\"/blog/ingilizce-konu-anlatimi/a1/\">A1 · Başlangıç</a><a href=\"/blog/ingilizce-konu-anlatimi/a2/\">A2 · Temel</a><a href=\"/blog/ingilizce-konu-anlatimi/b1/\" aria-current=\"page\">B1 · Orta</a><a href=\"/blog/ingilizce-konu-anlatimi/b2/\">B2 · Orta Üstü</a><a href=\"/blog/ingilizce-konu-anlatimi/\">Tüm Seviyeler</a></div></details><details><summary>Konu türünü seç</summary><div class=\"study-options\"><a href=\"/blog/ingilizce-konu-anlatimi/b1/#b1-grammar\">Dil Bilgisi</a><a href=\"/blog/ingilizce-konu-anlatimi/b1/#b1-vocabulary\">Kelimeler</a><a href=\"/blog/ingilizce-konu-anlatimi/b1/#b1-communication\">İletişim</a><a href=\"/blog/ingilizce-konu-anlatimi/b1/#b1-pronunciation\">Telaffuz</a></div></details></nav>","b2":"<nav class=\"study-filters\" aria-label=\"Konu anlatımı gezinme\"><details><summary>B2 · Orta Üstü</summary><div class=\"study-options\"><a href=\"/blog/ingilizce-konu-anlatimi/a1/\">A1 · Başlangıç</a><a href=\"/blog/ingilizce-konu-anlatimi/a2/\">A2 · Temel</a><a href=\"/blog/ingilizce-konu-anlatimi/b1/\">B1 · Orta</a><a href=\"/blog/ingilizce-konu-anlatimi/b2/\" aria-current=\"page\">B2 · Orta Üstü</a><a href=\"/blog/ingilizce-konu-anlatimi/\">Tüm Seviyeler</a></div></details><details><summary>Konu türünü seç</summary><div class=\"study-options\"><a href=\"/blog/ingilizce-konu-anlatimi/b2/#b2-grammar\">Dil Bilgisi</a><a href=\"/blog/ingilizce-konu-anlatimi/b2/#b2-vocabulary\">Kelimeler</a><a href=\"/blog/ingilizce-konu-anlatimi/b2/#b2-communication\">İletişim</a><a href=\"/blog/ingilizce-konu-anlatimi/b2/#b2-pronunciation\">Telaffuz</a></div></details></nav>"};
const currentLevel=location.pathname.match(/\/ingilizce-konu-anlatimi\/(a1|a2|b1|b2)\//)?.[1];
if(!$('.study-filters')&&currentLevel){
 const crumb=$('.dm-crumb');
 if(crumb){const style=document.createElement('style');style.textContent=".study-filters{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start;margin:12px 0 16px;position:relative;z-index:3}.study-filters details{position:relative;flex:0 1 240px;min-width:180px;max-width:100%}.study-filters summary{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:11px 14px;background:white;border:1px solid #ddd5f5;border-radius:12px;color:#38246b;font-weight:750;font-size:14px;cursor:pointer;list-style:none}.study-filters summary::-webkit-details-marker{display:none}.study-filters summary:after{content:'⌄';color:#6928c7;font-size:19px;line-height:1}.study-filters details[open] summary{border-color:#a57de8;background:#f3edff}.study-filters details[open] summary:after{transform:rotate(180deg)}.study-filters .study-options{position:absolute;top:calc(100% + 4px);left:0;min-width:100%;width:max-content;max-width:min(330px,85vw);max-height:min(360px,55dvh);overflow:auto;z-index:8;border:1px solid #e9e0fa;border-radius:12px;background:white;box-shadow:0 8px 24px #27155225;padding:5px}.study-filters .study-options a{display:block;padding:10px 12px;text-decoration:none;color:#38246b;font-weight:650;font-size:13px;border-radius:8px;white-space:normal}.study-filters .study-options a:hover,.study-filters .study-options a:focus-visible,.study-filters .study-options a[aria-current=page]{background:#eee6ff;color:#5319b0}.study-filters details[open]:before{content:'';position:absolute;top:100%;height:5px;width:100%}.study-filters select{width:100%;max-width:100%;padding:11px;border:1px solid #ddd5f5;border-radius:12px;font:inherit;color:#38246b;background:#fff}.study-direct{flex:1 1 260px;min-width:0}.dm-section[data-group]{scroll-margin-top:92px}@media(max-width:540px){.study-filters{gap:8px}.study-filters details{flex:1 1 145px;min-width:0}.study-filters details:nth-child(2) .study-options{left:auto;right:0}.study-direct{flex-basis:100%}.study-filters summary{font-size:13px;padding:10px}}";document.head.append(style);crumb.insertAdjacentHTML('afterend',lessonNav[currentLevel])}
}
const nav=$('.study-filters');
if(nav){
 const menus=[...nav.querySelectorAll('details')];
 const close=m=>{m.open=false;m.dataset.hover='false'};
 for(const m of menus){
  const summary=m.querySelector('summary');
  const open=()=>{menus.filter(x=>x!==m).forEach(close);m.open=true};
  m.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!m.open){open();m.dataset.hover='true'}});
  m.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&m.dataset.hover==='true'&&!m.querySelector('a:focus'))close(m)});
  summary.addEventListener('click',e=>{e.preventDefault();if(m.open&&m.dataset.hover!=='true')close(m);else{open();m.dataset.hover='false'}});
  m.addEventListener('click',e=>{if(e.target.closest('a'))close(m)});
 }
 document.addEventListener('pointerdown',e=>menus.filter(m=>!m.contains(e.target)).forEach(close));
 document.addEventListener('focusin',e=>menus.filter(m=>!m.contains(e.target)).forEach(close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const m of menus)if(m.open){if(m.contains(document.activeElement))m.querySelector('summary').focus();close(m)}});
 const sections=[...document.querySelectorAll('[data-group]')];
 if(sections.length){
  const box=document.createElement('div');box.className='study-direct';
  const select=document.createElement('select');select.setAttribute('aria-label','Doğrudan konu seç');select.add(new Option('Doğrudan konu seç',''));
  for(const section of sections){
   const group=document.createElement('optgroup');group.label=section.querySelector('h2')?.textContent||'Konular';
   for(const a of section.querySelectorAll('a[data-topic]')){let title=a.querySelector('strong')?.textContent||a.textContent;group.append(new Option(title,a.getAttribute('href')))}
   if(group.children.length)select.append(group)
  }
  select.addEventListener('change',()=>{if(select.value)location.assign(select.value)});
  if(select.options.length>1){box.append(select);nav.append(box)}
  function revealSection(){const target=document.getElementById(location.hash.slice(1));if(!target?.matches('[data-group]'))return;const field=$('[data-query]');if(field&&field.value){field.value='';field.dispatchEvent(new Event('input'))}requestAnimationFrame(()=>target.scrollIntoView({block:'start'}))}
  window.addEventListener('hashchange',revealSection);if(location.hash)revealSection()
 }
}

const input=$('[data-query]');
if(input){
 const norm=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ı','i');
 input.oninput=()=>{
 const keys=norm(input.value).trim().split(/\s+/);let n=0;
 for(const item of document.querySelectorAll('[data-topic]')){
 item.hidden=!keys.every(k=>norm(Array.from(item.children,x=>x.textContent).join(' ')+' '+item.dataset.topic).includes(k));if(!item.hidden)n++;
 }
 for(const group of document.querySelectorAll('[data-group]'))group.hidden=!group.querySelector('[data-topic]:not([hidden])');
 $('[data-results]').textContent=n+' konu bulundu';
 };
}
for(const btn of document.querySelectorAll('[data-speak]')){
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){btn.hidden=true;continue}
 btn.onclick=()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance($('[lang=en]',btn.parentElement).textContent);u.lang='en-US';u.rate=.9;speechSynthesis.speak(u)};
}
const raw=$('#questions');if(!raw)return;
const data=JSON.parse(raw.textContent);
const clean=t=>String(t).trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/[.!?]+$/,'');
for(const section of document.querySelectorAll('[data-set]')){
 const items=data[section.dataset.set],blocks=[...section.querySelectorAll('fieldset')];
 const update=()=>{const n=blocks.filter(b=>b.dataset.mark).length,correct=blocks.filter(b=>b.dataset.mark==='yes').length;
 $('[data-score]',section).textContent=n===items.length?'Tamamlandı · '+correct+' doğru, '+(n-correct)+' yanlış':n+' / '+items.length+' yanıtlandı · '+correct+' doğru'};
 function setup(b,i){
 const q=items[i], choices=$('.choices',b),result=$('output',b),check=$('.check',b);
 delete b.dataset.mark;result.textContent='';choices.replaceChildren();check.disabled=false;
 let answer=()=>null,solution;
 function button(parent,t,fn){const btn=document.createElement('button');btn.type='button';btn.textContent=t;btn.onclick=fn;parent.append(btn);return btn}
 if(section.dataset.set==='uygulama'){
  const field=document.createElement('input');field.placeholder='Yanıtını yaz';field.setAttribute('aria-label','Boşluğun cevabı');field.autocomplete='off';field.onkeydown=e=>{if(e.key==='Enter')check.click()};choices.append(field);
  solution=q.cevap.join(' ');answer=()=>field.value.trim()?clean(field.value)===clean(solution):null;
 }else if(q.tip==='siralama'){
  const target=document.createElement('div'),pool=document.createElement('div');target.className='sentence';pool.className='pool';choices.append(target,pool);target.setAttribute('aria-label','Kurduğun cümle');target.setAttribute('aria-live','polite');
  const parts=q.parcalar.map((word,index)=>({word,index}));for(let j=parts.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[parts[j],parts[k]]=[parts[k],parts[j]]}
  if(parts.every((p,j)=>p.index===j))parts.push(parts.shift());
  parts.forEach(({word})=>{const btn=button(pool,word,()=>{(btn.parentNode===pool?target:pool).append(btn);btn.focus()})});
  solution=q.cevap;answer=()=>pool.children.length?null:[...target.children].map(x=>x.textContent).join(' ')===q.parcalar.join(' ');
 }else{
  const opts=q.tip==='dogruyanlis'?['Doğru','Yanlış']:q.secenekler,correct=q.tip==='dogruyanlis'?(q.dogru?0:1):q.dogru;
  let selected=null;opts.forEach((v,j)=>{const btn=button(choices,v,()=>{selected=j;for(const o of choices.children)o.setAttribute('aria-pressed',String(o===btn))});btn.setAttribute('aria-pressed','false')});
  solution=opts[correct];answer=()=>selected===null?null:selected===correct;
 }
 check.onclick=()=>{const ok=answer();if(ok===null){result.textContent=q.tip==='siralama'?'Tüm parçaları sırala.':'Önce yanıtını gir.';return}
 b.dataset.mark=ok?'yes':'no';result.textContent=(ok?'Doğru! ':'Doğru yanıt: ' +solution+' ')+(q.aciklama||'');check.disabled=true;choices.querySelectorAll('button,input').forEach(el=>el.disabled=true);update()};
 }
 blocks.forEach(setup);update();$('[data-reset]',section).onclick=()=>{blocks.forEach(setup);update();section.scrollIntoView({block:'start'})};
}
})();

/* Shared public-page analytics loader (consent is managed by site-analytics.js). */
(()=>{if(window.dmSiteAnalytics||document.querySelector('script[data-dm-site-analytics]'))return;const s=document.createElement('script');s.dataset.dmSiteAnalytics='1';s.src='/assets/site-analytics.js?v=1';document.head.append(s);})();

/* Shared blog navigation (not dependent on analytics consent). */
(function(){if(typeof document==='undefined'||typeof location==='undefined'||!/^\/blog\/(?!$|index\.html$)/.test(location.pathname)||document.querySelector('script[data-dm-blog-shell]'))return;var s=document.createElement('script');s.setAttribute('data-dm-blog-shell','1');s.src='/assets/blog-shell.js?v=20261229-1';document.head.appendChild(s);})();
