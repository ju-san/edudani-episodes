// Checks the random picks of listrik.js: every circuit can be closed, one way to light the town, seesaws that balance.   node test/listrik.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../listrik.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.listrik,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
for(const id of [...H.HANTAR,...H.SEKAT,...H.AMAN,...Object.keys(H.UBAH),...H.BARU,...H.HABIS,...H.PLT,...Object.keys(H.JENIS),...H.CARA])assert.match(src,new RegExp(`\\b${id}\\(g\\)\\{`),'model '+id);
for(let i=0;i<N;i++){
  const b=H.benda();uniq(b,8,'things');assert.equal(b.filter(x=>H.HANTAR.includes(x)).length,4);
  for(const p of H.papan()){assert.ok(H.alir(p,p.benar).nyala,'can be closed');assert.ok(!H.alir(p,p.awal).nyala,'not closed at the start');assert.deepEqual(H.alir(p,p.benar).lewat,p.jalan);
    // the hint always leads there: turn the first wrong wire until none is left
    const r=p.awal.slice();for(let n=0;n<40&&!H.alir(p,r).nyala;n++){const k=p.jalan.find(k=>!H.sama(p.ubin[k],r[k],p.benar[k]));assert.notEqual(k,undefined);while(!H.sama(p.ubin[k],r[k],p.benar[k]))r[k]=(r[k]+1)%4;}assert.ok(H.alir(p,r).nyala,'hints');}
  uniq(H.aman(),4,'safety');const u=H.ubah();uniq(u.map(q=>q.id),5,'changes');for(const q of u){uniq(q.opsi,3,'energy '+JSON.stringify(q));assert.deepEqual(q.opsi[0],H.UBAH[q.id]);}
  const s=H.sumber();uniq(s,7,'sources');assert.equal(s.filter(x=>H.BARU.includes(x)).length,4);
  for(const q of H.kota()){assert.equal(H.pas(q.on,q.butuh).length,1);assert.ok(q.jawab.length>=2);assert.equal(q.hari==='malam',q.on[0]===0);assert.equal(q.angin==='tenang',q.on[1]===0);}
  const j=H.jenis();uniq(j.map(q=>q.id),5,'machines');for(const q of j){uniq(q.opsi,3,'kinds');assert.equal(q.opsi[0],H.JENIS[q.id]);}
  for(const q of H.jungkat()){const t=q.kiri.reduce((a,[w,d])=>a+w*d,0);assert.deepEqual([1,2,3,4].filter(d=>d*q.berat===t),[q.tempat]);assert.ok(q.berat>=1&&q.berat<=6&&q.kiri.every(([w])=>w>=1&&w<=6));}
  uniq(H.cara(),3,'ways');
}
bintang(src,['ene1','ene2','ene3']);console.log(`OK: ${N} putaran soal Energi & Mesin`);
