const lessons=require('./sheet-lessons.cjs');
const fs=require('node:fs'),{kinds,pool,choose,esc:e,card}=require('../assets/sheets.js');
const read=p=>fs.readFileSync(p,'utf8'),json=p=>JSON.parse(read(p)),save=(p,v)=>fs.writeFileSync(p,v);
const base='/blog/ingilizce-calisma-kagitlari/',host='https://dijimedu.com',cat='calisma-kagitlari';
const art=json('tools/sheet-images.json'),bank=json('assets/board-words.json');
const decks=[...json('assets/game-prep.json').map(d=>({...d,book:'1',grade:1,topic:d.title})),...json('assets/public-board-catalog.json').decks];
const slug=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
const pic=k=>!k?'':k.startsWith('r')?'https://app.dijimedu.com/ingilizce/assets/word-images/review-dec23/'+k.slice(1)+'.webp':k.startsWith('s')?'https://app.dijimedu.com/ingilizce/assets/word-images/stylized-v1/256/'+k.slice(1)+'.webp':'https://nxfqlutulxqzqgwewssd.supabase.co/storage/v1/object/public/word-images/256/'+k+'.webp';
const index=json('assets/blog-index.json');index.posts=index.posts.filter(x=>x.c!==cat);index.categories=index.categories.filter(x=>x.id!==cat).concat({id:cat,name:'Çalışma Kâğıtları'});
const urls=new Set(),stats={};
const link=(u,t)=>'<a href="'+u+'">'+e(t)+'</a>';
const tile=(u,t,img)=>'<a class="tile" href="'+u+'"><img loading="lazy" src="'+img+'" alt="">'+e(t)+'</a>';
function publish(u,t,d,img,body,article=false){
 if(urls.has(u))throw Error(u);urls.add(u);
 const meta={'@context':'https://schema.org','@type':article?'LearningResource':'CollectionPage',name:t,description:d,inLanguage:'tr-TR',url:host+u,image:host+img,isAccessibleForFree:true};
 fs.mkdirSync('.'+u,{recursive:true});
 save('.'+u+'index.html',`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(t)} | PDF ve Word</title><link rel="canonical" href="${host+u}"><meta name="description" content="${e(d)}"><meta property="og:image" content="${host+img}"><meta property="og:title" content="${e(t)}"><meta property="og:url" content="${host+u}"><script type="application/ld+json">${JSON.stringify(meta).replaceAll('<','\\u003c')}</script><link rel="stylesheet" href="/assets/sheets.css?v=50"></head><body><nav><a href="/"><img src="/papi-head.png" alt="">DijiMedu</a><a href="/blog/">Blog</a>${link(base,'Çalışma kâğıtları')}</nav><main><header><div><small>İNGİLİZCE · ÜCRETSİZ MATERYAL</small><h1>${e(t)}</h1><p>${e(d)}</p></div><img src="${img}" alt="${e(t)} kapak görseli"></header>${body}</main></body></html>`);
 index.posts.push({u,t,c:cat,d});
}
let home='';
for(const book of new Set(decks.map(d=>d.book))){
 const ds=decks.filter(d=>d.book===book),g=ds[0].grade,grade=g+'. Sınıf'+(book.endsWith('c')?' ÇYD':'')+' İngilizce',kind=['4','7','8','11','12'].includes(book)?'Ünite':g===1?'Konu':'Tema';
 const hub=base+slug(grade)+'/',cover=d=>'/assets/sheet-covers/'+book+'-'+d.unit+'.jpg';
 const model=['2','3','5','6','9','10'].includes(book);
 for(const d of ds){
  // Supplement ÇYD with shared vocabulary from the corresponding Year 6 topic.
  const shared=['celebrate ceremony flag follow greet guide helpful festival','activity creative diary exercise focus count continue after','bracelet caring character clever heart helpful chain brilliant','blanket bookshelf carpet clock cook curtain dentist author','cross crowded direction drive local festival catch better','country capital cuisine dessert crispy bitter flag experience','energy danger hiking cycle heat destroy fish effect','bright distance drought flood expert expect development close'];
  const extra=book==='6c'?bank['6-'+d.unit].filter(w=>shared[d.unit-1].split(' ').includes(w[0])):[];
  const rows=[...d.words,...extra,...(bank[book+'-'+d.unit]||[])];
  if(d.example&&d.translation)rows.push([d.example,d.translation]);
  const seen=new Set();
  d.words=rows.filter(([a,b])=>{const k=a.toLowerCase();if(!a||!b||seen.has(k))return false;seen.add(k);return true}).map(([a,b])=>[a,b,pic(art[(a+'|'+b).toLowerCase()])]);
 }
 save('assets/sheets-'+book+'.json',JSON.stringify(ds));
 let grid='';
 const half=Math.ceil(ds.length/2);
 const groups=[...ds.map(d=>[d]),...ds.slice(1).map((d,i)=>[ds[i],d]),ds.slice(0,half),ds.slice(half),ds];
 for(const group of groups){
  const a=group[0],single=group.length===1,nums=group.map(d=>d.unit),label=single?a.unit+'. '+kind+' '+a.title:(nums.length===2?nums.join('. ve '):nums[0]+'–'+nums.at(-1))+'. '+kind+' Genel Tekrar';
  const p=pool(group),entries=[];
  const full=choose(p,group,50,['mixed']);
  if(full.length!==50||new Set(full.map(q=>q.id)).size!==50||new Set(full.map(q=>q.type)).size<4||full.some(q=>!q.choices.includes(q.answer)))throw Error('Karma test: '+book+label);
  for(const [id,[name,tip]] of Object.entries(kinds)){
   const qs=choose(p,group,Math.max(10,group.length),[id]);
   if(qs.length<(id==='mixed'?1:3)||!nums.every(n=>qs.some(q=>q.unit===n)))continue;
   const t=grade+' '+label+' '+name,u=hub+slug(label)+'-'+slug(name)+'/';
   entries.push({id,t,u,name,tip,qs});stats[id]=(stats[id]||0)+1;
  }
  if(entries[0]?.id!=='mixed')throw Error(book+label);
  grid+=tile(entries[0].u,label,cover(a));
  for(const {id,t,u,name,tip,qs} of entries){
   const words=group.flatMap(d=>d.words.filter(w=>w[2]&&!/[.!?]$/.test(w[0])).slice(0,single?5:2)).slice(0,6);
   const desc=t+' örneklerini çözün. 50 soruluk karma çalışma kâğıdını cevap anahtarıyla indirin. '+(single?'Odak noktası: '+a.topic+'.':group.map(d=>d.title).join(' • ')+'.')+' PDF veya düzenlenebilir Word dosyasını ücretsiz indirin.';
   const q=qs[0],wrong=q.choices.find(x=>x!==q.answer);
   const lesson={
    enTr:'“'+q.en+'” sözcüğünü bir kartın önüne yaz. Arkasına “'+q.tr+'” yazıp kartı ters çevir. Bir dakika sonra İngilizcesini hatırlıyor musun?',
    trEn:'“'+q.tr+'” ifadesini İngilizce söyle. Bir arkadaşından “'+q.en+'” ile “'+wrong+'” sözcüklerini karışık sırayla okumasını iste. Doğru olanı duyduğunda elini kaldır.',
    missing:'“'+q.prompt+'” içinde boş bırakılan yere “'+q.answer+'” gelir. “'+q.en+'” kelimesini başka bir harfini gizleyerek tekrar yaz ve arkadaşına sor.',
    scramble:'“'+q.prompt+'” harflerini küçük kâğıtlara yaz. “'+q.tr+'” anlamını veren “'+q.en+'” kelimesini oluştur. Kullanmadığın harf kaldı mı?',
    picture:'İlk görselin karşılığı “'+q.en+'” ('+q.tr+'). “'+wrong+'” seçeneğini anlatan yeni bir görsel çiz. İki resmin hangi ayrıntılarda farklı olduğunu söyle.',
    matchImage:'İlk iki resim için “'+q.en+'” ve “'+(qs[1]||q).en+'” etiketlerini hazırla. Etiketlerin yerini değiştirip arkadaşından doğru resimlere taşımasını iste.',
    matchText:'“'+q.en+'” ile “'+(qs[1]||q).en+'” için iki ayrı kart hazırla. “'+(qs[1]||q).tr+'” ve “'+q.tr+'” anlamlarını başka kartlara yazıp doğru çiftleri bul.',
    sentence:'“'+q.en+'” cümlesinin Türkçesi “'+q.tr+'” şeklindedir. İngilizcesini kapatıp yalnızca Türkçe karşılığına bakarak cümleyi yeniden kur.',
    blank:'“'+q.prompt+'” cümlesinde “'+q.answer+'” sözcüğünü yerine koy. Tam cümleyi “'+q.tr+'” anlamıyla karşılaştır.',
    mixed:'İlk sorudaki “'+q.en+'” ifadesini bir arkadaşına anlat. Arkadaşın “'+q.tr+'” karşılığını bulunca rolleri değiştirin.'
   }[id];
   const body=`<p>${link(hub,grade+' arşivi')}</p><div class="links">${entries.filter(x=>x.id!==id).map(x=>link(x.u,x.name)).join('')}</div>
   <p><a href="#sheet">50 soruluk karma çalışmaya geç ↓</a></p><h2>Örnek ifadeler</h2>
   ${group.map(d=>`<section class="example"><b>${e(d.title)} · ${e(d.topic)}</b><p>${e(d.example||d.words[0][0])} <span>→ ${e(d.translation||d.words[0][1])}</span></p>${e(d.prompt||'Kelimeyi önce dinle, sonra tekrar et.')}</section>`).join('')}
   ${model?'<p><a href="https://tymm.meb.gov.tr/">Türkiye Yüzyılı Maarif Modeli</a> kapsamında '+e(a.title)+' temasını işlerken öğrencilerden “'+e(a.words[0][0])+'” ve “'+e(a.words[1][0])+'” ifadelerini kendi çevrelerinden bir örnekle anlatmalarını isteyin. Bu materyal DijiMedu tarafından ek çalışma için hazırlanmıştır.</p>':''}
   <h2>Kelime kartları</h2><div class="grid">${(words.length?words:a.words.slice(0,4)).map(([en,tr,src])=>`<figure>${src?'<img loading="lazy" src="'+src+'" alt="'+e(en+' – '+tr)+'">':''}<b>${e(en)}</b><span>${e(tr)}</span></figure>`).join('')}</div>
   <h2>${e(name)} nasıl çözülür?</h2><p>${tip}</p><div class="grid">${qs.slice(0,3).map(card).join('')}</div>
   <details class="example"><summary>İlk sorunun çözümü ve kısa sınıf etkinliği</summary><p>${e(lesson)}</p></details>
   ${lessons.lessonText(group,id,qs,e)}
   <section id="sheet" data-book="${book}" data-units="${nums}" data-type="${id}"><h2>50 soruluk karma çalışma kâğıdı</h2><details><summary>Konuları ve soru türlerini değiştir</summary><div id="options"></div></details><p id="state" role="status">Ön izleme hazırlanıyor…</p><div id="proof"></div><div class="actions"><button id="pdf" disabled>PDF indir</button><button id="doc" disabled>Word indir</button></div></section>
   <aside><img src="/papi-head.png" alt="Papi"><h2>Kendi çalışma kâğıdını hazırla</h2><p>DijiMedu öğretmen panelinde İçerik Oluştur bölümünden temaları birleştir, soru türlerini seç ve yeni bir ödev hazırla.</p><a id="app" href="https://app.dijimedu.com/ingilizce/">Öğretmen panelini aç →</a></aside>
   <script defer src="/assets/sheet-engine.js"></script><script defer src="/assets/sheets.js?v=50"></script><script defer src="/assets/sheet-export.js?v=50"></script>`;
   publish(u,t,desc,cover(a),body,true);
  }
 }
 home+=tile(hub,grade,cover(ds[0]));
 publish(hub,grade+' Çalışma Kâğıtları',ds.map(d=>d.title).join(' · '),cover(ds[0]),'<h2>Tek konu ve genel tekrar</h2><div class="grid">'+grid+'</div>');
}
publish(base,'İngilizce Çalışma Kâğıtları','Sınıfınızı seçin. Kelime quizi, görselli test ve eşleştirme etkinliklerini cevap anahtarıyla indirin.', '/assets/sheet-covers/2-1.jpg','<div class="grid">'+home+'</div>');
save('assets/blog-index.json',JSON.stringify(index));
for(const old of fs.readdirSync('.'+base)){
 const dir='.'+base+old;
 if(!fs.statSync(dir).isDirectory())continue;
 for(const item of fs.readdirSync(dir)){
  const u=base+old+'/'+item+'/';
  const file='.'+u+'index.html';
  if(!urls.has(u)&&fs.existsSync(file)&&read(file).includes('/assets/sheet-export.js'))fs.unlinkSync(file);
 }
}
const sm=read('sitemap.xml').replace(/<url>\s*<loc>https:\/\/dijimedu\.com\/blog\/ingilizce-calisma-kagitlari\/[^<]*<\/loc>\s*<\/url>/g,'');
save('sitemap.xml',sm.replace('</urlset>',[...urls].map(u=>'<url><loc>'+host+u+'</loc></url>').join('')+'</urlset>'));
const blog=read('blog/index.html');
if(!blog.includes(base))save('blog/index.html',blog.replace('</h1>','</h1><a class="start" style="display:inline-block" href="'+base+'">Görselli çalışma kâğıtları · PDF ve Word →</a>'));
console.log(urls.size,stats,lessons.minimum());
