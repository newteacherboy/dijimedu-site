import {speakingScene} from './exam-art.mjs';
const $=id=>document.getElementById(id);
for(const c of document.querySelectorAll('canvas'))speakingScene(c.getContext('2d'),c.dataset.scene,0,0,c.width,c.height,Number(document.body.dataset.grade));
if($('listen'))$('listen').onclick=()=>{
 if(!window.speechSynthesis){$('script').open=true;return}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance($('audio').textContent);u.lang='en-GB';u.rate=.85;u.onerror=()=>{$('script').open=true};speechSynthesis.speak(u)
};
if($('scope'))$('scope').onchange=()=>{for(const x of document.querySelectorAll('[data-set]'))x.hidden=x.dataset.set!==$('scope').value};
if($('build'))$('build').onclick=()=>{
 const paper=$('paper'),rows=[...paper.querySelectorAll('article')];
 const copy=$('copy');copy.innerHTML=$('material').innerHTML;copy.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));copy.querySelectorAll('canvas').forEach((c,i)=>c.getContext('2d').drawImage($('material').querySelectorAll('canvas')[i],0,0));if(copy.querySelector('button'))copy.querySelector('button').onclick=()=>$('listen').click();
 if($('variant').value==='B')rows.reverse();
 $('result').replaceChildren(...rows.slice(0,Number($('count').value)).map((x,i)=>{const a=x.cloneNode(true);a.querySelector('b').textContent=i+1;a.querySelector('details')?.remove();a.querySelector('input')?.remove();return a}));
 $('form').textContent='Kitapçık '+$('variant').value+' · '+$('count').value+' soru';
 $('output').hidden=false;$('output').focus();$('output').scrollIntoView({block:'start'})
};
if($('download'))$('download').onclick=()=>{$('offer').hidden=false;$('offer').focus();$('offer').scrollIntoView({block:'center'})};
