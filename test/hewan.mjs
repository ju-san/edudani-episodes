// Checks the random picks of hewan.js: nothing twice, one right answer, a model and a name for every animal.   node test/hewan.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../hewan.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.hewan,N=3000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const semua=new Set([...Object.keys(H.MAKAN),...Object.values(H.RANTAI).flat(),...Object.values(H.TUMBUH).flat(),...Object.keys(H.LAHIR),...Object.keys(H.RUMAH),...H.SEMBUNYI,...H.CIRI]);
for(const id of semua){assert.match(src,new RegExp(`\\n  ${id}\\(g`),'model '+id);assert.match(src,new RegExp(`const N=[\\s\\S]*\\b${id}:L\\(`),'name '+id);}
for(const t of Object.values(H.RUMAH))assert.ok(H.TEMPAT.includes(t));for(const t of H.TEMPAT)assert.equal(Object.values(H.RUMAH).filter(x=>x===t).length,2);
for(let i=0;i<N;i++){
  const m=H.makan();uniq(m.map(q=>q.id),6,'food');for(const q of m){uniq(q.opsi,3,'kinds');assert.equal(q.opsi[0],H.MAKAN[q.id]);}for(const j of H.JENIS)assert.equal(m.filter(q=>q.opsi[0]===j).length,2);
  uniq(H.akibat(),3,'puzzles');for(const r of [...Object.values(H.RANTAI),...Object.values(H.TUMBUH)]){const a=H.acak(r);uniq(a,r.length,'order');assert.notDeepEqual(a,r);}
  const l=H.lahir();uniq(l.map(q=>q.id),6,'birth');for(const q of l){uniq(q.opsi,2,'birth');assert.equal(q.opsi[0],H.LAHIR[q.id]);}
  const h=H.hari(),w={semua:h.telurkupu+h.ulat+h.kepompong,sejakmenetas:h.ulat+h.kepompong,beda:h.ulat-h.kepompong};uniq(h.soal.map(q=>q.id),3,'sums');for(const q of h.soal){uniq(q.opsi,3,'days');assert.equal(q.opsi[0],w[q.id]);assert.ok(q.opsi.every(n=>n>0));}
  uniq(H.rumah(),8,'homes');uniq(H.ciri(),4,'bodies');
}
bintang(src,['hew1','hew2','hew3']);console.log(`OK: ${N} putaran soal Dunia Hewan`);
