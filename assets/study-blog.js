(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s);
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
