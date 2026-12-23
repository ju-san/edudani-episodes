// Checks the random picks of detektif.js: every riddle has exactly one answer.   node test/detektif.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../detektif.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.detektif,N=1500,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\n};',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('SY',D.SIMBOL);obj('BK',D.BUKTI);obj('IS',D.ISI);obj('KJ',D.KEJADIAN);
for(const [o,n] of [['QB',D.BUKTI],['QK',Object.keys(D.KASUS)],['NK',D.KEJADIAN],['NI',D.ISI],['NW',D.WARNA],['TS',D.SIMBOL]]){const a=src.indexOf(`const ${o}={`),b=src.indexOf('};',a);assert.ok(a>0,o);for(const id of n)assert.match(src.slice(a,b),new RegExp(`\\b${id}:`),`${o}.${id}`);}
const kinds=new Set(),dekat=new Set();
for(let i=0;i<N;i++){
  for(const q of D.simbol()){uniq(q.kunci.map(x=>x[0]),6,'symbols');uniq(q.kunci.map(x=>x[1]),6,'digits');for(const d of q.n)assert.ok(q.kunci.some(x=>x[1]===d),'every digit has a symbol');if(q.j==='kali')assert.equal(q.a*q.b,+q.n);if(q.j==='tambah')assert.equal(q.a+q.b,+q.n);assert.ok(q.n.length>=3&&q.n.length<=4);}
  for(const q of D.cakram()){uniq(q.opsi,3,'wheel');assert.equal(D.geser(q.opsi[0],q.k),q.kode);for(const x of q.opsi)assert.equal(x.length,q.kode.length);}
  const b=D.brankas();assert.equal(b.length,3);for(const q of b){uniq(q.opsi,4,'codes');uniq(q.petunjuk,3,'clues');q.opsi.forEach((c,n)=>assert.equal(q.petunjuk.every(k=>D.cocok(k,c)),n===0,'one code fits'));for(const k of q.petunjuk){kinds.add(k[0]);assert.ok(q.opsi.some(c=>!D.cocok(k,c)),'every clue is needed');}}
  const s=D.sidik();assert.deepEqual(s.map(q=>q.length),[3,3,3,4]);for(const q of s)uniq(q,q.length,'prints');
  const j=D.jejak();assert.deepEqual(j.map(q=>q.length),[3,3,4,4]);for(const q of j)uniq(q,q.length,'soles');uniq(D.bukti(),5,'evidence');
  D.loker().forEach((q,n)=>{assert.equal(q.warna.length,[3,4,4][n]);uniq(q.isi,q.isi.length,'things');const t=new Set(perms(q.isi).filter(p=>q.petunjuk.every(k=>D.benar(k,p,q.warna))).map(p=>p.indexOf(q.cari)));assert.deepEqual([...t],[q.isi.indexOf(q.cari)],'one locker');for(const k of q.petunjuk){dekat.add(k[0]);assert.ok(new Set(perms(q.isi).filter(p=>q.petunjuk.filter(x=>x!==k).every(x=>D.benar(x,p,q.warna))).map(p=>p.indexOf(q.cari))).size>1,'every clue is needed');}});
  for(const q of D.waktu()){assert.deepEqual(perms(q.urut).filter(p=>q.petunjuk.every(k=>D.cocokWaktu(k,p))),[q.urut],'one order');assert.equal(q.petunjuk.length,3);}
  const k=D.kasus();uniq(k.map(q=>q.id),4,'cases');for(const q of k){uniq(q.opsi,3,'verdicts');assert.equal(q.opsi[0],D.KASUS[q.id]);}
}
assert.equal(kinds.size,7,[...kinds].join());assert.equal(dekat.size,4,[...dekat].join());
bintang(src,['det1','det2','det3']);console.log(`OK: ${N} putaran soal Kantor Detektif`);
