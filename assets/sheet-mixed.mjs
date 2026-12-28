import {speakingIcon} from './exam-art.mjs';

// Each line in a book follows the unit order in sheets-{book}.json.
export function parse(text){
 const data={};let rows;
 for(const line of text.trim().split(/\r?\n/)){
  if(/^\d+c?$/.test(line))rows=data[line]=[];
  else rows.push(line.split('|'));
 }
 return data;
}
const pairs=s=>s.split(';').map(p=>p.split('='));
const letters='ABCDE';
const extra={
 '1-1':'morning=sabah;night=gece;day=gün;evening=akşam;friend=arkadaş;smile=gülümseme;wave=el sallamak;thanks=teşekkürler;good=iyi;again=tekrar',
 '1-2':'name=isim;scared=korkmuş;sleepy=uykulu;boy=erkek çocuk;girl=kız çocuk;smile=gülümseme;cry=ağlamak',
 '1-3':'gold=altın rengi;silver=gümüş rengi;light=açık renk;dark=koyu renk;paint=boya;rainbow=gökkuşağı;sky=gökyüzü',
 '1-4':'zero=sıfır;thirteen=on üç;fourteen=on dört;fifteen=on beş;count=saymak;number=sayı;plus=artı',
 '1-5':'ruler=cetvel;board=tahta;door=kapı;window=pencere;paper=kâğıt;glue=yapıştırıcı;crayon=pastel boya',
 '1-6':'aunt=teyze;uncle=dayı;cousin=kuzen;home=ev;love=sevgi;parents=anne ve baba;grandpa=dede',
 '1-7':'bee=arı;goat=keçi;frog=kurbağa;bear=ayı;mouse=fare;tiger=kaplan;hen=tavuk',
 '1-8':'read=okumak;write=yazmak;sleep=uyumak;sing=şarkı söylemek;swim=yüzmek;draw=çizmek;dance=dans etmek',
 '11-1':'recruiter=işe alım uzmanı;contract=sözleşme;promotion=terfi',
 '11-2':'canvas=tuval;craft=el sanatı;workshop=atölye',
 '11-5':'memory=anı;nostalgia=geçmiş özlemi;village=köy;reunion=yeniden buluşma;diary=günlük;decade=on yıl;relic=kalıntı',
 '11-9':'sincere=samimi;thoughtful=düşünceli;stubborn=inatçı',
 '12-5':'motivation=güdülenme;distraction=dikkat dağıtıcı unsur;reward=ödül',
 '12-6':'grateful=minnettar;courtesy=nezaket;inconvenience=zahmet'
};
const art={
 clock:['08:00','clock'],
 camera:['photo','camera'],home:['house','home'],heart:['health','heart'],glasses:['person with glasses','glasses'],
 curly:['person curly hair','curly hair'],person:['person','straight hair'],board:['smart board','board'],
 post:['post office','letter'],space:['rocket space','rocket'],station:['space station','space station'],
 wind:['wind','wind turbine'],solar:['solar','solar panel'],museum:['city','city buildings'],
 phone:['phone','video player'],weather:['rain','rain'],planet:['Earth','Earth'],art:['art','painting'],
 flag:['flag','flag'],clinic:['clinic','hospital'],recycle:['recycle','recycling'],forest:['forest','mountains'],
 message:['message','chat'],computer:['computer','laptop'],city:['city','city buildings']
};
function icons(raw){
 return raw.includes('=')?pairs(raw):raw.split(' ').map(k=>art[k]||[k,k]);
}
function agenda(d,name){
 if(d.book==='8'&&d.unit===1)return [
  'YOU ARE INVITED   /   Saturday at Willow Park',
  ['14:00   •   Meet at the east gate   /   Ece','14:30   •   Picnic by the lake   /   Arda','15:15   •   Team games on the field   /   Nil','Rain plan   •   Meet at the school gym instead.'],
  [['You arrive at 14:20. Which activity have you missed?','meeting at the east gate'],['Who leads the first activity after the picnic?','Nil'],['Where should you go if it rains?','the school gym']]];
 const grade=d.grade,young=d.grade<4, hour=9+d.unit%3;
 const sessions=young?['Song','Game','Story']:[
  ['Welcome','Workshop','Team challenge'],['Opening talk','Group task','Quiz'],['Registration','Demonstration','Discussion'],
  ['Introductions','Practice','Presentation'],['Planning','Team project','Feedback']
 ][(grade+d.unit)%5];
 const names=['Ada','Leo','Mia','Can','Eda','Ben'].slice(d.unit%4,d.unit%4+3);
 const start=young?30:10+5*((grade+d.unit)%6);
 const times=[hour+':00',hour+':'+start,hour+1+':00'];
 const rows=sessions.map((s,i)=>times[i]+'     /     '+s+'     /     '+names[i]);
 return [name+'   /   '+['Friday','Monday','Saturday'][d.unit%3],rows,young?
  [['Who leads the song?',names[0]],['What time is the game?',times[1]],['What comes last?',sessions[2]]]:
  [['Which session follows '+sessions[0].toLowerCase()+'?',sessions[1]],['Who leads the final session?',names[2]],['How many minutes are there between the last two start times?',(60-start)+' minutes']]];
}
export function make(ds,stories,scenes,base){
 const {book,grade}=ds[0],review=ds.length>1,units=ds.map(d=>d.unit);
 let seed=units.reduce((v,n)=>v*31+n,grade*13+book.length)>>>0;
 function random(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
 function mix(list){
  const a=[...list];
  for(let i=a.length-1;i>0;i--){const j=random(i+1);[a[i],a[j]]=[a[j],a[i]]}
  if(a.length>1&&a.every((x,i)=>x===list[i]))a.push(a.shift());
  return a;
 }
 const story=d=>stories[book][d.unit-1],scene=d=>scenes[book][d.unit-1];
 const content=mix(ds),pick=n=>content[n%ds.length];
 const wordSets=ds.map(d=>{
  const extraWords=extra[book+'-'+d.unit];
  const all=d.words.concat(extraWords?pairs(extraWords):[],base?.find(t=>t.unit===d.unit)?.words||[]);
  return mix(all.filter(([en,tr])=>en&&tr&&!/[.?!]$/.test(en)&&en.length<33&&tr.length<60));
 });
 const used=new Set(),translations=new Set();
 function word(i,spelling=false){
  for(let k=0;k<ds.length;k++){
   const j=(i+k)%ds.length;
   const match=wordSets[j].find(([en,tr])=>!used.has(en.toLowerCase())&&!translations.has(tr.toLocaleLowerCase('tr'))&&
    (!spelling||(/^[a-zA-Zé]{3,14}$/.test(en)&&new Set(en.toLowerCase()).size>1)));
   if(match){used.add(match[0].toLowerCase());translations.add(match[1].toLocaleLowerCase('tr'));return match}
  }
  throw Error('Insufficient words '+book+' '+units);
 }
 const pages=[[],[],[],[]],key=[],counts=[];
 let page=0,section='';
 const row=(s,props={})=>pages[page].push({s,...props});
 function head(s){section=lettersFull[counts.length];counts.push(0);row(section+'    '+s,{big:true})}
 const lettersFull='ABCDEFGHIJKL';
 function ask(s,a,props={}){
  const n=key.length+1;
  key.push({n,a,section});counts[counts.length-1]++;
  row(n+'.   '+s,{n,...props});
 }
 function bank(answers){
  const options=mix(answers);
  row(options.map((x,i)=>letters[i]+') '+x).join('     •     '),{box:true});
  return answers.map(a=>letters[options.indexOf(a)]+' · '+a);
 }
 const title=grade+'. Sınıf '+(book.endsWith('c')?'ÇYD ':'')+'İngilizce   /   '+(review?'Genel tekrar  '+units.join(', '):units[0]+'. '+ds[0].title);
 row(title,{title:true});
 row('Name: ___________________    Class: _____    Date: _________');
 head('Match each picture with a word or phrase.');
 const pictures=mix(icons(scene(pick(3))[1]));
 const imageKeys=bank(pictures.map(p=>p[1]));
 const strip={icons:[]};row('',strip);
 pictures.forEach(([label],i)=>{
  const n=key.length+1;
  strip.icons.push({label,n});key.push({n,a:imageKeys[i],section});counts[0]++;
 });
 // Reserve short words before selecting the matching and multiple-choice items.
 const spelling=Array.from({length:8},(_,i)=>word(i,true));
 head('Match the words with their Turkish meanings.');
 const vocab=Array.from({length:5},(_,i)=>word(i+8));
 const meanings=bank(vocab.map(w=>w[1]));
 vocab.forEach(([en],i)=>ask(en+'    (       )',meanings[i]));
 head('Write the missing letters.');
 spelling.slice(0,4).forEach(([en,tr])=>{
  const mask=1+random(en.length-1);
  ask([...en].map((c,i)=>i===mask||grade>=5&&en.length>5&&i===(mask+3)%en.length?'__':c).join(' ')+'     /     '+tr,en);
 });
 head('Unscramble the letters.');
 spelling.slice(4).forEach(([en,tr])=>{
  let a=mix([...en.toUpperCase()]).join('');
  if(a===en.toUpperCase())a=a.slice(1)+a[0];
  ask([...a].join(' ')+'    /    '+tr+'    __________________',en);
 });
 page=1;
 head('Complete the text. Use each word once.');
 const answers=[],passage=story(pick(1))[4].replace(/\*([A-Za-zé]+)/g,(_,answer)=>{
  answers.push(answer);return '('+(key.length+answers.length)+') __________';
 });
 const fill=bank(answers);
 row(passage,{text:true});
 fill.forEach(a=>{key.push({a,n:key.length+1,section});counts[4]++});
 head('Circle the correct meaning.');
 for(let i=0;i<5;i++){
  const [en,tr]=word(i+13),reverse=i%2,answer=reverse?en:tr;
  const choices=[answer],source=mix(wordSets[(i+13)%ds.length]);
  for(const w of source){
   const c=w[reverse?0:1];
   if(w[0].toLowerCase()!==en.toLowerCase()&&w[1]!==tr&&!choices.includes(c))choices.push(c);
   if(choices.length===(grade<=3?3:4))break;
  }
  const options=mix(choices);
  ask((reverse?tr:en)+'   /   '+options.map((v,j)=>letters[j]+') '+v).join('    '),letters[options.indexOf(answer)]+' · '+answer);
 }
 head('Translate into Turkish.');
 const sentences=content.map(d=>mix([...pairs(story(d)[7]||'').filter(p=>p.length===2),...d.words,...(base?.find(t=>t.unit===d.unit)?.words||[])].filter(w=>/[.!?]$/.test(w[0]))));
 const done=new Set();
 for(let i=0;i<4;i++){
  const [en,tr]=sentences[i%ds.length].find(([e])=>!done.has(e));
  done.add(en);ask(en,tr,{write:1});
 }
 head('Complete the conversation. Match each line to a reply.');
 const chat=pairs(scene(pick(2))[2]);
 const replies=bank(chat.map(p=>p[1]));
 chat.forEach(([q],i)=>ask('A: '+q+'      B: (       )',replies[i]));
 page=2;
 const [name,storyText,questions,tf]=story(pick(0));
 head('Read and complete the notes or answer the questions.');
 row(name,{title:true});row(storyText,{box:true,text:true});
 pairs(questions).forEach(([q,a])=>ask(q,a,{write:1}));
 head('Read again. Mark true (T) or false (F).');
 mix(tf.split(';')).forEach(t=>ask('(       )   '+t.slice(1),t[0]==='+'?'T':'F'));
 page=3;
 head('Read the notice and answer the questions.');
 const focus=pick(4),[event,schedule,tasks]=agenda(focus,scene(focus)[0]);
 row(event,{title:true});
 schedule.forEach(s=>row(s,{box:true}));
 tasks.forEach(([q,a])=>ask(q,a,{write:1}));
 head(grade<4?'Write your own answers.':'Write in your own words.');
 for(let i=0;i<2;i++){
  const d=review?pick(i+5):pick(0);
  const samples=book==='8'&&d.unit===1?['Would you like to join our picnic at Willow Park at two on Saturday?', 'Thanks for inviting me, but I have to visit my grandparents.']:[];
  const criteria=grade<4?'Anlamlı sözcük veya kısa yanıt.':i?'İstenen ayrıntı ve bağlama uygun ifade.':'Görevle uyumlu içerik ve anlaşılır anlatım.';
  ask(story(d)[5+i],samples[i]||criteria,{write:grade<4?2:3});
 }
 if(counts.join()!=='5,5,4,4,5,5,4,4,5,4,3,2'||key.some(k=>!k.a||/undefined/.test(k.a)))throw Error('Invalid sheet '+book+' '+units);
 return {title,pages,key};
}
export function drawIcon(label){
 const c=document.createElement('canvas');c.width=c.height=220;
 const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,220,220);speakingIcon(ctx,label,5,5,210,210);
 return c;
}

