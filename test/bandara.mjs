// Checks the random picks of bandara.js: tickets, seats, bags, arrival times, parts and forces.   node test/bandara.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../bandara.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.terbang,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\n};',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('LK',D.LANGKAH);obj('IS',D.ISI);obj('AM',D.AMAN);for(const b of D.BAGIAN)assert.match(src,new RegExp(`const POS=\\{.*\\b${b}:\\[`));for(const b of D.GAYA)assert.match(src,new RegExp(`const ARAH=\\{.*\\b${b}:\\[`));
for(const [o,n] of [['QA',D.AMAN],['QP',D.PILOT],['QT',D.TANYA],['QB',D.BAGIAN],['QG',D.GAYA]]){const a=src.indexOf(`const ${o}={`),b=src.indexOf('};',a);for(const id of n)assert.match(src.slice(a,b),new RegExp(`\\b${id}:`),`${o}.${id}`);}
const mnt=s=>{const [a,b]=s.split(':').map(Number);assert.ok(a>=0&&a<24&&b>=0&&b<60,s);return a*60+b;};
assert.deepEqual([14,15,1,3,16].map(D.kg),['7','7½','½','1½','8']);
for(let i=0;i<N;i++){
  const t=D.tiket();uniq(t.map(q=>q.j),5,'questions');for(const q of t){uniq(q.opsi,3,'ticket '+q.j);assert.equal(mnt(q.t.berangkat)-mnt(q.t.naik),q.lama);assert.equal(String(q.opsi[0]),String(q.j==='menit'?q.lama:q.t[q.j]));assert.match(q.t.kursi,/^\d+[ABCD]$/);if(q.j==='naik')q.opsi.forEach(mnt);}
  const k=D.kursi();uniq(k.list,4,'seats');for(const x of k.list)assert.match(D.nama(k.b0,x),/^\d+[ABCD]$/);
  const p=D.koper();assert.equal(p.length,4);p.forEach((q,n)=>{uniq(q.list.map(x=>x.id),4,'things');const s=q.list.reduce((a,b)=>a+b.w,0);assert.equal(s,q.tot);assert.equal(q.list.filter(x=>s-x.w===D.BATAS).length,1,'one answer');assert.equal(s-q.list[0].w,14);const h=[...q.list].sort((x,y)=>y.w-x.w).map(x=>D.ISI.indexOf(x.id));assert.deepEqual(h,[...h].sort((x,y)=>x-y),'heavy things are heavier');for(const x of q.list){assert.ok(x.w>=1);if(n<2)assert.equal(x.w%2,0);}});
  const w=D.tiba();assert.equal(w.length,4);w.forEach((q,n)=>{uniq(q.opsi,3,'arrival');assert.equal(q.opsi[0],q.b+q.lama+q.beda*60);assert.equal(!!q.beda,n>1);for(const x of q.opsi)mnt(D.jam(x));});
  uniq(D.aman(),4,'safe');uniq(D.pilot(),4,'pilot');for(const [l,n] of [[D.bagian(),5],[D.gaya(),4]]){uniq(l.map(q=>q.id),n,'names');for(const q of l){uniq(q.opsi,3,'names');assert.equal(q.opsi[0],q.id);}}
}
bintang(src,['ban1','ban2','ban3']);console.log(`OK: ${N} putaran soal Bandara & Penerbangan`);
