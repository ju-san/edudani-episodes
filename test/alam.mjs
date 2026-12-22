// Checks the random picks of alam.js: one way to plant every forest, a safe way to every meeting point.   node test/alam.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../alam.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const A=K.alam,N=1500,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
for(const id of [...Object.keys(A.SAMPAH),...A.URAI,...Object.keys(A.R3),...A.SARING,...A.SEBAB,...A.PERLU,...A.TIDAK,...A.ANC,...A.SIAGA])assert.match(src,new RegExp(`\\b${id}\\(g(,s=1)?\\)\\{`),'model '+id);
assert.equal(A.tata(4).length,2);assert.equal(A.tata(5).length,14);
for(let i=0;i<N;i++){
  const s=A.sampah();uniq(s,8,'rubbish');assert.equal(new Set(s.map(x=>A.SAMPAH[x])).size,3);
  const r=A.r3();uniq(r.map(q=>q.id),4,'3R');for(const q of r){uniq(q.opsi,3,'ways');assert.equal(q.opsi[0],A.R3[q.id]);}
  for(const h of A.hutan()){const cocok=A.tata(h.n).filter(p=>h.beri.every(b=>p[b]===h.p[b]));assert.deepEqual(cocok,[h.p],'one way');
    for(let a=0;a<h.n;a++)for(let b=a+1;b<h.n;b++){assert.notEqual(h.p[a],h.p[b]);assert.ok(b-a>1||Math.abs(h.p[a]-h.p[b])>1,'touching');}}
  uniq(A.sebab(),4,'causes');uniq(A.siaga(),4,'safety');
  const t=A.tas();uniq(t,8,'bag');assert.equal(t.filter(x=>A.PERLU.includes(x)).length,5);
  A.jalur().forEach((p,n)=>{assert.ok(!p.bahaya[p.dari]&&!p.bahaya[p.ke]&&p.dari!==p.ke);const d=A.jauh(p);assert.equal(d[p.dari],p.batas);assert.ok(p.batas>=4&&p.batas<=9);
    let at=p.dari,k=0;while(at!==p.ke){at=A.tetangga(at).find(j=>d[j]===d[at]-1);assert.ok(at!==undefined&&!p.bahaya[at]);k++;}assert.equal(k,p.batas);});
}
bintang(src,['alm1','alm2','alm3']);console.log(`OK: ${N} putaran soal Lingkungan & Alam`);
