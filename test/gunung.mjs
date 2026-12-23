// Checks the random picks of gunung.js: the bag, directions, knots, the volcano, temperatures, signals and stars.   node test/gunung.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../gunung.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.gunung,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\n};',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('TS',[...D.BAWA,...D.TIDAK]);obj('SI',D.SIMPUL);obj('GT',D.TAHU);obj('ML',D.MALAM);for(const b of D.BAGIAN)assert.match(src,new RegExp(`const POS=\\{.*\\b${b}:\\[`));
// facing the rising sun: north is on the left, south on the right
const mata={1:1,0:3};
for(let i=0;i<N;i++){
  const t=D.tas();uniq(t,8,'bag');assert.equal(t.filter(x=>D.BAWA.includes(x)).length,5);
  const a=D.arah();uniq(a.map(q=>[q.pagi,q.depan,q.sisi]),4,'directions');for(const q of a){uniq(q.opsi,3,'answers');const h=q.depan?mata[q.pagi]:(mata[q.pagi]+2)%4;assert.equal(q.hadap,h);assert.equal(q.opsi[0],(h+q.sisi)%4);if(q.pagi&&q.depan&&q.sisi===3)assert.equal(q.opsi[0],0);assert.notEqual(q.sisi,q.depan?0:2);}
  const s=D.simpul();uniq(s.map(q=>q.id),4,'knots');for(const q of s){uniq(q.ids,3,'knots');assert.equal(q.ids[0],q.id);}
  const b=D.bagian();uniq(b.map(q=>q.id),5,'parts');for(const q of b){uniq(q.opsi,3,'parts');assert.equal(q.opsi[0],q.id);}uniq(D.tahu(),4,'facts');uniq(D.malam(),4,'night');
  const u=D.suhu();assert.equal(u.filter(q=>q.j==='atas').length,3);for(const q of u){uniq(q.opsi,3,'degrees');assert.equal(q.opsi[0],q.j==='atas'?q.t-6*q.k:q.k);assert.ok(q.t-6*q.k>=2);if(q.j==='tinggi')for(const x of q.opsi)assert.ok(x>0);}
  const c=D.sandi();assert.deepEqual(c.map(q=>q.p.length),[3,3,4,4,5]);for(const q of c){uniq(q.opsi.map(x=>x.join('')),3,'signals');assert.equal(q.opsi[0],q.p);for(const x of q.opsi)assert.equal(x.length,q.p.length);}
  const r=D.rasi();uniq(r.map(q=>q.id),3,'stars');uniq(r.map(q=>q.k),3,'tables');for(const q of r){assert.equal(q.lain.length,3,'three other stars');const l=[...q.b,...q.lain];uniq(l.map(x=>x.n),l.length,'numbers');q.b.forEach((x,j)=>assert.equal(x.n,q.k*(j+1)));for(const x of q.lain)assert.ok(x.n%q.k&&x.n>q.k&&x.n<q.k*q.b.length);
    for(let x=0;x<l.length;x++)for(let y=0;y<x;y++)assert.ok(Math.hypot(l[x].x-l[y].x,l[x].y-l[y].y)>0.33,'stars too close');}
}
bintang(src,['kem1','kem2','kem3']);console.log(`OK: ${N} putaran soal Berkemah di Gunung`);
