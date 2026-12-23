// Checks the random picks of jalan.js: exactly one vehicle stops in time, timetable answers are right.   node test/jalan.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../jalan.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.jalan,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\n};',a);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\((g|x)(,c=[\\w.]+)?\\)\\{`),`model ${nama}.${id}`);};
obj('KD',[...D.ANGKUT,'mobil','motor','truk']);obj('GR',D.RAMBU);obj('UR',D.URUT);obj('PK',[...D.PAKAI,...D.JANGAN]);obj('AM',D.AMAN);obj('SP',D.SOPAN);
for(let i=0;i<N;i++){
  assert.ok(D.tunggu().every(x=>x>=2000&&x<=5000));const r=D.rambu();uniq(r.map(x=>x.id),5,'signs');for(const q of r){uniq(q.opsi,3,'meaning');assert.equal(q.opsi[0],q.id);}
  const p=D.pakai();uniq(p,8,'gear');assert.equal(p.filter(x=>D.PAKAI.includes(x)).length,5);uniq(D.aman(),5,'safe');uniq(D.sopan(),4,'polite');
  for(const q of D.rem()){uniq(q.k.map(x=>x.id),3,'lanes');const ok=q.k.filter(x=>x.pikir+x.rem<x.jarak);assert.equal(ok.length,1);assert.equal(ok[0],q.k[q.i]);assert.ok(q.k.every(x=>x.pikir+x.rem!==x.jarak));}
  const a=D.angkut();uniq(a.map(x=>x.ids[0]),5,'vehicle');for(const q of a)uniq(q.ids,4,'vehicles');
  for(const q of D.jadwal()){uniq(q.b,4,'times');uniq(q.opsi,3,q.j);assert.equal(q.opsi[0],q.n);assert.ok(q.opsi.every(x=>x>0));assert.ok(q.b.every((x,j)=>!j||x>q.b[j-1]));assert.ok(Math.max(...q.b,...q.opsi)<1440);
    if(q.j==='berikut')assert.equal(q.b.find(x=>x>q.kini),q.n);if(q.j==='tunggu')assert.equal(q.b.find(x=>x>q.kini)-q.kini,q.n);if(q.j==='tiba')assert.equal(q.naik+q.lama,q.n);if(q.j==='paling')assert.equal(q.b.filter(x=>x+q.lama<q.batas).at(-1),q.n);}
}
bintang(src,['jln1','jln2','jln3']);console.log(`OK: ${N} putaran soal Aman di Jalan`);
