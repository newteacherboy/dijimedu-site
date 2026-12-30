import {early} from './sheet-curriculum.mjs?v=20261230-3';
export function parse(text){
 const data={};let rows;
 for(const raw of text.trim().split(/\r?\n/)){
  const line=raw.trim().replace(/\bMert\b/g,'Can');if(!line)continue;
  if(/^\d+c?$/.test(line))rows=data[line]=[];else if(rows)rows.push(line.split('|'));
 }
 return data;
}
const pairs=s=>(s||'').split(';').filter(x=>x.includes('=')).map(p=>{const at=p.indexOf('=');return [p.slice(0,at),p.slice(at+1)]});
const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
const forbidden=s=>/\bMert\b|\.\.\.|…|\b(?:Who leads the song|What comes last)\b/i.test(s);
const L='ABCD';
const colors={red:'#d4473e',blue:'#237cc4',green:'#50aa65',yellow:'#f3cf32',pink:'#e586b3',black:'#252a30',white:'#fff',brown:'#9a6339',purple:'#995cc5',orange:'#f59b32'};
const localIcons={"book": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"300\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" fill=\"white\"/><path d=\"M22 20Q16 21 16 28V94Q16 102 24 102H98V21Z\" fill=\"#246BBA\" stroke=\"#164A83\" stroke-width=\"3\"/><rect x=\"24\" y=\"24\" width=\"74\" height=\"67\" rx=\"3\" fill=\"#5DB5E8\"/><path d=\"M25 92H98V101H25Q20 98 25 92Z\" fill=\"#F8F3D9\" stroke=\"#164A83\" stroke-width=\"1.5\"/><path d=\"M32 20V91\" stroke=\"#164A83\" stroke-width=\"4\"/><rect x=\"44\" y=\"36\" width=\"40\" height=\"20\" rx=\"3\" fill=\"#FFFFFF\" opacity=\".85\"/><path d=\"M49 45H76M49 50H69\" stroke=\"#83A8C8\" stroke-width=\"2\"/></svg>", "pencil": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"300\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" fill=\"white\"/><g transform=\"rotate(38 60 60)\"><rect x=\"49\" y=\"15\" width=\"22\" height=\"72\" rx=\"3\" fill=\"#F6C34B\" stroke=\"#B57B20\" stroke-width=\"2\"/><rect x=\"49\" y=\"15\" width=\"22\" height=\"12\" rx=\"4\" fill=\"#F58D9B\"/><rect x=\"49\" y=\"27\" width=\"22\" height=\"7\" fill=\"#B6C5D0\"/><path d=\"M49 87 L60 109 L71 87Z\" fill=\"#F8D5A0\" stroke=\"#B57B20\" stroke-width=\"2\"/><path d=\"M56 101L60 109L64 101Z\" fill=\"#253449\"/><path d=\"M56 35V85\" stroke=\"#FFF0AE\" stroke-width=\"3\"/></g></svg>", "chair": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"300\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" fill=\"white\"/><path d=\"M36 78L32 111M80 78L87 111M36 56L33 97M79 56L82 97\" stroke=\"#556D7C\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"31\" y=\"17\" width=\"52\" height=\"47\" rx=\"9\" fill=\"#63B9E5\" stroke=\"#2785BF\" stroke-width=\"3\"/><path d=\"M34 70Q57 65 79 70L89 82H29Z\" fill=\"#84C6E8\" stroke=\"#2785BF\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M38 24H76\" stroke=\"#B6E8FA\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>", "desk": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"300\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" fill=\"white\"/><path d=\"M25 64L22 109M95 64L98 109M30 71H90\" stroke=\"#55727B\" stroke-linecap=\"round\" stroke-width=\"6\"/><path d=\"M18 33H94L108 52H12Z\" fill=\"#E8B275\" stroke=\"#9A622F\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M12 52H108V63H12Z\" fill=\"#C18A52\" stroke=\"#9A622F\" stroke-width=\"3\"/><path d=\"M29 64V84H91V64\" fill=\"#E2AA71\" stroke=\"#9A622F\" stroke-width=\"3\"/><path d=\"M28 38H89\" stroke=\"#F8D1A2\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>", "red": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"300\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" fill=\"white\"/><rect x=\"16\" y=\"26\" width=\"88\" height=\"68\" rx=\"13\" fill=\"#E63835\" stroke=\"#B52525\" stroke-width=\"3\"/></svg>", "rubber": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"300\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" fill=\"white\"/><g transform=\"rotate(-17 60 60)\"><rect x=\"16\" y=\"38\" width=\"88\" height=\"48\" rx=\"10\" fill=\"#F3A4B0\" stroke=\"#B8596E\" stroke-width=\"3\"/><rect x=\"47\" y=\"38\" width=\"31\" height=\"48\" rx=\"1\" fill=\"#E8F0F6\"/><path d=\"M49 42V82M76 42V82\" stroke=\"#BACBD9\" stroke-width=\"2\"/><path d=\"M26 47H40M84 47H94\" stroke=\"#FBE0E4\" stroke-width=\"4\" stroke-linecap=\"round\"/></g></svg>", "bag": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"300\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" fill=\"white\"/><path d=\"M47 21V15Q47 7 60 7Q73 7 73 15V21\" fill=\"none\" stroke=\"#286D44\" stroke-width=\"6\"/><rect x=\"24\" y=\"21\" width=\"72\" height=\"88\" rx=\"22\" fill=\"#6BC879\" stroke=\"#286D44\" stroke-width=\"4\"/><rect x=\"34\" y=\"64\" width=\"52\" height=\"32\" rx=\"9\" fill=\"#92D896\" stroke=\"#286D44\" stroke-width=\"3\"/><path d=\"M34 62H86M44 72H76\" stroke=\"#286D44\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M60 25V56\" stroke=\"#4F9F58\" stroke-width=\"2\"/><path d=\"M31 34Q36 27 46 27\" stroke=\"#BCEBBE\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>", "blue": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"300\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" fill=\"white\"/><rect x=\"16\" y=\"26\" width=\"88\" height=\"68\" rx=\"13\" fill=\"#2A77D4\" stroke=\"#1B4F95\" stroke-width=\"3\"/></svg>\n", "yellow": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"300\" viewBox=\"0 0 120 120\"><rect width=\"120\" height=\"120\" fill=\"white\"/><rect x=\"16\" y=\"26\" width=\"88\" height=\"68\" rx=\"13\" fill=\"#F7D536\" stroke=\"#D09C0E\" stroke-width=\"3\"/></svg>"};
const numberWords=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const glosses=[[/^What is your name/i,'Adın ne?'],[/^What day/i,'Bugün günlerden ne?'],[/^What colour/i,'Ne renk?'],[/^What is it/i,'Bu ne?'],[/^How many/i,'Kaç tane?'],[/^Where/i,'Nerede?'],[/^Who/i,'Kim?'],[/^How old/i,'Kaç yaşında?'],[/^How is the weather/i,'Hava nasıl?'],[/^When/i,'Ne zaman?'],[/^Whose/i,'Kimin?'],[/^What time/i,'Saat kaç?']];
function gloss(q){return glosses.find(([r])=>r.test(q))?.[1]||''}
const knownText=/\s\(([^)]+)\)/g;
function cueInfo(s,words){
 let cue='',base=s.replace(knownText,(_,c)=>{cue=c;return ''});
 if(!cue)return {s:base};
 if(localIcons[cue])return {s:base,cue:{label:cue,src:'data:image/svg+xml,'+encodeURIComponent(localIcons[cue])}};
 if(['sunny','rainy','snowy','windy','cloudy'].includes(cue))return {s:base,cue:{label:cue,weather:cue}};
 if(cue==='across from')return {s:base+' (across from)'};
 if(cue==='☀')return {s:base,cue:{label:'sunny',weather:'sunny'}};
 if(/^(\d+|\d+:\d+|every day|not ever|two students)$/i.test(cue))return {s:base+'  ('+cue+')'};
 if(cue==='red'||cue==='blue'||cue==='green'||cue==='yellow'||colors[cue])return {s:base,cue:{label:cue,color:colors[cue]}};
 const word=words.find(w=>w[0].toLowerCase()===cue.toLowerCase()&&w[2]);
 return word?{s:base,cue:{label:word[0],src:word[2],tr:word[1]}}:{s:base,uncued:true};
}
const simpleCloze=(r)=>r[4]||'';
function bankFor(d,stories,scenes){
 let e=early[d.grade]?.[d.unit-1];
 // Extended-language grade 6/1 has its own harder story bank.
 if(d.book==='6c')e=null;
 if(e)return {text:e[0],qa:pairs(e[1]),fill:pairs(e[2]),chat:pairs(e[3]),write:pairs(e[4])};
 const st=stories[d.book]?.[d.unit-1],sc=scenes[d.book]?.[d.unit-1];
 if(!st||!sc)throw Error('Missing thematic bank '+d.book+':'+d.unit);
 const fill=[];for(const sentence of simpleCloze(st).match(/[^.!?]+[.!?]?/g)||[]){
  const matches=[...sentence.matchAll(/\*([A-Za-z]+)/g)];
  for(const match of matches){const stem=sentence.replace(match[0],'___').replace(/\*/g,'').trim();fill.push([stem,match[1]])}
 }
 return {text:st[1],qa:pairs(st[2]),fill,chat:pairs(sc[2]),write:[[st[5],'*'],[st[6],'*'],['Write a sentence about '+d.title.toLowerCase()+'.','*']],phrases:pairs(st[7]),tf:st[3]};
}
export function make(ds,stories,scenes,base){
 if(!ds?.length)throw Error('No themes');
 const {grade,book}=ds[0],units=ds.map(d=>d.unit),young=grade<=4,small=grade<=6;
 let seed=units.reduce((v,n)=>v*31+n,grade*13+book.length)>>>0;
 function random(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
 function mix(list){const a=[...list];for(let i=a.length-1;i>0;i--){let j=random(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 const banks=ds.map(d=>bankFor(d,stories,scenes)),raw=ds.map(d=>d.words.filter(w=>w[0]&&w[1]&&!forbidden(w[0])&&!forbidden(w[1])));
 const words=raw.map(rows=>mix(rows.filter(([en,tr])=>!/[.!?]$/.test(en)&&en.length<=38&&tr.length<=58&&!/^(i|a|an|the|it|he|she|they|we|you|my|his|her|our|your|their|to|be|on|in|at|and|but|has got|have got|there (?:is|are))$/i.test(en))));
 // Every selected theme participates, even in long reviews.
 const all=words.flat(),used=new Set();let cursor=0;
 const ids=new Set(),pages=Array.from({length:5},()=>[]),key=[];let page=0,section='';
 function word(filter=()=>true){
  for(let pass=0;pass<2;pass++)for(let j=0;j<ds.length;j++){
   const idx=(cursor+j)%ds.length, w=words[idx].find(w=>filter(w)&&(!pass?!used.has(w[0].toLowerCase()):true));
   if(w){cursor=(idx+1)%ds.length;used.add(w[0].toLowerCase());return w}
  }
  throw Error('Not enough suitable vocabulary '+book+' '+units);
 }
 const take=(items,n=small?3:4)=>mix([...new Set(items.filter(x=>x&&!forbidden(x)))]).slice(0,n);
 function opts(answer,other,n=small?3:4){
  const rest=take(other.filter(x=>clean(x).toLowerCase()!==clean(answer).toLowerCase()),n-1);
  if(rest.length!==n-1)throw Error('Insufficient choices '+answer+' '+book+' '+units);
  return mix([answer,...rest]);
 }
 function sec(letter,heading,columns=2){section=letter;pages[page].push({letter,heading,columns,items:[]})}
 function group(){return pages[page].at(-1)}
 function task(stem,answer,other,extra={}){
  const options=other?opts(answer,other,extra.nopts):null;
  const n=key.length+1;const a=options?L[options.indexOf(answer)]+' · '+answer:answer;
  key.push({n,section,a,answer,options});group().items.push({n,stem,options,...extra});return n;
 }
 const visualCue=w=>localIcons[w[0].toLowerCase()]?{label:w[0],src:'data:image/svg+xml,'+encodeURIComponent(localIcons[w[0].toLowerCase()]),tr:w[1]}:colors[w[0].toLowerCase()]?{label:w[0],color:colors[w[0].toLowerCase()],tr:w[1]}:{src:w[2],label:w[0],tr:w[1]};
 function vocab(reverse,picture=false){
  const w=word(picture?x=>Boolean(x[2]):()=>true),answer=w[reverse?0:1];
  const same=words.find(set=>set.includes(w))||all;const choices=(same.length>=4?same:all).filter(x=>x[0]!==w[0]&&x[1]!==w[1]).map(x=>x[reverse?0:1]);
  task(picture?'':w[reverse?1:0],answer,choices,picture?{cue:visualCue(w),fallback:w[1]}:{});
 }
 sec('A','İngilizce kelimenin Türkçe karşılığını işaretle.');for(let i=0;i<5;i++)vocab(false);
 sec('B','Türkçe kelimenin İngilizcesini işaretle.');for(let i=0;i<5;i++)vocab(true);
 page=1;
 const visual=grade<=6&&all.filter(w=>w[2]).length>=5;
 sec('C',visual?'Görsele bak. Doğru İngilizce kelimeyi işaretle.':'Türkçe karşılığı verilen doğru İngilizce kelimeyi işaretle.');
 for(let i=0;i<5;i++)vocab(true,visual);
 sec('D','Kelimeleri anlamlarıyla eşleştir. Doğru harfi yaz.'); 
 function matching(isImage){
  const set=[];for(let i=0;i<4;i++)set.push(word(w=>!set.some(v=>v[0]===w[0]||v[1]===w[1])&&(!isImage||w[2])));
  const bank=mix(set.map(w=>w[isImage?0:1]));group().bank=bank.map((s,i)=>L[i]+') '+s);
  set.forEach(w=>task(isImage?'[      ]':w[0]+'    [      ]',L[bank.indexOf(w[isImage?0:1])]+' · '+w[isImage?0:1],null,isImage?{cue:visualCue(w),fallback:w[1]+'  [      ]'}:{}));
 }
 matching(false);
 page=2;
 sec('E',visual?'Her görselin altına doğru İngilizce kelimenin harfini yaz.':'İngilizce karşılıkların harflerini yaz.',visual?4:2);
 if(visual)matching(true);else{
  const set=[];for(let i=0;i<4;i++)set.push(word(w=>!set.some(v=>v[0]===w[0]||v[1]===w[1])));
  const bank=mix(set.map(w=>w[0]));group().bank=bank.map((s,i)=>L[i]+') '+s);
  set.forEach(w=>task(w[1]+'    [      ]',L[bank.indexOf(w[0])]+' · '+w[0],null));
 }
 sec('F','Eksik harfi bul ve işaretle.');
 for(let i=0;i<4;i++){let [en,tr]=word(w=>/^[a-zA-Z]{3,16}$/.test(w[0]));let j=1+random(en.length-1);task(en.slice(0,j)+' _ '+en.slice(j+1),en[j].toLowerCase(),[...'abcdefghijklmnopqrstuvwxyz'].filter(c=>c!==en[j].toLowerCase()),{hint:tr,nopts:3})}
 sec('G','Türkçe anlamı verilen kelimenin doğru yazılışını seç.');
 for(let i=0;i<4;i++){const [en,tr]=word(w=>/^[a-zA-Z]{3,16}$/.test(w[0]));const j=1+random(en.length-1),a=en.slice(0,j)+en.slice(j+1),b=en.slice(0,j)+(en[j].toLowerCase()==='a'?'e':'a')+en.slice(j+1),c=en.slice(0,j)+en[j]+en[j]+en.slice(j+1);task(tr,en,[a,b,c],{nopts:3})}
 page=3;
 sec('H','İngilizce ifadenin Türkçe anlamını işaretle.');
 const phrases=raw.map((rs,i)=>mix([...rs.filter(w=>/[.!?]$/.test(w[0])&&w[0].length<100&&w[1].length<105),...(banks[i].phrases||[])].filter(w=>!forbidden(w[0])&&!forbidden(w[1]))));
 const phraseAll=phrases.flat(),done=new Set();
 for(let i=0;i<4;i++){
  const list=phrases[i%ds.length],w=list.find(x=>!done.has(x[0]))||phraseAll.find(x=>!done.has(x[0]));
  // Small legacy banks may have only one example; vetted story phrases supplement them.
  if(!w)throw Error('Missing sentence bank '+book+' '+units);
  done.add(w[0]);task(w[0],w[1],phraseAll.filter(x=>x[0]!==w[0]&&x[1]!==w[1]).map(x=>x[1]),{nopts:3});
 }
 sec('I','Boşluğu uygun İngilizce kelimeyle tamamla.');
 const fills=banks.flatMap(b=>b.fill),fillDone=new Set();
 for(let i=0;i<4;i++){
  const bank=banks[i%ds.length],source=[...bank.fill,...fills];let entry,info;
  for(const f of source){
   if(fillDone.has(f[0])||!f[0].includes('___')||forbidden(f[0]))continue;
   const t=cueInfo(f[0],all);if(t.uncued||t.cue?.src&&!t.cue.src.startsWith('data:'))continue;entry=f;info=t;break;
  }
  if(!entry){
   // A fully specified functional exchange is better than a contextless lexical gap.
   const j=bank.chat.find(([q,a])=>!q.includes('(')&&!fillDone.has(q)&&!forbidden(q)&&a.length<60);
   if(!j)throw Error('No contextual fill '+book+' '+units);
   entry=[j[0]+'  —  ___',j[1]];info={s:entry[0]};
  }
  fillDone.add(entry[0]);const answer=entry[1];
  const distract=info.cue?all.map(w=>w[0]):fills.map(f=>f[1]).filter(x=>x.length<35);
  const categories=[Object.keys(colors),numberWords,['book','pencil','chair','desk','rubber','ruler','notebook','school bag','bag','pencil case','pen'],['sunny','rainy','snowy','windy','cloudy'],['mother','father','brother','sister','aunt','uncle','grandmother','grandfather'],['apple','banana','carrot','tomato','bread','milk','water','soup','juice'],['coat','hat','shirt','dress','jacket','scarf','boots','shoes'],['cat','dog','rabbit','bird','fish','sheep','cow','hen']];
  const relevant=info.cue?categories.find(a=>a.includes(answer.toLowerCase()))?.filter(v=>all.some(w=>w[0].toLowerCase()===v))||[]:[];
  const other=[...distract,...all.map(w=>w[0])];
  task(info.s,answer,relevant.length>=3?relevant:other,{cue:info.cue,fallback:info.cue?info.s+'  ( '+(info.cue.tr||info.cue.label)+' )':undefined,nopts:3});
 }
 sec('J','Kısa konuşmayı oku. Uygun İngilizce cevabı işaretle.');
 const chats=banks.flatMap(b=>b.chat),chatDone=new Set();
 for(let i=0;i<4;i++){
  const bank=banks[i%ds.length];
  const pick=[...bank.chat,...chats].map(e=>[e,cueInfo(e[0],all)]).find(([e,inf])=>!chatDone.has(e[0])&&!inf.uncued&&(!inf.cue?.src||inf.cue.src.startsWith('data:'))&&!forbidden(e[0])&&!forbidden(e[1]));
  if(!pick)throw Error('Not enough dialogues '+book+' '+units);
  const [[q,a],info]=pick;chatDone.add(q);
  // Avoid competing yes/no replies, greetings, or multiple plausible personal choices.
  const candidates=chats.filter(([cq,ca])=>cq!==q&&ca!==a&&!forbidden(ca)&&!/^(yes|no)[,.! ]/i.test(ca)&&!(/^(hi|hello|goodbye|bye|see you|good morning)/i.test(q)&&/^(hi|hello|goodbye|bye|see you|good morning)/i.test(ca))).map(x=>x[1]);
  const safe=grade<=4?['It is a book.','My name is Ada.','I am fine, thanks.','Goodbye!','Thank you!']:['I agree with you.','I will check it tomorrow.','It is on the table.','Thank you very much.'];
  task(info.s,a,[...candidates,...safe.filter(x=>x!==a)],{cue:info.cue,fallback:info.cue?info.s+'  ('+(info.cue.tr||info.cue.label)+')':undefined,nopts:3});
 }
 page=4;
 sec('K',young?'Kısa metni oku. İngilizce soruların doğru cevabını işaretle.':'Metni oku. Verilen bilgilere göre doğru cevabı işaretle.');
 // Two-theme review 2/1+2 uses an integrated, grade-approved reading.
 let b=banks[(units[0]-1)%banks.length];
 if(grade===2&&units.join(',')==='1,2')b={text:'Hello! My name is Ali. It is Tuesday. This is my bag. It is green.',qa:[['What is your name?','Ali'],['What day is it today?','Tuesday'],['What is it?','A bag'],['What colour is it?','Green']]};
 group().text=b.text;
 const qa=b.qa.slice(0,4);
 // Same semantic class where simple answers have stable choices; all other distractors come from the themed text.
 function readingChoices(q,a){
  if(/\bcolour\b/i.test(q))return Object.keys(colors).map(x=>x[0].toUpperCase()+x.slice(1));
  if(/\bday\b/i.test(q))return ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  if(/\bmonth\b|birthday/i.test(q)&&/^(in )?(january|february|march|april|may|june|july|august|september|october|november|december)$/i.test(a))return ['January','March','May','July','September','December'].map(x=>/^in /i.test(a)?'In '+x:x);
  if(/how many|how old/i.test(q)&&numberWords.includes(a.toLowerCase()))return numberWords.slice(1,20).map(x=>x[0].toUpperCase()+x.slice(1));
  if(/what is your name/i.test(q))return ['Ece','Can','Ada','Ali'];
  if(/^what is it/i.test(q)&&/^(a |an )/i.test(a))return ['book','bag','pencil','chair','school','ruler'].filter(v=>all.some(w=>w[0].toLowerCase()===v)).map(v=>'A '+v).concat(b.qa.map(x=>x[1]));
  return [...b.qa.map(x=>x[1]),...all.map(w=>w[0]).filter(s=>s.length<24)];
 }
 for(const [q,a] of qa){
  if(/^(yes|no)(,|$)/i.test(a)){
   const answer=/^yes/i.test(a)?'Yes':'No';task(q,answer,[answer==='Yes'?'No':'Yes'],{hint:young?gloss(q):'',nopts:2});
  }else task(q,a,readingChoices(q,a),{hint:young?gloss(q):'',nopts:3});
 }
 sec('L',young?'Soruları oku. Resme veya kendine göre İngilizce cevabı tamamla.':'İstenen bilgiyi İngilizce yaz. Kısa ve anlaşılır cümleler kullan.',1);
 const writes=banks.flatMap(b=>b.write),writeDone=new Set();
 for(let i=0;i<3;i++){
  const candidates=[...banks[i%ds.length].write,...writes];let selected;
  for(const [q,a] of candidates){
   if(writeDone.has(q)||forbidden(q))continue;
   const info=cueInfo(q,all);
   if(info.uncued)continue;selected=[q,a,info];break
  }
  if(!selected)throw Error('No guided writing '+book+' '+units);
  const [q,a,info]=selected;writeDone.add(q);
  const alt=banks[i%ds.length].qa.find(([q,a])=>!forbidden(q)&&!q.includes('(')&&a.length<50);
  task(info.s,a==='*'?'Öğrencinin anlamlı ve göreve uygun kendi cevabı.':a,null,{cue:info.cue,backup:alt,write:true});
 }
 const modern=[2,3,5,6,9,10].includes(grade),unitName=modern?'Tema':'Ünite';
 const title=units.length===1?ds[0].title:units.length===2?ds.map(d=>d.title).join(' & '):units.map(n=>n+'.').join(' ')+' '+unitName+' Genel Tekrar';
 const subtitle=units.length===1?units[0]+'. '+unitName+' • Karışık Çalışma Kâğıdı':units.length===2?units.join('. ve ')+'. '+unitName+' Genel Tekrar':units[0]+'–'+units.at(-1)+'. '+unitName+' Genel Tekrar';
 if(key.length!==50||key.some((k,i)=>k.n!==i+1||!k.a)||pages.flat().map(g=>g.items.length).join()!=='5,5,5,4,4,4,4,4,4,4,4,3')throw Error('Invalid question sequence '+book+' '+units);
 return {title,subtitle,grade,units,pages,key,coverage:ds.map(d=>d.unit+'. '+d.title).join(' • ')};
}

const ink='#202D43',accent='#A32920',slate='#475B70',light='#F0F3F5',line='#C6D0D8';
function wrap(ctx,s,w){const output=[];for(const paragraph of String(s).replace(/([A-D]\)) /g,'$1\u00a0').split('\n')){let current='';for(const word of paragraph.split(' ')){if(current&&ctx.measureText(current+' '+word).width>w){output.push(current);current=''}current+=(current?' ':'')+word}output.push(current)}return output}
function canvas(w=1240,h=1754){const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,w,h);return c}
async function loadImg(src){const im=new Image();im.crossOrigin='anonymous';im.src=src;let timer;try{await Promise.race([im.decode(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Image timeout')),6500)})])}finally{clearTimeout(timer)};const c=canvas(220,220),ctx=c.getContext('2d'),scale=202/Math.max(im.width,im.height);ctx.drawImage(im,(220-im.width*scale)/2,(220-im.height*scale)/2,im.width*scale,im.height*scale);return c}
async function picture(cue){
 if(cue.weather){const c=canvas(220,220),ctx=c.getContext('2d');ctx.font='125px Arial';ctx.textAlign='center';ctx.fillText(({sunny:'☀️',rainy:'🌧️',snowy:'❄️',windy:'🌬️',cloudy:'☁️'})[cue.weather],110,155);return c}
 if(cue.color){const c=canvas(220,220),ctx=c.getContext('2d');ctx.fillStyle=cue.color;ctx.strokeStyle='#556575';ctx.lineWidth=5;ctx.beginPath();ctx.roundRect(26,47,168,126,14);ctx.fill();ctx.stroke();return c}
 if(!cue.src)return null;
 try{return await loadImg(cue.src)}catch(e){if(cue.src.includes('/256/'))try{return await loadImg(cue.src.replace('/256/','/512/'))}catch{}return null}
}
function brand(data,number,papi){const c=canvas(),ctx=c.getContext('2d');
 if(papi){ctx.drawImage(papi,76,38,55,55);ctx.drawImage(papi,75,1663,44,44)}
 ctx.fillStyle=accent;ctx.font='bold 27px Arial';ctx.fillText('DİJİ-MEDU  /  ENGLISH',140,65);ctx.font='21px Arial';ctx.fillStyle=slate;ctx.fillText('dijimedu.com  •  app.dijimedu.com',140,90);
 ctx.textAlign='right';ctx.font='bold 24px Arial';ctx.fillText(data.grade+'. SINIF  •  50 SORU',1165,69);ctx.textAlign='left';
 ctx.fillStyle=line;ctx.fillRect(76,105,1088,2);ctx.fillStyle='#D5AAA5';ctx.fillRect(76,1656,1088,2);
 ctx.fillStyle=accent;ctx.font='bold 24px Arial';ctx.fillText('Diji-Medu',125,1691);ctx.fillStyle=slate;ctx.font='19px Arial';ctx.fillText('dijimedu.com  •  app.dijimedu.com',263,1691);ctx.textAlign='right';ctx.fillText('Sayfa '+number,1165,1691);ctx.textAlign='left';return c
}
function put(ctx,s,x,y,w,size=29,bold=false,color=ink){ctx.font=(bold?'bold ':'')+size+'px Arial';ctx.fillStyle=color;const lines=wrap(ctx,s,w);lines.forEach((l,i)=>ctx.fillText(l,x,y+(i+1)*size*1.25));return lines.length*size*1.25}
function student(data,groups,i,papi){
 const c=brand(data,i+1,papi),ctx=c.getContext('2d');let y=120;
 y+=put(ctx,data.title,76,y,1088,i===0?40:34,true)+5;
 y+=put(ctx,data.subtitle,76,y,1088,23,false,slate)+15;
 if(i===0){y+=put(ctx,'Ad Soyad: _______________________   Sınıf: ______   Tarih: __________',76,y,1088,23,true,slate)+18}
 const end=1625,available=end-y,weights=groups.map(g=>1.0+Math.ceil(g.items.length/g.columns)*(g.items.some(x=>x.img)?1.7:1.0)+(g.text?1.5:0)+(g.bank?.length?0.7:0)),total=weights.reduce((a,b)=>a+b,0);
 for(const [gi,g] of groups.entries()){
  const bottom=gi===groups.length-1?end:y+available*weights[gi]/total;
  const barH=58;ctx.fillStyle=light;ctx.fillRect(76,y,1088,barH);ctx.fillStyle=accent;ctx.font='bold 33px Arial';ctx.fillText(g.letter,90,y+40);
  put(ctx,g.heading,145,y+3,1005,27,true);y+=barH+9;
  if(g.text){const sz=data.grade<=4?30:28;ctx.font=(data.grade<=4?'bold ':'')+sz+'px Arial';const h=Math.max(112,wrap(ctx,g.text,1052).length*sz*1.25+20);ctx.fillStyle='#F7F8FA';ctx.fillRect(76,y,1088,h);put(ctx,g.text,91,y+6,1052,sz,data.grade<=4);y+=h+11}
  if(g.bank){y+=put(ctx,g.bank.join('     •     '),88,y,1064,24,true,slate)+12}
  const rows=Math.ceil(g.items.length/g.columns),rh=(bottom-y-13)/rows,w=1088/g.columns;
  if(rh<50)throw Error('Section layout overflow '+data.grade+' '+data.units+' '+g.letter);
  for(let k=0;k<g.items.length;k++){
   const q=g.items[k],col=k%g.columns,row=Math.floor(k/g.columns),x=76+col*w,top=y+row*rh;
   if(col){ctx.fillStyle=line;ctx.fillRect(x,top,1,rh)}
   if(row){ctx.fillStyle=line;ctx.fillRect(x,top,w,1)}
   let left=x+12,ty=top+9,space=w-24;
   if(q.img){const sz=Math.min(g.columns===4?105:126,rh*.52);ctx.drawImage(q.img,left+(g.columns===4?(space-sz)/2:0),ty,sz,sz);if(g.columns===4){ty+=sz+3}else{left+=sz+10;space-=sz+10}}
   const stem=q.img?q.stem:(q.fallback||q.stem),prefix=q.n+'. ';
   // Measure both stems and choices; use the largest readable size that fits.
   let size=data.grade<=4?27:25,choiceSize,need;
   const options=q.options?q.options.map((v,j)=>L[j]+') '+v):[];
   do{
    ctx.font='bold '+size+'px Arial';const a=wrap(ctx,prefix+stem,space).length*size*1.25;
    ctx.font=(size-2)+'px Arial';choiceSize=size-2;
    const o=options.length?wrap(ctx,options.join('    '),space).length*choiceSize*1.25:0;
    need=a+o+(q.hint?29:0)+(q.write?24:0)+10;
    if(need<=top+rh-ty||size<=18)break;size--;
   }while(size>18);
   ctx.fillStyle=accent;ctx.font='bold '+size+'px Arial';ctx.fillText(prefix,left,ty+size*1.25);const nw=ctx.measureText(prefix).width;
   const t=put(ctx,stem,left+nw,ty,space-nw,size,true);ty+=t+4;
   if(q.hint){ty+=put(ctx,q.hint,left,ty,space,18,false,slate)+3}
   if(options.length)ty+=put(ctx,options.join('    '),left,ty,space,choiceSize,false);
   if(q.write){ctx.fillStyle=slate;ctx.fillRect(left,Math.min(top+rh-12,ty+25),space,1.3)}
  }
  y=bottom+8;
 }
 return c
}
function wrapCount(s,w,ctx,size){ctx.font=size+'px Arial';return wrap(ctx,s,w).length}
function answers(data,papi){
 const c=brand(data,6,papi),ctx=c.getContext('2d');let y=125;y+=put(ctx,'Cevap Anahtarı',76,y,1088,43,true)+13;y+=put(ctx,data.subtitle,76,y,1088,25,false,slate)+12;
 const entries=data.key.slice(0,47);for(let col=0;col<5;col++){
  const x=76+col*217.6;ctx.fillStyle=light;ctx.fillRect(x,y,217,45);put(ctx,(col*10+1)+'–'+Math.min(47,(col+1)*10),x+16,y,190,24,true,accent);
  for(let row=0;row<10;row++){const k=entries[col*10+row];if(!k)continue;const yy=y+45+row*47;ctx.fillStyle=line;ctx.fillRect(x,yy+46,217,1);put(ctx,k.n+'.  '+k.a.split(' · ')[0],x+16,yy,190,25,true)}
 }
 y+=543;ctx.fillStyle=light;ctx.fillRect(76,y,1088,50);put(ctx,'L  •  Yazma cevapları',89,y+1,1060,26,true);y+=62;
 for(const k of data.key.slice(47)){y+=put(ctx,k.n+'.  '+k.a,89,y,1060,25,true)+12}
 y+=16;y+=put(ctx,'Kişisel ve açık uçlu sorularda anlamlı, temaya uygun farklı cevaplar kabul edilir.',76,y,1088,21,false,slate)+18;
 put(ctx,'Kapsam: '+data.coverage,76,y,1088,22,false,slate);
 return c;
}
export async function renderMixed(data){
 const papi=await loadImg('/papi-head.png');
 await Promise.all(data.pages.flatMap(g=>g.flatMap(s=>s.items)).filter(q=>q.cue).map(async q=>{q.img=await picture(q.cue);if(!q.img&&q.backup){q.stem=q.backup[0];q.fallback=q.stem;const k=data.key[q.n-1];k.a=q.backup[1];k.answer=q.backup[1]}}));
 // A failed remote image never becomes an empty picture question: it keeps a textual cue.
 for(const s of data.pages.flat())if(s.items.some(q=>q.cue&&!q.img))s.heading=s.heading.replace('Görsele bak.','Görsele veya kelime ipucuna bak.').replace('Her görselin altına','Her görselin veya ipucunun yanına').replace('Resme veya kendine','Resme, ipucuna veya kendine');
 const canvases=data.pages.map((g,i)=>student(data,g,i,papi));canvases.push(answers(data,papi));
 return {canvases,data,papi};
}
