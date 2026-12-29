/* Shared blog navigation (not dependent on analytics consent). */
;(function(){if(typeof document==='undefined'||typeof location==='undefined'||!/^\/blog\/(?!$|index\.html$)/.test(location.pathname)||document.querySelector('script[data-dm-blog-shell]'))return;var s=document.createElement('script');s.setAttribute('data-dm-blog-shell','1');s.src='/assets/blog-shell.js?v=20261229-1';document.head.appendChild(s);})();
(function(Q){
const kinds={
 mixed:['Karışık Çalışma Kâğıdı','Önce resimlerden yola çık, sonra kelimelerin yazılışını ve anlamını kontrol et. Yanıldığın iki ifadeyle kısa bir diyalog kur.'],
 enTr:['Kelime Quizi','Seçenekleri elinle kapatıp İngilizce kelimenin Türkçesini söyle. Ardından şıkları açıp tahminini kontrol et.'],
 trEn:['Türkçeden İngilizceye Test','Türkçe ipucunu oku. İngilizce karşılığını önce sesli söyle, sonra seçeneklerde bul ve yazılışını kontrol et.'],
 picture:['Görselli Kelime Testi','Resimdeki en önemli ayrıntıyı göster. İngilizce adını söyle ve seçeneklerden işaretle. Sonra diğer seçenekler için birer resim çiz.'],
 matchText:['Kelime Anlam Eşleştirme','Her sözcüğün karşısına doğru Türkçe anlamın harfini yaz. İkinci turda İngilizce tarafı kapatıp kelimeyi hatırla.'],
 matchImage:['Resimli Eşleştirme','Her resmin yanına doğru İngilizce ifadenin harfini yaz. Bir arkadaşınla resimleri sırayla tarif edip birbirinizin cevaplarını kontrol edin.'],
 missing:['Eksik Harf Tamamlama','Türkçe ipucundan kelimeyi bul. Eksik harfi yerleştirip kelimeyi hecele. Sonra bakmadan yeniden yaz.'],
 scramble:['Karışık Harflerden Kelime Bulma','İlk harfi bulup kalan harfleri sırala. Doğru yazılışı seçtikten sonra kelimeyi defterine yaz.'],
 sentence:['Cümle Çeviri Testi','Cümlede önce kimin ne yaptığını bul. Zaman, olumsuzluk ve soru ifadelerine bakarak en uygun Türkçe karşılığı seç.'],
 blank:['Cümlede Boşluk Doldurma','Türkçe ipucunu oku. Boşluğun iki yanındaki kelimelere bakarak uygun sözcüğü bul. Tamamladığın cümleyi sesli oku.']
};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function pool(ds){
 const words=[],seen=new Set(),blanks=[];
 let seed=ds.reduce((n,d)=>n*31+d.unit,73);
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(const d of ds)for(const [en,tr,src] of d.words){
  const id=en.toLowerCase().replace(/[.?!]+$/,'');
  if(seen.has(id))continue;seen.add(id);
  words.push({en,tr,src,id,unit:d.unit});
  if(!/[.?!]$/.test(en))continue;
  const tokens=en.match(/\b[a-zA-Z]{3,}\b/g)||[];
  const answer=tokens.sort((a,b)=>b.length-a.length)[0];
  if(!answer)continue;
  const other=d.words.map(w=>w[0]).filter(w=>/^[a-z]+$/.test(w)&&!en.toLowerCase().includes(w.toLowerCase())).sort((a,b)=>a.localeCompare(b,'en'));
  if(other.length<2)continue;
  const off=Math.floor(random()*other.length);
  blanks.push({targets:[en],question:{prompt:en.replace(new RegExp('\\b'+answer+'\\b'),'___'),hint:tr,answer,choices:[answer,...other.slice(off).concat(other.slice(0,off)).slice(0,3)]}});
 }
 return Q.makeTypedPool(words,{grade:ds[0].grade,blanks,random});
}
function choose(p,ds,n,types){
 const ts=types.includes('mixed')?Q.types.map(t=>t.id):types;
 const set=Q.takeTyped(p,ds.map(d=>d.unit),n,ts).map(q=>({...q,hint:['missing','scramble'].includes(q.type)?q.tr:q.hint}));
 return Q.printable(set).blocks.flatMap(b=>b.kind==='match'?b.questions.map(q=>({...q,choices:b.choices})):b);
}
function lines(q){
 return [q.instruction,q.prompt,q.hint].filter(Boolean).join(' · ')
}
function card(q,i){
 return '<article class="sample">'+(q.src?'<img loading="lazy" src="'+esc(q.src)+'" alt="Soru '+(i+1)+' için resim">':'')+'<b>'+(i+1)+'. '+esc(lines(q))+'</b><p>'+q.choices.map((v,j)=>'ABCD'[j]+') '+esc(v)).join('　')+'</p><details><summary>Yanıtı gör</summary>'+esc(q.answer)+'</details></article>'
}
if(typeof module==='object')module.exports={kinds,pool,choose,esc,card,lines};
else window.Sheets={kinds,pool,choose,esc,card,lines};
})(typeof module==='object'?require('./sheet-engine.js'):window.DMTeacherWorksheetQuestions);

/* Shared public-page analytics loader (consent is managed by site-analytics.js). */
(()=>{if(window.dmSiteAnalytics||document.querySelector('script[data-dm-site-analytics]'))return;const s=document.createElement('script');s.dataset.dmSiteAnalytics='1';s.src='/assets/site-analytics.js?v=1';document.head.append(s);})();
