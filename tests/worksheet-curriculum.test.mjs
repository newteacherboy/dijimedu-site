import fs from 'node:fs';import assert from 'node:assert/strict';
import {make,parse} from '../assets/sheet-mixed.mjs';
const read=f=>fs.readFileSync(new URL('../assets/'+f,import.meta.url),'utf8');
const stories=parse(read('sheet-stories.txt')),scenes=parse(read('sheet-scenes.txt'));
let n=0,errors=[];
for(let g=2;g<=12;g++){
 const ds=JSON.parse(read('sheets-'+g+'.json'));
 for(let len=1;len<=ds.length;len++)for(let start=0;start+len<=ds.length;start++){
  const selected=ds.slice(start,start+len);try{
   const data=make(selected,stories,scenes);
   assert.equal(data.pages.length,5);assert.equal(data.key.length,50);
   for(const entry of data.key){if(entry.options){assert.equal(new Set(entry.options).size,entry.options.length);assert(entry.options.includes(entry.answer))}}
   const s=JSON.stringify(data);
   assert(!/Who leads the song|What comes last|undefined/.test(s));
   if(g===2&&selected.every(d=>d.unit<=3))assert(!/whose|o'clock|What time|timetable|lesson|Maths|Science|subject/i.test(s));
   if(g===3&&selected.every(d=>d.unit<=2))assert(!/whose/i.test(s));
   n++;
  }catch(e){errors.push([g,start+1,len,e.message])}
 }
}
console.log('Successful:',n,'Errors:',errors.length);console.log(errors.slice(0,50));if(errors.length)process.exit(1);
