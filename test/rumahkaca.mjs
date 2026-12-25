// Checks the random picks of rumahkaca.js: sensors, plant food, rules, the graph, pump times, fractions and growth.   node test/rumahkaca.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../rumahkaca.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.rumahkaca,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles '+a);};
const isi=(nama,ids,re)=>{const a=src.search(new RegExp(`\\b${nama}=\\{`)),b=src.indexOf('};',a);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}${re}`),nama+' '+id);};
isi('BT',D.BUTUH,'\\(g');isi('SN',D.SENSOR,'\\(g');isi('NS',D.SENSOR,':');isi('QS',D.SENSOR,':');isi('PN',D.PANEN,'\\(g');isi('NL',D.PANEN,':');isi('TN',D.PETAK,':');isi('NP',D.PETAK,':');
const pola=new Set();
for(let i=0;i<N;i++){
  uniq(D.butuh(),4,'plants');for(const q of D.sensor()){uniq(q.ids,3,'sensors');assert.equal(q.ids[0],q.id);}
  for(const q of D.campur()){uniq(q.opsi,3,'mix '+q.j);assert.equal(q.opsi[0],{kali:q.a*q.n,balik:q.n,banding:q.a*q.k,isi:q.a*(q.q-q.s)}[q.j]);assert.ok(q.s<q.q);}
  D.aturan().forEach((q,n)=>{const ok=([s,o,v])=>o==='>'?q.b[s]>v:q.b[s]<v,j=q.r.map(r=>r.h==='atau'?r.k.some(ok):r.k.every(ok));assert.equal(String(j),String(q.jawab));assert.ok(j.includes(true)&&j.includes(false));pola.add(n+String(j));const w=q.r.filter(r=>r.k.length>1);assert.equal(w.length,n>1?1:0);if(w[0]){assert.equal(w[0].h,n===2?'dan':'atau');assert.notEqual(ok(w[0].k[0]),ok(w[0].k[1]));assert.notEqual(String(w[0].k[0]),String(w[0].k[1]));}});
  const g=D.grafik();assert.equal(g.t.length,6);for(const x of g.t)assert.ok(x%2===0&&x>=16&&x<=36);const mx=Math.max(...g.t);assert.equal(g.t.filter(x=>x===mx).length,1);
  for(const q of g.list){uniq(q.opsi,3,'graph '+q.j);assert.equal(q.opsi[0],{baca:g.t[q.i],puncak:g.t.indexOf(mx),naik:g.t[q.i2]-g.t[q.i],atas:g.t.filter(x=>x>q.B).length}[q.j]);if(q.j==='puncak')assert.ok(q.opsi.every(x=>x>=0&&x<6));if(q.j==='atas')assert.ok(q.opsi.every(x=>x<=6));}
  for(const q of D.pompa()){uniq(q.opsi,3,'pump '+q.j);assert.ok(q.a<q.c&&60%q.c===0);let k=0;for(let t=0;t<60;t+=q.c)k++;assert.equal(q.opsi[0],{kali:k,menit:k*q.a,jam:q.m+(q.n-1)*q.c,air:k*q.v}[q.j]);}
  D.lahan().forEach((r,n)=>{let s=12;assert.equal(r.length,n?2:1);uniq(r.map(q=>q.id),r.length,'crops');for(const q of r){assert.equal(q.n,(q.sisa?s:12)*q.a/q.b);assert.ok(Number.isInteger(q.n)&&q.n>0&&q.n<=s,'fits');s-=q.n;}assert.equal(r.some(q=>q.sisa),n===2);});
  const t=D.tumbuh(),d=t.t.slice(1).map((x,k)=>x-t.t[k]);assert.ok(d.every(x=>x>0));for(const q of t.list){uniq(q.opsi,3,'growth '+q.j);assert.equal(q.opsi[0],{tambah:t.t[q.i2]-t.t[q.i],cepat:d.indexOf(Math.max(...d)),duga:q.s+q.e*(q.w-1),rata:q.v&&q.v.reduce((a,b)=>a+b,0)/3}[q.j]);if(q.j==='cepat')assert.ok(q.opsi.every(x=>x>=0&&x<4));}
}
assert.ok(pola.size>12);
bintang(src,['rkc1','rkc2','rkc3']);console.log(`OK: ${N} putaran soal Rumah Kaca Pintar`);
