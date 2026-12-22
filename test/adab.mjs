// Checks the random picks of adab.js: clues that fit exactly one lost thing, messages, right answers first.   node test/adab.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../adab.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const A=K.adab,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
for(const id of [...Object.values(A.URUT).flat(),...Object.keys(A.UCAP),...A.TUA,...A.JENIS,...A.TITIP,...A.AMANAH,...A.BANTU,...A.TEMAN])assert.match(src,new RegExp(`\\b${id}\\(g(,c,b)?\\)\\{`),'model '+id);
for(const [k,o] of Object.entries(A.UCAP)){uniq(o,3,k);for(const x of o)assert.ok(A.ARAB[x],x);}
assert.ok(!/ulang tahun|birthday/i.test(src));
let satu=0,soal=0;
for(let i=0;i<N;i++){
  const u=A.ucap();uniq(u.map(q=>q.id),5,'words');for(const q of u)assert.deepEqual(q.opsi,A.UCAP[q.id]);
  uniq(A.tua(),3,'parents');uniq(A.amanah(),4,'honest');uniq(A.teman(),4,'friends');uniq(A.bantu(),5,'help');
  let s=A.barang();uniq(s.map(b=>b.j+b.w),8,'things');
  for(let n=0;n<4;n++){const {x,c}=A.petunjuk(s);assert.ok(c.length<=3);soal++;if(c.length===1)satu++;assert.deepEqual(s.filter(y=>c.every(k=>A.cocok(y,k))),[x]);s=s.filter(y=>y!==x);}
  A.titip().forEach((t,n)=>{uniq(t.ada,8,'shelf');uniq(t.minta,n+3,'message');});
  const k=A.kata();uniq(k,8,'kind words');assert.equal(k.filter(x=>A.BAIK.includes(x)).length,5);
}
assert.ok(satu/soal<0.01,'almost never a single clue: '+satu/soal);
bintang(src,['adb1','adb2','adb3']);console.log(`OK: ${N} putaran soal Adab & Akhlak`);
