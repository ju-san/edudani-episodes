// Checks the random picks of uang.js: one right answer, sums that work out, prices in whole coins.   node test/uang.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../uang.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.uang,N=3000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
for(const id of [...Object.keys(H.JENIS),...H.BARANG,...H.BUAH,...H.SIKAP])assert.match(src,new RegExp(`\\b${id}\\(g(,i)?\\)\\{`),'model '+id);
assert.doesNotMatch(src,/musik|\blagu|ulang tahun|birthday/i);
for(let i=0;i<N;i++){
  const p=H.pilah();uniq(p.map(q=>q.id),6,'things');assert.equal(p.filter(q=>q.opsi[0]==='butuh').length,3);for(const q of p){uniq(q.opsi,2,'kinds');assert.equal(q.opsi[0],H.JENIS[q.id]);}
  const h=H.hemat();uniq(h.map(q=>q.id),3,'packs');for(const q of h){const [a,b]=q.paket.map(([n,k])=>k/n);assert.ok(Number.isInteger(a)&&Number.isInteger(b)&&a!==b&&Math.min(a,b)>=1);assert.equal(q.murah,a<b?0:1);assert.notEqual(q.paket[0][0],q.paket[1][0]);assert.ok(q.paket.every(([n])=>n>=2&&n<=5));}
  for(const q of H.tabung()){uniq(q.opsi,3,'weeks');assert.equal(q.opsi[0],q.w);assert.equal(q.punya+q.s*q.w,q.harga);assert.ok(q.punya+q.s*(q.w-1)<q.harga);}
  for(const q of H.resep()){uniq(q.isi.map(x=>x[0]),2,'fruit');for(const [f,k] of q.isi)assert.equal(q.perlu[f],k*q.gelas);assert.ok(Object.values(q.perlu).reduce((a,b)=>a+b)<=12);}
  const j=H.jual();assert.equal(j.length,4);for(const q of j){uniq(q.opsi,3,'results');const d=q.n*q.harga-q.modal;assert.equal(q.opsi[0]+'',[d>0?'untung':d<0?'rugi':'impas',Math.abs(d)]+'');assert.ok(q.opsi.every(([t,k])=>t==='impas'?k===0:k>0));}
  for(const q of H.harga()){assert.equal(q.benar*q.n-q.m*q.n,q.untung);assert.ok(q.benar>q.m&&q.benar<=12);}
  const b=H.bagi();uniq(b.map(q=>[q.n,q.a,q.b]),3,'jars');for(const q of b){assert.ok(Object.values(q.isi).every(x=>Number.isInteger(x)&&x>0));assert.equal(Object.values(q.isi).reduce((x,y)=>x+y),q.n);}
  for(const q of H.catat()){uniq(q.opsi,3,'diary');let s=0;assert.ok(q.a.every(v=>(s+=v)>=0));assert.equal(s,q.sisa);
    if(q.jenis==='sisa')assert.equal(q.opsi[0],s);else if(q.jenis==='hilang'){assert.equal(q.opsi[0],-q.a[q.i]);assert.ok(q.a[q.i]<0);}else assert.equal(q.a[q.opsi[0]],Math.min(...q.a));}
  uniq(H.sikap(),4,'choices');
}
bintang(src,['uan1','uan2','uan3']);console.log(`OK: ${N} putaran soal Pintar Mengelola Uang`);
