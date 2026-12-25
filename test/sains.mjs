// Checks the random picks of sains.js: tools, mixtures, layers, thermometers, temperatures and results.   node test/sains.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../sains.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.sains,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\n};',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\((g|o)\\)\\{`),`model ${nama}.${id}`);};
obj('AL',D.ALAT);obj('BD',[...D.LARUT,...D.TIDAK]);obj('CP',D.CEPAT);obj('PS',Object.values(D.PISAH));obj('CM',Object.keys(D.PISAH));obj('LK',D.LANGKAH);
for(const [o,n] of [['NA',D.ALAT],['QA',D.ALAT],['NB',[...D.LARUT,...D.TIDAK]],['QC',D.CEPAT],['NP',Object.values(D.PISAH)],['QP',Object.keys(D.PISAH)],['NL',D.LANGKAH]]){const a=src.indexOf(`const ${o}={`),b=src.indexOf('};',a);for(const id of n)assert.match(src.slice(a,b),new RegExp(`\\b${id}:`),`${o}.${id}`);}
for(let i=0;i<N;i++){
  const a=D.alat();uniq(a.map(q=>q.id),4,'tools');for(const q of a){uniq(q.ids,3,'tool');assert.equal(q.ids[0],q.id);}
  const l=D.larut();uniq(l,6,'things');assert.equal(l.filter(x=>D.LARUT.includes(x)).length,3);uniq(D.cepat(),4,'faster');
  const p=D.pisah();uniq(p.map(q=>q.j),5,'mixtures');for(const q of p){uniq(q.ids,3,'ways');assert.equal(q.ids[0],D.PISAH[q.j]);assert.ok(!q.ids.some(x=>D.BISA[q.j].includes(x)),'no second way');}
  const c=D.lapis();assert.equal(c.length,4);for(const q of c){uniq(q.opsi,3,'layers');const g=q.isi.map(x=>x.g).sort((x,y)=>y-x);assert.ok(g[0]-g[1]>=6&&g[1]-g[2]>=6&&g[2]>=80&&g[0]<=142);assert.equal(q.isi.find(x=>x.id===q.opsi[0]).g,g[{bawah:0,tengah:1,atas:2}[q.t]]);assert.deepEqual(q.urut.map(id=>q.isi.find(x=>x.id===id).g),g);}
  const b=D.baca();assert.equal(b.length,4);for(const q of b){uniq(q.opsi,3,'thermometer '+JSON.stringify(q));assert.equal(q.opsi[0],q.t);assert.equal(q.t%q.s,0);assert.ok(q.t%10!==0&&q.t>q.bawah&&q.t<q.bawah+30&&q.bawah>=0&&q.bawah<=70);for(const x of q.opsi)assert.ok(x>0&&x<100);}
  const s=D.suhu();assert.equal(s.length,4);for(const q of s){uniq(q.opsi,3,'temperature');const z=q.a+(q.j==='turun'?-1:1)*q.d*q.w/q.k;assert.equal(z,q.z);assert.equal(q.opsi[0],q.j==='capai'?q.w:z);for(const x of q.opsi)assert.ok(x>0&&x<110);}
  const h=D.hasil();assert.ok(h.v[0]>h.v[1]&&h.v[1]>h.v[2]&&h.v[0]<=120,'wool is the best');uniq(h.list.map(q=>q.j),4,'results');for(const q of h.list)uniq(q.opsi,3,'result');
}
bintang(src,['sai1','sai2','sai3']);console.log(`OK: ${N} putaran soal Laboratorium Sains`);
