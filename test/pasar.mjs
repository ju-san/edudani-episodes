// Checks the random picks of pasar.js: exact amounts, weights, bar codes, receipts, dates, stock and the shelf puzzle.   node test/pasar.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../pasar.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.belanja,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles '+a);};
const isi=(nama,ids,re)=>{const a=src.search(new RegExp(`\\b${nama}=\\{`)),b=src.indexOf('};',a);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}${re}`),nama+' '+id);};
isi('SP',D.SOPAN,'\\(g');isi('QS',D.SOPAN,':');
const L6=readFileSync(new URL('../tempat6.js',import.meta.url),'utf8');for(const id of [...D.BUAH,...D.BARANG])assert.match(L6,new RegExp(`\\n  ${id}\\(g`),'model '+id);
for(let i=0;i<N;i++){
  D.pas().forEach((q,r)=>{uniq(q.ids,6,'fruit');uniq(q.h,6,'prices');assert.equal(q.k,[2,3,3][r]);assert.equal(q.jawab.reduce((a,j)=>a+q.h[j],0),q.t);assert.ok(D.cara(q.h,q.k,q.t).length<=2);});
  const b=D.berat();uniq(b.map(q=>q.j),4,'weights');for(const q of b){uniq(q.opsi,3,'weight '+q.j);assert.equal(q.opsi[0],{gram:q.f*250,harga:q.p*q.f/4,kantong:q.n*q.s,bersih:q.t-q.k}[q.j]);assert.ok(q.opsi.every(x=>Number.isInteger(x)&&x>0));}
  uniq(D.sopan(),4,'manners');
  for(const q of D.kode()){uniq(q.opsi,3,'code');assert.equal(q.d.reduce((a,x)=>a+x,0)%10,0);assert.equal(q.opsi[0],q.d[q.i]);assert.ok(q.opsi.slice(1).every(x=>(q.s+x)%10!==0),'only one digit fits');}
  for(const q of D.nota()){uniq(q.isi.map(x=>x.id),4,'receipt');q.isi.forEach((x,k)=>assert.equal(x.t===x.n*x.p,k!==q.g,'one wrong line'));}
  const y=D.bayar();uniq(y.map(q=>q.j),4,'payments');for(const q of y){uniq(q.opsi,3,'payment '+q.j);assert.equal(q.opsi[0],{gratis:3*q.k*q.p-q.k*q.p,kupon:q.t-q.c,patungan:q.n*q.q/q.n,kembali:q.u-q.a*q.h-q.b}[q.j]);assert.ok(q.t>=30&&q.opsi.every(x=>x>0));}
  for(const q of D.dulu()){uniq(q.map(x=>x.id),4,'dates');q.forEach((x,k)=>assert.ok(x.d===x.n*D.HARI[x.s]&&(!k||x.d>q[k-1].d+1)));}
  const s=D.stok();uniq(s.map(q=>q.j),4,'stock');for(const q of s){uniq(q.opsi,3,'stock '+q.j);assert.equal(q.opsi[0],{sisa:q.a-q.b+q.c,pesan:(q.t-q.s)/q.k,cukup:q.t/q.k,dus:q.n*q.k+q.r}[q.j]);}
  if(i<500)D.rak().forEach((q,r)=>{assert.equal(D.hitung(q.p,q.n),1,'one way');assert.equal(q.p.filter(x=>!x).length,[4,6,8][r]);uniq(q.ids,q.n,'kinds');for(let a=0;a<q.n;a++){uniq(q.jawab.slice(a*q.n,a*q.n+q.n),q.n,'row');uniq(q.jawab.filter((_,j)=>j%q.n===a),q.n,'column');}q.p.forEach((x,j)=>assert.ok(!x||x===q.jawab[j]));});
}
bintang(src,['psr1','psr2','psr3']);console.log(`OK: ${N} putaran soal Pasar & Toko Cilik`);
