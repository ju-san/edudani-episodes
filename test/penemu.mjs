// Checks the random picks of penemu.js: years in order, one right answer, plane totals.   node test/penemu.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../penemu.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.penemu,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\n};',a);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('PN',[...Object.keys(D.TAHUN),...D.DULU.map(x=>x[1])]);obj('DL',D.DULU.map(x=>x[0]));obj('AL',D.ALAM.map(x=>x[0]));obj('KR',Object.values(D.KARYA));obj('TK',D.TOKOH);obj('SK',D.SIKAP);obj('BH',[...Object.values(D.ALAT).flat(),...D.BUKAN]);obj('JD',Object.keys(D.ALAT));obj('LK',D.LANGKAH);
uniq(Object.values(D.TAHUN),8,'years');uniq(Object.values(D.KARYA),8,'works');
for(let i=0;i<N;i++){
  for(const g of D.garis()){uniq(g,4,'line');for(let j=1;j<4;j++)assert.ok(D.TAHUN[g[j-1]]<D.TAHUN[g[j]]);}
  const d=D.dulu();uniq(d.map(x=>x.d),4,'then');for(const q of d){uniq(q.ids,3,'now');assert.ok(D.DULU.some(([a,b])=>a===q.d&&b===q.ids[0]));}
  for(const q of D.alam()){uniq(q.opsi,3,'nature');assert.ok(D.ALAM.some(([a,b])=>a===q.id&&b===q.opsi[0]));}
  const k=D.karya();uniq(k.map(x=>x.id),5,'people');for(const q of k){uniq(q.ids,4,'works');assert.equal(D.KARYA[q.id],q.ids[0]);}
  for(const q of D.tokoh()){uniq(q.opsi,3,'who');assert.equal(q.opsi[0],q.id);}uniq(D.sikap(),3,'attitude');
  const b=D.bahan();uniq(b.map(x=>x.id),3,'tools');for(const q of b){uniq(q.ada,6,'parts');assert.equal(q.ada.filter(x=>q.perlu.includes(x)).length,3);}
  for(const q of D.terbang()){uniq(q.t.filter(x=>x===Math.max(...q.t)),1,'one winner');q.d.forEach((a,j)=>assert.equal(a.reduce((x,y)=>x+y),q.t[j]));assert.equal(q.t[q.i],Math.max(...q.t));assert.ok(Math.max(...q.d[q.i])<Math.max(...q.d.flat()),'not the longest single throw');}
}
bintang(src,['pnm1','pnm2','pnm3']);console.log(`OK: ${N} putaran soal Penemu & Penemuan`);
