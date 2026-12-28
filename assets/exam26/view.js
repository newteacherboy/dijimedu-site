(()=>{
const $=id=>document.getElementById(id),value=n=>document.querySelector('input[name="'+n+'"]:checked').value;
let page=0,link='',data,native=false,svgLink='';
const bytes=str=>Uint8Array.from(atob(str),c=>c.charCodeAt(0));
function toggleReader(){
 $('native').hidden=!native;document.querySelector('.paper').hidden=native;
 for(const id of ['prev','next','zoom','counter'])$(id).hidden=native;
 $('reader').textContent=native?'Sayfa görünümü':'PDF görünümü';
 if(native)$('native').data=link+'#page='+(page+1)+'&view=FitH';
}
function show(){
 const v=value('v'),kind=value('doc'),record=data[v+kind],total=record.pages.length;
 $('filename').textContent=v+' · '+(kind==='key'?document.body.dataset.key:document.body.dataset.student);
 $('info').textContent='A4  •  '+total+' sayfa  •  100 puan';
 $('counter').textContent=(page+1)+' / '+total;
 if(svgLink)URL.revokeObjectURL(svgLink);
 svgLink=URL.createObjectURL(new Blob([record.pages[page]],{type:'image/svg+xml'}));
 $('sheet').src=svgLink;$('sheet').alt=$('filename').textContent+' sayfa '+(page+1);
 $('prev').disabled=page===0;$('next').disabled=page===total-1;
 const pane=document.querySelector('.paper');pane.scrollTop=pane.scrollLeft=0;
}
function refresh(){
 page=0;show();const doc=data[value('v')+value('doc')];
 if(link)URL.revokeObjectURL(link);
 link=URL.createObjectURL(new Blob(doc.pdf.map(p=>bytes(typeof p==='number'?window.examParts[p]:p)),{type:'application/pdf'}));
 $('pdf').href=link;toggleReader();
}
async function start(){
 const stream=new Blob([bytes(window.examData)]).stream().pipeThrough(new DecompressionStream('deflate'));
 data=await new Response(stream).json();
 document.querySelectorAll('#studio input').forEach(r=>r.onchange=refresh);
 $('reader').onclick=()=>{native=!native;toggleReader()};
 $('prev').onclick=()=>{if(page>0){page--;show()}};
 $('next').onclick=()=>{if(page+1<data[value('v')+value('doc')].pages.length){page++;show()}};
 $('zoom').onclick=()=>{$('zoom').textContent=$('preview').classList.toggle('zoom')?'Küçült':'Büyüt'};
 $('build').onclick=()=>{refresh();$('preview').scrollIntoView({block:'start'})};refresh();$('build').disabled=false;
}
start().catch(()=>{$('info').textContent='PDF açılamadı. Güncel bir tarayıcıda sayfayı yenileyin.';$('preview').hidden=true});
document.querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>{
 const box=$(b.dataset.play);if(!window.speechSynthesis){box.open=true;return}
 window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(box.querySelector('blockquote').textContent);u.lang='en-GB';u.rate=.87;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))box.open=true};speechSynthesis.speak(u);
});
window.addEventListener('pagehide',()=>window.speechSynthesis?.cancel());
})();

(()=>{if(window.dmSiteAnalytics||document.querySelector('script[data-dm-site-analytics]'))return;const s=document.createElement('script');s.dataset.dmSiteAnalytics='1';s.src='/assets/site-analytics.js?v=1';document.head.append(s);})();
