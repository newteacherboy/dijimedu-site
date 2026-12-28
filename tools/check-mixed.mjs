import {readFileSync} from 'node:fs';
import {make,parse} from '../assets/sheet-mixed.mjs';
import assert from 'node:assert/strict';
const read=name=>readFileSync('assets/sheet'+name,'utf8');
const stories=parse(read('-stories.txt')),scenes=parse(read('-scenes.txt'));
let count=0;
for(const book in stories){
 const ds=JSON.parse(read('s-'+book+'.json')),h=ds.length/2;
 const base=book==='6c'?JSON.parse(read('s-6.json')):null;
 assert.equal(ds.length,stories[book].length);
 for(const group of [...ds.map(d=>[d]),...ds.slice(1).map((_,i)=>ds.slice(i,i+2)),ds.slice(0,h),ds.slice(h),ds]){
  try{
   const {pages,key}=make(group,stories,scenes,base);
   assert.equal(key.length,50);
   assert.equal(pages[0].find(r=>r.icons).icons.length,5);
   assert.ok(!JSON.stringify(pages).includes('undefined'));
   for(const [start,len] of [[0,5],[5,5],[18,5],[32,4]])assert.equal(new Set(key.slice(start,start+len).map(k=>k.a[0])).size,len);
   count++;
  }catch(e){console.error(book,group.map(d=>d.unit).join(),e.message,e.stack.split('\n')[1]);process.exitCode=1}
 }
}
console.log(count,'mixed worksheets checked');
assert.equal(count,264);
