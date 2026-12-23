// Checks the random picks of koki.js: tools, cups, recipes, food, labels, dishes and steps.   node test/koki.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../koki.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.koki,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\n};',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('AL',D.ALAT);obj('GZ',[...new Set(Object.values(D.GIZI).flat())]);obj('AN',D.AMAN);obj('DU',Object.keys(D.ASAL));obj('LK',Object.values(D.LANGKAH).flat());obj('SN',D.SAINS);
for(const [o,n] of [['QA',D.ALAT],['QG',Object.keys(D.GIZI)],['QN',D.AMAN],['QD',Object.keys(D.ASAL)],['QS',D.SAINS]]){const a=src.indexOf(`const ${o}={`),b=src.indexOf('};',a);for(const id of n)assert.match(src.slice(a,b),new RegExp(`\\b${id}:`),`${o}.${id}`);}
assert.deepEqual([1,2,3,4,5,6,11,0].map(D.tulis),['¼','½','¾','1','1¼','1½','2¾','0']);
uniq(Object.values(D.ASAL),8,'one dish for every country');
const jenis=new Set();
for(let i=0;i<N;i++){
  const a=D.alat();uniq(a.map(q=>q.id),4,'tools');for(const q of a){uniq(q.ids,3,'tools');assert.equal(q.ids[0],q.id);}
  const t=D.takar();uniq(t,4,'cups');for(const q of t)assert.ok(q>=3&&q<=11&&q%4);
  const r=D.resep();uniq(r.map(q=>q.bahan),4,'ingredients');for(const q of r){uniq(q.opsi,3,'amounts');assert.equal(q.opsi[0]*q.o,q.b*q.p);assert.ok(Number.isInteger(q.opsi[0])&&q.opsi[0]>0&&q.opsi[0]<=16,'fits on the stage '+q.opsi[0]);assert.notEqual(q.opsi[0],q.b);}
  const g=D.gizi();uniq(g.map(q=>q.id),5,'food');for(const q of g){uniq(q.ids,3,'food');assert.equal(q.ids[0],D.GIZI[q.id][0]);}
  const l=D.label();uniq(l.map(q=>q.j),4,'labels');uniq(l.flatMap(q=>q.ids),12,'packages');for(const q of l){uniq(q.v,3,'numbers');const [x,y,z]=q.v;if(q.j==='serat')assert.ok(x>y&&x>z);else if(q.j!=='tanggal')assert.ok(x<y&&x<z);else{const k=([b,t])=>t*12+b;for(const [b] of q.v)assert.ok(b>=1&&b<=12);assert.ok(k(x)>k(q.h)&&k(y)<k(q.h)&&k(z)<k(q.h));}}
  uniq(D.aman(),4,'safe');uniq(D.sains(),4,'science');const s=D.asal();uniq(s.map(q=>q.id),5,'dishes');for(const q of s){uniq(q.opsi,3,'countries');assert.equal(q.opsi[0],D.ASAL[q.id]);}jenis.add(D.langkah());
}
assert.equal(jenis.size,2);bintang(src,['kok1','kok2','kok3']);console.log(`OK: ${N} putaran soal Koki Cilik`);
