// Checks the random picks of digital.js: strongest password, exactly three changes in a photo, sums.   node test/digital.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../digital.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.digital,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
for(const id of [...D.RAHASIA,...D.BOLEH,...D.JAGA,...D.BENDA,...D.HOAKS,...D.SERU,...D.LAYAR,...D.BIJAK])assert.match(src,new RegExp(`\\b${id}\\(g(,c)?\\)\\{`),'model '+id);
for(let i=0;i<N;i++){
  const d=D.data();uniq(d,8,'data');assert.equal(d.filter(x=>D.RAHASIA.includes(x)).length,4);
  for(const s of D.sandi()){uniq(s,3,'passwords');assert.equal(D.kuat(s[0]),5,s[0]);for(const x of s.slice(1))assert.ok(D.kuat(x)<=3,x);}
  uniq(D.jaga(),4,'safe');uniq(D.hoaks(),4,'fake');uniq(D.bijak(),5,'habits');
  const f=D.foto();uniq(f.beda,3,'changes');assert.deepEqual([...Array(9).keys()].filter(k=>JSON.stringify(f.asli[k])!==JSON.stringify(f.edit[k])),f.beda.slice().sort());assert.ok(f.beda.every(k=>f.edit[k]));
  for(const q of D.rantai()){assert.equal(q.n,q.k**q.r);uniq(q.opsi,3,'chain '+JSON.stringify(q));assert.ok(q.n<=27);}
  for(const q of D.layar()){const t=q.a.reduce((a,b)=>a+b,0);assert.equal(q.lewat?t-q.batas:q.batas-t,q.n);assert.ok(q.n>0);uniq(q.opsi,3,'minutes');assert.ok(q.opsi.every(x=>x>0));}
  const s=D.seru();uniq(s,8,'fun');assert.equal(s.filter(x=>D.SERU.includes(x)).length,5);
}
bintang(src,['dig1','dig2','dig3']);console.log(`OK: ${N} putaran soal Aman di Dunia Digital`);
