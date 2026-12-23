// Checks the random picks of ibadah.js: 17 rakaat a day, length of the fast, one right answer.   node test/ibadah.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../ibadah.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.ibadah,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\nconst ',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('WD',D.WUDU);obj('BT',[...D.BATAL,...D.TIDAK]);obj('SW',D.SIAP);obj('GS',D.GERAK);obj('HR',D.HARI);obj('SD',[...D.SEDEKAH,...D.BUKAN]);
assert.deepEqual(D.SALAT,{subuh:2,zuhur:4,asar:4,magrib:3,isya:4});assert.deepEqual(D.WUDU,['telapak','kumur','hidung','wajah','lengan','kepala','kaki']);assert.deepEqual(D.GERAK,['takbir','berdiri','rukuk','iktidal','sujud','duduk','salam']);
const sudut=['subuh','zuhur','asar','magrib','isya'].map(x=>D.MATAHARI[x]);assert.deepEqual(sudut,sudut.slice().sort((a,b)=>a-b));
for(let i=0;i<N;i++){
  uniq(D.batal(),7,'breaks');uniq(D.siap(),4,'ready');const w=D.waktu();uniq(w.map(x=>x.id),5,'prayers');for(const q of w){uniq(q.opsi,3,'time');assert.equal(q.opsi[0],q.id);}
  const r=D.rakaat();assert.deepEqual(r.map(x=>x.p.length),[1,2,3,5]);assert.equal(r[3].n,17);for(const q of r){uniq(q.p,q.p.length,'sum');assert.equal(q.p.reduce((t,x)=>t+D.SALAT[x],0),q.n);uniq(q.opsi,3,'rakaat');}
  D.puasa().forEach((q,j)=>{assert.equal(q.b-q.a,q.n);assert.ok(q.a>=240&&q.a<=330&&q.b>=1050&&q.b<=1140,`${q.a} ${q.b}`);assert.ok(q.n>=720&&q.n<=900);uniq(q.opsi,3,'fast');assert.equal(q.n%60===0,j===0);});
  const s=D.sedekah();uniq(s,8,'charity');assert.equal(s.filter(x=>D.SEDEKAH.includes(x)).length,5);
}
bintang(src,['ibd1','ibd2','ibd3']);console.log(`OK: ${N} putaran soal Ibadah Harian`);
