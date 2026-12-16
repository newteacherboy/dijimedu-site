(function(){
"use strict";
const root=document.querySelector('[data-board-player]');
if(root){
 const raw=document.getElementById('dm-deck-data');
 const data=JSON.parse(raw.textContent),words=data.words;
 const stages=[{type:'intro',title:data.title,body:'Let’s learn together!',speech:data.title}];
 words.forEach(([en,tr])=>stages.push({type:'word',title:en,answer:tr,speech:en}));
 stages.push({type:'example',title:data.example,answer:data.translation,speech:data.example});
 stages.push({type:'speak',title:data.prompt,body:'Think • Pair • Share',speech:data.prompt});
 // One question at a time; deterministic option positions vary by question.
 words.slice(0,4).forEach(([en,tr],i)=>{
  const opts=[tr,...words.filter(w=>w[1]!==tr).map(w=>w[1]).filter((v,j,a)=>a.indexOf(v)===j).slice(0,3)];
  const shift=i%opts.length;opts.push(...opts.splice(0,shift));
  stages.push({type:'quiz',title:en,body:'Choose the meaning.',answer:tr,opts,speech:en});
 });
 stages.push({type:'end',title:'Well done!',body:'Say three new words and use one in a sentence.',speech:'Well done!'});
 const q=s=>root.querySelector(s),title=q('[data-slide-title]'),body=q('[data-slide-body]'),answer=q('[data-answer]'),options=q('[data-options]'),status=q('[data-status]'),reveal=q('[data-reveal]'),counter=q('[data-counter]'),prev=q('[data-prev]'),next=q('[data-next]'),kicker=q('[data-kicker]'),listen=q('[data-listen]');
 let n=0,shown=false,selected=null;
 const labels={intro:'Hazırlık',word:'Kelime kartı',example:'Örnek cümle',speak:'Konuşma zamanı',quiz:'Anlamı seç',end:'Ders sonu'};
 function render(){
  const s=stages[n];title.textContent=s.title;body.textContent=s.body||'';body.hidden=!s.body;kicker.textContent=labels[s.type];answer.textContent=s.answer||'';answer.hidden=true;options.replaceChildren();status.textContent='';shown=false;selected=null;
  reveal.hidden=!s.answer;reveal.textContent=s.type==='quiz'?'Cevabı göster':'Anlamı göster';prev.disabled=n===0;next.textContent=n===stages.length-1?'Baştan başla':'Sonraki →';counter.textContent=(n+1)+' / '+stages.length;
  if(s.opts)for(const option of s.opts){const b=document.createElement('button');b.type='button';b.className='dm-option';b.textContent=option;b.addEventListener('click',()=>choose(b,option));options.append(b);}
  if('speechSynthesis' in window)window.speechSynthesis.cancel();listen.hidden=!('speechSynthesis' in window);
 }
 function showAnswer(){const s=stages[n];if(!s.answer)return;shown=!shown;answer.hidden=!shown;reveal.textContent=shown?'Cevabı gizle':s.type==='quiz'?'Cevabı göster':'Anlamı göster';}
 function choose(b,opt){const s=stages[n];if(selected===s.answer)return;selected=opt;options.querySelectorAll('button').forEach(e=>e.classList.remove('correct','wrong'));if(opt===s.answer){b.classList.add('correct');status.textContent='Doğru!';}else{b.classList.add('wrong');status.textContent='Tekrar dene.';}}
 prev.addEventListener('click',()=>{if(n>0){n--;render();}});next.addEventListener('click',()=>{n=(n+1)%stages.length;render();});reveal.addEventListener('click',showAnswer);
 listen.addEventListener('click',()=>{try{window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(stages[n].speech);u.lang='en-GB';u.rate=.84;window.speechSynthesis.speak(u);}catch{status.textContent='Bu cihazda sesli okuma kullanılamıyor.';}});
 q('[data-full]').addEventListener('click',async()=>{try{if(document.fullscreenElement===root)await document.exitFullscreen();else if(root.requestFullscreen)await root.requestFullscreen();else status.textContent='Tarayıcı tam ekranı desteklemiyor.';}catch{status.textContent='Tam ekran açılamadı.';}});
 root.addEventListener('keydown',e=>{if(e.target.matches('button,input,textarea'))return;if(e.key==='ArrowRight'){e.preventDefault();next.click()}else if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}});
 document.querySelector('[data-start]')?.addEventListener('click',()=>{root.focus({preventScroll:true});root.scrollIntoView({behavior:'smooth',block:'start'});});
 render();
}
const search=document.querySelector('[data-board-search]');
if(search){const cards=Array.from(document.querySelectorAll('[data-board-card]'));const normalize=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu,'').replace(/ı/g,'i');search.addEventListener('input',()=>{let count=0;const s=normalize(search.value).trim();for(const c of cards){const show=!s||s.split(/\s+/).every(w=>normalize(c.textContent).includes(w));c.hidden=!show;if(show)count++;}const output=document.querySelector('[data-search-status]');if(output)output.textContent=count+' sonuç';});}
})();
