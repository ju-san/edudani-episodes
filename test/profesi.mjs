// Checks the random picks of profesi.js: helpers, tools, the clues of the town and the bridge.   node test/profesi.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../profesi.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.profesi,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\nconst ',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\n  ${id}\\(g`),`model ${nama}.${id}`);};
obj('MS',Object.keys(D.BANTU));obj('AL',Object.values(D.ALAT));obj('NS',D.NASI);obj('GD',D.GEDUNG);obj('RM',D.RUMAH);obj('CK',Object.keys(D.COCOK));obj('BK',[...D.BAIK,...D.BURUK]);obj('SK',D.SIKAP);
uniq(Object.values(D.ALAT),8,'tools');uniq(Object.values(D.BANTU),6,'helpers');uniq(Object.values(D.COCOK),6,'jobs');
for(let i=0;i<N;i++){
  const b=D.bantu();uniq(b.map(q=>q.id),5,'problems');for(const q of b){uniq(q.opsi,3,'helper');assert.equal(q.opsi[0],D.BANTU[q.id]);}
  const a=D.alat();uniq(a.map(q=>q.id),5,'jobs');for(const q of a){uniq(q.ids,4,'tool');assert.equal(q.ids[0],D.ALAT[q.id]);}
  const k=D.kota(),di=Array(9).fill(null);uniq(k.map(q=>q.id),6,'buildings');uniq(k.map(q=>q.i),6,'plots');
  // follow the clues by their meaning: rows go from the back (0) to the front (2), columns from left to right
  for(const q of k){const at=x=>{const p=di.indexOf(x);assert.ok(p>=0,'the clue names a building that is already there');return [Math.floor(p/3),p%3];},[r,c]=[Math.floor(q.i/3),q.i%3],[j,x,y]=q.k;
    if(j==='tempat')assert.deepEqual([x,y],[r,c]);else{const [r1,c1]=at(x);if(j==='kanan')assert.deepEqual([r,c],[r1,c1+1]);else if(j==='kiri')assert.deepEqual([r,c],[r1,c1-1]);else if(j==='depan')assert.deepEqual([r,c],[r1+1,c1]);else if(j==='belakang')assert.deepEqual([r,c],[r1-1,c1]);else{assert.equal(j,'antara');const [r2,c2]=at(y);assert.deepEqual([r*2,c*2],[r1+r2,c1+c2]);assert.ok(r1===r2||c1===c2);}}
    assert.equal(D.letak(q.k,di),q.i);assert.equal(di[q.i],null);di[q.i]=q.id;}
  const j=D.jembatan();uniq(j.map(q=>q.n),3,'gaps');for(const q of j){assert.equal(q.jawab.length,q.k);assert.equal(q.jawab.reduce((x,y)=>x+y),q.n);assert.ok(q.n<=18&&q.jawab.every(x=>D.BALOK.includes(x)));}
  const c=D.cocok();uniq(c.map(q=>q.id),4,'likes');for(const q of c){uniq(q.opsi,3,'job');assert.equal(q.opsi[0],D.COCOK[q.id]);}
  const s=D.bekal();uniq(s,8,'habits');assert.equal(s.filter(x=>D.BAIK.includes(x)).length,5);uniq(D.sikap(),3,'attitude');
}
bintang(src,['prf1','prf2','prf3']);console.log(`OK: ${N} putaran soal Profesi & Cita-cita`);
