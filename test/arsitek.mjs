// Checks the random picks of arsitek.js: mirrored floors, plans, views, walls, trusses and trucks.   node test/arsitek.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../arsitek.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.arsitek,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\n};',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('KU',D.KUAT);obj('LK',D.LANGKAH);obj('JB',D.JENIS);
for(const [o,n] of [['QA',D.KUAT],['NL',D.LANGKAH],['NJ',D.JENIS],['QJ',D.JENIS]]){const a=src.indexOf(`const ${o}={`),b=src.indexOf('};',a);for(const id of n)assert.match(src.slice(a,b),new RegExp(`\\b${id}:`),`${o}.${id}`);}
assert.deepEqual([D.cermin('tegak',0),D.cermin('tegak',8),D.cermin('datar',1),D.cermin('datar',11)],[5,9,21,15]);assert.deepEqual([D.batang('segitiga',3),D.batang('kotak',3)],[7,10]);
for(let i=0;i<N;i++){
  const l=D.lantai();assert.deepEqual(l.map(q=>q.isi.length),[4,5,5]);for(const q of l){uniq(q.isi,q.isi.length,'tiles');uniq(q.tuju,q.isi.length,'mirror');assert.ok(q.isi.every(c=>c>=0&&(q.s==='tegak'?c%6<3:c<12))&&q.tuju.every(c=>c<24&&(q.s==='tegak'?c%6>2:c>11)));}
  const s=D.skala();uniq(s.map(q=>q.j),4,'plan');for(const q of s){uniq(q.opsi,3,'plan '+q.j);assert.ok(q.p>q.l&&q.p<=8);assert.equal(q.opsi[0],{panjang:q.p*q.n,denah:q.p,luas:q.p*q.l*q.n*q.n,keliling:2*(q.p+q.l)*q.n}[q.j]);}
  for(const q of D.tampak()){uniq(q.opsi,3,'views');for(const [b,f] of q.g)assert.ok(b>=f||(f===1&&b===0),'nothing hidden');assert.ok(q.g.every(([b,f])=>b<4&&f<3));assert.equal(q.opsi[0],q.j==='depan'?q.g.map(x=>Math.max(...x)).join(''):[0,1].map(k=>q.g.map(x=>x[k]?1:0).join('')).join(''));}
  uniq(D.kuat(),5,'strong');for(const q of D.dinding()){uniq(q.opsi,3,'wall '+q.j);assert.equal(q.n,q.r*q.c-q.a*q.b);if(q.j==='karung'){assert.ok(q.opsi[0]*q.k>=q.n&&(q.opsi[0]-1)*q.k<q.n);}else assert.equal(q.opsi[0],q.n);for(const x of q.opsi)assert.ok(x>0);}
  const j=D.jenis();uniq(j.map(q=>q.id),4,'bridges');for(const q of j){uniq(q.ids,3,'bridge');assert.equal(q.ids[0],q.id);}
  for(const q of D.rangka()){uniq(q.opsi,3,'sticks');assert.equal(q.s,q.j==='kotak'?3*q.n+1:2*q.n+1);assert.equal(q.opsi[0],q.j==='balik'?q.n:q.j==='dua'?2*q.s:q.s);}
  for(const q of D.truk()){assert.equal(q.list.length,3);const x=q.list.map(t=>t.s+t.m);uniq(x,3,'trucks');uniq(q.list.map(t=>t.s+'+'+t.m),3,'labels');const ok=x.filter(v=>v<=q.b);assert.equal(ok.length,q.j==='boleh'?1:2);assert.equal(x[0],Math.max(...ok));}
}
bintang(src,['ars1','ars2','ars3']);console.log(`OK: ${N} putaran soal Arsitek & Jembatan`);