const ink='#172f43',accent='#12645e';
function wrap(ctx,s,w){
 const lines=[];let line='';
 for(const word of s.replace(/([A-E]\)) /g,'$1\u00a0').split(' ')){
  if(line&&ctx.measureText(line+' '+word).width>w){lines.push(line);line=''}
  line=line?line+' '+word:word;
 }
 if(line)lines.push(line);
 return lines;
}
function pageCanvas(title,number){
 const c=document.createElement('canvas');c.width=1240;c.height=1754;
 const ctx=c.getContext('2d');
 ctx.fillStyle='white';ctx.fillRect(0,0,1240,1754);
 ctx.fillStyle=ink;ctx.font='bold 35px Arial';ctx.fillText('DijiMedu',70,76);
 ctx.font='bold 21px Arial';ctx.textAlign='right';ctx.fillStyle=accent;
 ctx.fillText(number===5?'TEACHER   /   ANSWER KEY':'ENGLISH    /    PRACTICE     +     '+String(number).padStart(2,'0'),1170,72);
 ctx.fillRect(70,98,1100,4);ctx.fillStyle=ink;ctx.font='21px Arial';ctx.fillText(number+'   /   5',1170,1694);
 ctx.textAlign='left';ctx.fillText(title,70,1694,965);ctx.fillRect(70,1650,1100,2);
 return c;
}
function studentPage(title,rows,page){
 const c=pageCanvas(title,page),ctx=c.getContext('2d');
 function layout(size){
  return rows.map(r=>{
   const font=(r.big||r.title?'bold ':'')+(size+(r.title?5:r.big?1:0))+'px Arial';
   ctx.font=font;
   const lines=wrap(ctx,r.s,r.box?1030:r.big?1010:1080);
   const step=Math.ceil(size*(r.text?1.65:1.27));
   return {...r,lines,font,step,h:r.icons?190:step*lines.length+(r.big?27:r.title?18:r.box?22:6)+(r.write||0)*54};
  });
 }
 let size=32,items,total;
 do{
  items=layout(size);total=items.reduce((n,r)=>n+r.h,0);
  if(total<=1480)break;
  size--;
 }while(size>=19);
 if(total>1480)throw Error('Page overflow: '+title+' '+page);
 c.dataset.font=size;
 const gap=Math.min(33,(1500-total)/(items.length-1));
 let y=125;
 for(const r of items){
  if(r.icons){
   r.icons.forEach(({img,n},i)=>{
    const x=70+i*220;ctx.drawImage(img,x+48,y,124,124);
    ctx.fillStyle=ink;ctx.font='bold 27px Arial';ctx.fillText(n+'.   (       )',x+54,y+166);
   });
  }else{
   if(r.big){ctx.fillStyle='#e6efee';ctx.fillRect(70,y,1100,r.h);ctx.fillStyle=accent;ctx.fillRect(70,y,7,r.h)}
   if(r.box){ctx.strokeStyle='#92aaa9';ctx.lineWidth=1.8;ctx.strokeRect(71,y,1098,r.h)}
   ctx.fillStyle=r.big||r.title?accent:ink;ctx.font=r.font;
   const start=y+(r.big?13:r.box?10:r.title?9:3)+r.step*.78;
   r.lines.forEach((l,i)=>ctx.fillText(l,r.big||r.box?95:73,start+i*r.step));
   for(let i=0;i<r.write;i++){
    ctx.fillStyle='#94a7ad';ctx.fillRect(110,y+r.h-7-i*54,1050,1.4);
   }
  }
  y+=r.h+gap;
 }
 return c;
}
function answerPage(title,key){
 const c=pageCanvas(title,5),ctx=c.getContext('2d');
 ctx.fillStyle=ink;ctx.font='bold 33px Arial';ctx.fillText(title,70,162,1090);
 ctx.font='23px Arial';ctx.fillText('G ve L bölümlerinde anlamı doğru aktaran farklı yanıtlar kabul edilebilir.',70,209);
 ctx.fillStyle='#cedcda';ctx.fillRect(612,244,2,1340);
 for(let side=0;side<2;side++){
  const entries=side?key.slice(28):key.slice(0,28);
  const x=side?640:70;
  let size=27,lines,height;
  do{
   ctx.font=size+'px Arial';
   lines=entries.map(k=>wrap(ctx,k.a,436));
   height=lines.reduce((n,l)=>n+l.length*(size+6)+9,0);
   if(height<=1340)break;
   size--;
  }while(size>=18);
  if(height>1340)throw Error('Key overflow '+title);
  let y=249;
  entries.forEach((k,i)=>{
   const h=lines[i].length*(size+6)+9+(1340-height)/entries.length;
   if(!(i%2)){ctx.fillStyle='#f0f5f4';ctx.fillRect(x,y,530,h)}
   ctx.font='bold '+(size-2)+'px Arial';ctx.fillStyle=accent;ctx.fillText(k.section+' '+k.n,x+10,y+size+5);
   ctx.font=size+'px Arial';ctx.fillStyle=ink;lines[i].forEach((l,j)=>ctx.fillText(l,x+81,y+size+5+j*(size+6)));
   y+=h;
  });
 }
 return c;
}
export function renderMixed(data){
 const {title,pages,key}=data;
 for(const r of pages.flat())if(r.icons)for(const entry of r.icons)entry.img=drawIcon(entry.label);
 const canvases=pages.map((rows,i)=>studentPage(title,rows,i+1));
 canvases.push(answerPage(title,key));
 const groups=pages.map((rows,i)=>[
  {s:'DijiMedu   /   '+title+'   •   '+(i+1),big:true},
  ...rows.filter(r=>i||!r.title).flatMap(r=>[{...r,big:r.big||r.title},...Array.from({length:r.write||0},()=>({s:'    ______________________________________________________________'}))])
 ]);
 const keyRows=[{s:'DijiMedu    /    Cevap anahtarı    •    '+title,big:true}];
 for(let i=0;i<key.length;i+=2)keyRows.push({s:key.slice(i,i+2).map(k=>k.section+k.n+'   '+k.a).join('          /          ')});
 keyRows.push({s:'G ve L için anlamı doğru aktaran farklı yanıtlar kabul edilebilir.'});
 return {canvases,groups:[...groups,keyRows]};
}
