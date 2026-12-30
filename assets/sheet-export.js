'use strict';
const {kinds,choose,pool,esc,lines}=window.Sheets;
const $=id=>document.getElementById(id);
const app=$('app'),ua=navigator.userAgent;
if(/Android/i.test(ua)){app.href='https://play.google.com/store/apps/details?id=com.dijimedu.ingilizce';app.textContent='Google Play’den indir'}
if(/iPhone|iPad|iPod/.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1){app.href='https://apps.apple.com/tr/app/id6828143078';app.textContent='App Store’dan indir'}
const bytes=s=>new TextEncoder().encode(s);
const binary=s=>Uint8Array.from(atob(s.split(',')[1]),c=>c.charCodeAt(0));
const jpg=c=>binary(c.toDataURL('image/jpeg',.92));
// A4 proof canvases become single full-page JPEG streams.
function pdf(pages){
 const parts=[],offset=[0];let size=0;
 function add(v){if(typeof v==='string')v=bytes(v);parts.push(v);size+=v.length}
 function object(...args){offset.push(size);add((offset.length-1)+' 0 obj\n');args.forEach(add);add('\nendobj\n')}
 add('%PDF-1.4\n');
 object('<< /Type /Catalog /Pages 2 0 R >>');
 object('<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
 pages.forEach((c,i)=>{
  const n=3+i*3,data=jpg(c),paint='q 595 0 0 842 0 0 cm /PageArt Do Q';
  object('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /PageArt '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>');
  object('<< /Type /XObject /Subtype /Image /Width '+c.width+' /Height '+c.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+data.length+' >>\nstream\n',data,'\nendstream');
  object('<< /Length '+paint.length+' >>\nstream\n'+paint+'\nendstream')
 });
 const start=size;
 add('xref\n0 '+offset.length+'\n0000000000 65535 f \n'+offset.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offset.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF');
 return new Blob(parts,{type:'application/pdf'})
}
// Store UTF-8 XML and already-compressed JPEGs as standard ZIP entries.
function zip(files){
 const short=n=>new Uint8Array([n,n>>>8]),long=n=>new Uint8Array([n,n>>>8,n>>>16,n>>>24]);
 const body=[],dir=[];let pos=0;
 for(const [path,value] of Object.entries(files)){
  const name=bytes(path),data=typeof value==='string'?bytes(value):value;
  let crc=-1;for(const x of data){crc^=x;for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
  const fields=[short(20),short(0),short(0),short(0),short(33),long(~crc),long(data.length),long(data.length),short(name.length),short(0)];
  body.push(long(0x04034b50),...fields,name,data);
  dir.push(long(0x02014b50),short(20),...fields,new Uint8Array(10),long(pos),name);
  pos+=30+name.length+data.length;
 }
 const n=Object.keys(files).length;
 return new Blob([...body,...dir,long(0x06054b50),long(0),short(n),short(n),long(new Blob(dir).size),long(pos),short(0)],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})
}
function word(groups,mixed=false){
 const ns='http://schemas.openxmlformats.org/',rel=ns+'officeDocument/2006/relationships',rels=s=>'<Relationships xmlns="'+ns+'package/2006/relationships">'+s+'</Relationships>';
 const f={'[Content_Types].xml':'<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>','_rels/.rels':rels('<Relationship Id="main" Type="'+rel+'/officeDocument" Target="word/document.xml"/>')};
 let xml='',links='',id=0;
 for(const [i,rows] of groups.entries()){
  if(i&&!mixed)xml+='<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
  for(const {s,img,big,icons} of rows){
   let drawing='';
   for(const icon of icons||(img?[{img}]:[])){
    const img=icon.img;
    if(icons)drawing+='<w:r><w:t xml:space="preserve">  '+icon.n+'. (    ) </w:t></w:r>';
    id++;f['word/media/'+id+'.jpg']=jpg(img);links+='<Relationship Id="r'+id+'" Type="'+rel+'/image" Target="media/'+id+'.jpg"/>';
    drawing+=`<w:r><w:drawing><wp:inline><wp:extent cx="730000" cy="730000"/><wp:docPr id="${id}" name="Resim ${id}"/><a:graphic><a:graphicData uri="${ns}drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${id}" name="Resim"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="r${id}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="730000" cy="730000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
   }
   if(icons)drawing=drawing.replaceAll('730000','520000');
   const next=mixed&&big&&rows[0].s===s&&i?'<w:pageBreakBefore/>':'';
   xml+='<w:p><w:pPr>'+(mixed&&big?'<w:keepNext/>':'')+'<w:keepLines/>'+next+'<w:spacing w:after="'+(mixed?[210,175,295,255,150][i]:120)+'"/></w:pPr>' +drawing+'<w:r><w:rPr>'+(big?'<w:b/><w:color w:val="BC2644"/><w:sz w:val="26"/>':'<w:sz w:val="22"/>')+'</w:rPr><w:t xml:space="preserve">'+esc(s)+'</w:t></w:r></w:p>';
  }
 }
 if(mixed)xml=xml.replaceAll('BC2644','12645E').replaceAll('w:val="26"','w:val="24"');
 f['word/_rels/document.xml.rels']=rels(links);
 f['word/document.xml']=`<w:document xmlns:w="${ns}wordprocessingml/2006/main" xmlns:r="${rel}" xmlns:wp="${ns}drawingml/2006/wordprocessingDrawing" xmlns:a="${ns}drawingml/2006/main" xmlns:pic="${ns}drawingml/2006/picture"><w:body>${xml}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="720" w:right="800" w:bottom="720" w:left="800"/></w:sectPr></w:body></w:document>`;
 return zip(f)
}
function mixedWord(data,papi){
 const ns='http://schemas.openxmlformats.org/',rel=ns+'officeDocument/2006/relationships',rels=s=>'<Relationships xmlns="'+ns+'package/2006/relationships">'+s+'</Relationships>';
 const f={'[Content_Types].xml':'<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>','_rels/.rels':rels('<Relationship Id="main" Type="'+rel+'/officeDocument" Target="word/document.xml"/><Relationship Id="core" Type="'+ns+'package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>')}; 
 let links='<Relationship Id="header" Type="'+rel+'/header" Target="header1.xml"/><Relationship Id="footer" Type="'+rel+'/footer" Target="footer1.xml"/>',id=1;
 const attrs='xmlns:w="'+ns+'wordprocessingml/2006/main" xmlns:r="'+rel+'" xmlns:wp="'+ns+'drawingml/2006/wordprocessingDrawing" xmlns:a="'+ns+'drawingml/2006/main" xmlns:pic="'+ns+'drawingml/2006/picture"';
 const font=(s,size=23,bold=false,color='202D43')=>'<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/>'+ (bold?'<w:b/>':'')+'<w:color w:val="'+color+'"/><w:sz w:val="'+size+'"/></w:rPr><w:t xml:space="preserve">'+esc(s)+'</w:t></w:r>';
 const paragraph=(content,after=65,extra='')=>'<w:p><w:pPr><w:spacing w:after="'+after+'" w:line="255" w:lineRule="auto"/>'+extra+'</w:pPr>'+content+'</w:p>';
 const draw=(rid,n,size)=>'<w:r><w:drawing><wp:inline><wp:extent cx="'+size+'" cy="'+size+'"/><wp:docPr id="'+n+'" name="Görsel '+n+'"/><a:graphic><a:graphicData uri="'+ns+'drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="'+n+'" name="Görsel"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="'+rid+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+size+'" cy="'+size+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
 const picture=(img,size=640000)=>{let n=++id;f['word/media/'+n+'.jpg']=jpg(img);links+='<Relationship Id="r'+n+'" Type="'+rel+'/image" Target="media/'+n+'.jpg"/>';return draw('r'+n,n,size)};
 const tab=(cells,cols=2,shade='',heights=0)=>{
  const width=Math.floor(10220/cols);let x='<w:tbl><w:tblPr><w:tblW w:w="10220" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblBorders><w:insideH w:val="single" w:sz="5" w:color="C6D0D8"/><w:insideV w:val="single" w:sz="5" w:color="C6D0D8"/></w:tblBorders><w:tblCellMar><w:top w:w="70" w:type="dxa"/><w:left w:w="95" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/><w:right w:w="95" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+Array.from({length:cols},()=>'<w:gridCol w:w="'+width+'"/>').join('')+'</w:tblGrid>';
  for(let i=0;i<cells.length;i+=cols){x+='<w:tr><w:trPr><w:cantSplit/>'+(heights?'<w:trHeight w:val="'+heights+'" w:hRule="atLeast"/>':'')+'</w:trPr>';for(let j=0;j<cols;j++)x+='<w:tc><w:tcPr><w:tcW w:w="'+width+'" w:type="dxa"/><w:vAlign w:val="center"/>'+(shade?'<w:shd w:fill="'+shade+'"/>':'')+'</w:tcPr>'+(cells[i+j]||paragraph(''))+'</w:tc>';x+='</w:tr>'}
  return x+'</w:tbl>';
 };
 f['word/media/papi.jpg']=jpg(papi);const pr=rels('<Relationship Id="papi" Type="'+rel+'/image" Target="media/papi.jpg"/>');
 f['word/_rels/header1.xml.rels']=pr;f['word/_rels/footer1.xml.rels']=pr;
 const border='<w:pBdr><w:bottom w:val="single" w:sz="5" w:color="C6D0D8"/></w:pBdr>';
 f['word/header1.xml']='<w:hdr '+attrs+'>'+paragraph(draw('papi',901,360000)+font(' DİJİ-MEDU  /  ENGLISH',22,true,'A32920')+font('     dijimedu.com  •  app.dijimedu.com',17,false,'475B70')+font('     '+data.grade+'. SINIF • 50 SORU',18,true,'475B70'),70,border)+'</w:hdr>';
 f['word/footer1.xml']='<w:ftr '+attrs+'>'+paragraph(draw('papi',902,290000)+font(' Diji-Medu',18,true,'A32920')+font('     dijimedu.com  •  app.dijimedu.com                     Sayfa ',17,false,'475B70')+'<w:fldSimple w:instr="PAGE"/>',0,'<w:pBdr><w:top w:val="single" w:sz="5" w:color="D5AAA5"/></w:pBdr>')+'</w:ftr>';
 let xml='';
 for(let i=0;i<data.pages.length;i++){
  xml+=paragraph(font(data.title,i===0?36:31,true),65,i?'<w:pageBreakBefore/>':'');
  xml+=paragraph(font(data.subtitle,21,false,'475B70'),145);
  if(i===0)xml+=paragraph(font('Ad Soyad: ________________________ Sınıf: ______ Tarih: __________',21,true,'475B70'),150);
  for(const g of data.pages[i]){
   xml+=paragraph(font(g.letter+'    ',26,true,'A32920')+font(g.heading,24,true),70,'<w:shd w:fill="F0F3F5"/><w:keepNext/>');
   if(g.text)xml+=tab([paragraph(font(g.text,data.grade<=4?25:23,data.grade<=4),95)],1,'F7F8FA');
   if(g.bank)xml+=paragraph(font(g.bank.join('    •    '),22,true,'475B70'),95);
   const cells=g.items.map(q=>{
    let x='',stem=q.img?q.stem:(q.fallback||q.stem);
    if(q.img)x+=paragraph(picture(q.img,g.columns===4?650000:550000),20,'<w:jc w:val="center"/>');
    const chunks=stem.split('\n');x+=paragraph(font(q.n+'. ',23,true,'A32920')+font(chunks[0],23,true),35);
    for(const chunk of chunks.slice(1))x+=paragraph(font(chunk,23),40);
    if(q.hint)x+=paragraph(font(q.hint,18,false,'475B70'),30);
    if(q.options)x+=paragraph(font(q.options.map((v,j)=>'ABCD'[j]+') '+v).join('    '),21),35);
    if(q.write)x+=paragraph(font('________________________________________________',21),40);
    return x;
   });
   xml+=tab(cells,g.columns,'',i===0?880:i===1&&g.letter==='C'?1160:0);
   xml+=paragraph(font(' ',3),80);
  }
 }
 xml+=paragraph(font('Cevap Anahtarı',36,true),100,'<w:pageBreakBefore/>')+paragraph(font(data.subtitle,22,false,'475B70'),140);
 const cells=[];for(let r=0;r<10;r++)for(let c=0;c<5;c++){const k=data.key[c*10+r];cells.push(k&&k.n<=47?paragraph(font(k.n+'.  '+k.a.split(' · ')[0],23,true),60):paragraph(''))}
 xml+=tab(cells,5,'',430)+paragraph(font('L  •  Yazma cevapları',25,true,'A32920'),100);
 for(const k of data.key.slice(47))xml+=paragraph(font(k.n+'.  '+k.a,22,true),100);
 xml+=paragraph(font('Kişisel ve açık uçlu sorularda anlamlı, temaya uygun farklı cevaplar kabul edilir.',20,false,'475B70'),100)+paragraph(font('Kapsam: '+data.coverage,20,false,'475B70'));
 f['word/_rels/document.xml.rels']=rels(links);
 f['word/document.xml']='<w:document '+attrs+'><w:body>'+xml+'<w:sectPr><w:headerReference w:type="default" r:id="header"/><w:footerReference w:type="default" r:id="footer"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1120" w:right="843" w:bottom="1000" w:left="843" w:header="350" w:footer="350"/></w:sectPr></w:body></w:document>';
 f['docProps/core.xml']='<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>'+esc(data.title)+'</dc:title><dc:creator>Diji-Medu</dc:creator><cp:lastModifiedBy>Diji-Medu</cp:lastModifiedBy></cp:coreProperties>';
 return zip(f);
}
async function image(src){
 const img=new Image();img.crossOrigin='anonymous';img.src=src;
 try{await img.decode()}catch(err){
  if(!src.includes('/256/'))throw err;
  img.src=src.replace('/256/','/512/');await img.decode()
 }
 const c=document.createElement('canvas');c.width=c.height=256;
 const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,256,256);
 const k=256/Math.max(img.width,img.height),w=img.width*k,h=img.height*k;
 ctx.drawImage(img,(256-w)/2,(256-h)/2,w,h);return c
}
function render(groups){
 const pages=[];
 for(const rows of groups){
  let ctx,y;
  function page(){
   const c=document.createElement('canvas');c.width=1240;c.height=1754;pages.push(c);ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,1240,1754);
   ctx.fillStyle='#192949';ctx.fillRect(0,0,1240,95);ctx.fillStyle='#fff';ctx.font='bold 40px Arial';ctx.fillText('DijiMedu',62,62);ctx.font='26px Arial';ctx.fillText('İNGİLİZCE     /     '+pages.length,946,60);ctx.fillStyle='#455981';ctx.fillText('dijimedu.com   •   İngilizce çalışma kâğıtları',62,1700);y=125
  }
  page();
  for(const {s,big,img,reserve} of rows){
   const font=big?'bold 34px Arial':'30px Arial';ctx.font=font;
   const text=[''];for(const token of s.split(' ')){
    if(ctx.measureText(text.at(-1)+token).width>(img?910:1060))text.push('');
    text[text.length-1]+=token+' ';
   }
   const h=Math.max(img?175:0,42*text.length+36);
   if(y+h+(reserve||0)>1650)page();
   ctx.fillStyle=big?'#ffeff1':'#f3f6fc';ctx.beginPath();ctx.roundRect(55,y,1130,h,18);ctx.fill();
   if(img)ctx.drawImage(img,70,y+10,155,155);
   ctx.fillStyle=big?'#ad1d3a':'#16254a';ctx.font=font;text.forEach((l,i)=>ctx.fillText(l,img?245:83,y+28+(h-42*text.length)/2+42*i));y+=h+15
  }
 }
 return pages
}
function download(blob,ext){
 window.dmSiteAnalytics?.download?.();
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='DijiMedu-'+location.pathname.split('/').slice(-3,-1).join('-')+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function main(){
 const {book,units,type}=$('sheet').dataset;
 const res=await fetch('/assets/sheets-'+book+'.json');if(!res.ok)throw Error();
 const ds=await res.json(),check=(n,v,t,on)=>'<label><input type="checkbox" name="'+n+'" value="'+v+'" '+(on?'checked':'')+'>'+esc(t)+'</label>';
 $('options').innerHTML='<h3>Konular</h3>'+ds.map(d=>check('unit',d.unit,d.unit+'. '+d.title,units.split(',').includes(String(d.unit)))).join('')+'<h3>Soru türleri</h3>'+Object.entries(kinds).map(([id,[t]])=>check('kind',id,t,id==='mixed')).join('')+'<p><label>Soru sayısı <input type="number" id="count" min="1" max="60" value="50"></label><button id="make">Ön izlemeyi yenile</button></p>';
 const values=n=>Array.from(document.querySelectorAll('input[name='+n+']:checked'),i=>i.value);
 let run=0,resources;
 async function loadMixed(){
  async function asset(path,json=false){
   const response=await fetch('/assets/'+path);
   if(!response.ok)throw Error(path);
   return json?response.json():response.text();
  }
  const [m,a,b,base]=await Promise.all([import('./sheet-mixed.mjs?v=20261230-3'),asset('sheet-stories.txt'),asset('sheet-scenes.txt'),book==='6c'?asset('sheets-6.json',true):null]);
  return {m,stories:m.parse(a),scenes:m.parse(b),base};
 }
 function clear(){run++;$('doc').disabled=$('pdf').disabled=true;$('proof').replaceChildren();$('state').textContent='Seçimlerin için ön izlemeyi yenile.'}
 $('options').oninput=ev=>{
  clear();
  const el=ev.target;
  if(el.name!=='kind'||!el.checked)return;
  const mixed=el.value==='mixed';
  if(mixed)$('count').value=50;
  else if(values('kind').includes('mixed')&&$('count').value==='50')$('count').value=10;
  document.querySelectorAll('input[name=kind]').forEach(i=>{
   if(i!==el&&(mixed||i.value==='mixed'))i.checked=false;
  });
 };
 async function build(){
  clear();const current=run,selected=ds.filter(d=>values('unit').includes(String(d.unit))),types=values('kind'),count=Number($('count').value),state=$('state');
  if(!selected.length||!types.length||!Number.isInteger(count)||count<1||count>60){state.textContent='Konu, soru türü ve 1–60 arasında bir soru sayısı seç.';return}
  state.textContent='Sayfalar hazırlanıyor…';
  if(types.includes('mixed')&&count===50){
   try{
    const {m,stories,scenes,base}=await(resources??=loadMixed());
    if(current!==run)return;
    const {canvases,data,papi}=await m.renderMixed(m.make(selected,stories,scenes,base));
    if(current!==run)return;
    $('proof').replaceChildren(...canvases);
    state.textContent='50 soru · 12 etkinlik · 5 öğrenci sayfası + ayrı cevap anahtarı. Sayfaları yana kaydır.';
    $('pdf').onclick=()=>download(pdf(canvases),'pdf');
    $('doc').onclick=()=>download(mixedWord(data,papi),'docx');
    $('doc').disabled=$('pdf').disabled=false;
   }catch(err){
    resources=null;console.error(err);
    if(current===run)state.textContent='50 soruluk çalışma yüklenemedi. Ön izlemeyi yenile.';
   }
   return;
  }
  const p=pool(selected),qs=choose(p,selected,count,types);
  if(qs.length&&qs.some(q=>!q.choices.includes(q.answer)))throw Error('Cevap eksik');
  if(!qs.length||selected.some(d=>!qs.some(q=>q.unit===d.unit))||!types.includes('mixed')&&types.some(t=>!qs.some(q=>q.type===t))){state.textContent='Bu seçimle tüm konular ve soru türleri temsil edilemiyor. Soru sayısını artır veya türü değiştir.';return}
  const title=selected[0].grade+'. Sınıf '+(book.endsWith('c')?'ÇYD ':'')+'İngilizce · '+types.map(t=>kinds[t][0]).join(' + ');
  const rows=[{s:title,big:true},{s:selected.map(d=>d.unit+'. '+d.title).join(' • ')},{s:'Ad Soyad: _____________________    Tarih: __________'}],key=[{s:'Cevap anahtarı · '+title,big:true}];
  try{
   const pictures=await Promise.all(qs.map(q=>q.src?image(q.src):null));
   if(current!==run)return;
   const first=selected.flatMap(d=>d.words).find(w=>w[2]&&!/[.!?]$/.test(w[0])&&!qs.some(q=>q.en===w[0]));
   if(!pictures.some(Boolean)){
    const icon=first?await image(first[2]).catch(()=>null):null;
    rows.push({s:icon?'Isınma   •   '+first[0]+'  →  '+first[1]:'Papi ile tekrar   •   '+selected[0].title,img:icon||await image('/papi-head.png')})
   }
   if(current!==run)return;
   qs.forEach((q,i)=>{
    const match=q.type==='matchText'||q.type==='matchImage';
    const opts=q.choices.map((v,j)=>'ABCD'[j]+') '+v).join('     ');
    if(match&&q.choices!==qs[i-1]?.choices)rows.push({s:'Eşleştir   •   '+opts,big:true,reserve:q.choices.length*195});
    rows.push({s:(i+1)+'. '+(match?(q.src?'Görsel':q.en)+'    (     )':lines(q)+'     '+opts),img:pictures[i]});
    key.push({s:(i+1)+'.   '+'ABCD'[q.choices.indexOf(q.answer)]+'  •  '+q.answer})
   });
   const groups=[rows,key],pages=render(groups);$('proof').replaceChildren(...pages);
   state.textContent=qs.length+' soru · '+pages.length+' sayfa · Son bölüm cevap anahtarı. Sayfaları yana kaydır.'+(qs.length<count?' Bu seçimde '+qs.length+' farklı soru bulunuyor.':'');
   $('doc').disabled=$('pdf').disabled=false;$('doc').onclick=()=>download(word(groups),'docx');$('pdf').onclick=()=>download(pdf(pages),'pdf')
  }catch(err){if(current===run)state.textContent='Görseller yüklenemedi. Bağlantını kontrol edip ön izlemeyi yenile.'}
 }
 $('make').onclick=build;await build()
}
main().catch(()=>{$('state').textContent='Çalışma yüklenemedi. Sayfayı yenile.'});

/* Shared public-page analytics loader (consent is managed by site-analytics.js). */
(()=>{if(window.dmSiteAnalytics||document.querySelector('script[data-dm-site-analytics]'))return;const s=document.createElement('script');s.dataset.dmSiteAnalytics='1';s.src='/assets/site-analytics.js?v=1';document.head.append(s);})();

