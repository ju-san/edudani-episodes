// Checks the random picks of pelabuhan.js: floating, balance, loading order, stacks, places, lighthouses and headings.   node test/pelabuhan.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../pelabuhan.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.pelabuhan,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles '+a);};
const isi=(nama,ids,re)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('};',a);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}${re}`),nama+' '+id);};
const B=[...D.APUNG,...D.TENGGELAM];uniq(B,12,'things');isi('BD',B,'\\(g');isi('NB',B,':');isi('SB',D.SEBAB,'\\(g');isi('QS',D.SEBAB,':');isi('AM',D.AMAN,'\\(g');isi('QA',D.AMAN,':');isi('NA',D.ARAH,':');
for(let i=0;i<N;i++){
  const a=D.apung();uniq(a,6,'float');assert.equal(a.filter(x=>D.APUNG.includes(x)).length,3);uniq(D.sebab(),4,'why');uniq(D.aman(),4,'safe');
  if(i<500)for(const q of D.imbang()){uniq(q.t,q.t.length,'crates');const s=q.t.reduce((x,y)=>x+y,0);assert.equal(q.kanan.reduce((x,k)=>x+q.t[k],0)*2,s);assert.ok(q.kanan.length&&q.kanan.length<q.t.length);}
  const t=D.tumpuk();t.forEach((q,n)=>{const k=n?4:3;uniq(q.turun,k,'colours');assert.equal(q.muat.slice().reverse().join(),q.turun.join());uniq(q.baca,k,'list');uniq(q.depan,k,'row');assert.notEqual(q.depan.join(),q.muat.join());assert.equal(q.baca.every((x,j)=>x===j),n<2);});
  for(const q of D.peti()){uniq(q.opsi,3,'stack '+q.j);const n=q.p*q.l*q.t;assert.equal(q.n,n-q.h);assert.ok(q.h<q.p);assert.equal(q.opsi[0],{penuh:n,kurang:n-q.h,lapis:n/(q.p*q.l),truk:Math.ceil(n/q.k)}[q.j]);for(const x of q.opsi)assert.ok(x>0);}
  const h=D.halaman();uniq(h.map(q=>D.sel(q.c,q.r)),4,'places');for(const q of h){assert.ok(q.c>=0&&q.c<5&&q.r>=0&&q.r<4);if(q.j==='geser')assert.ok(q.a+q.dx===q.c&&q.b+q.dz===q.r&&q.dx&&q.dz&&q.a>=0&&q.a<5&&q.b>=0&&q.b<4);}
  for(const q of D.suar()){uniq(q.opsi,3,'light '+q.j);if(q.j==='lihat'){uniq(q.n,3,'flashes');assert.equal(q.n[q.opsi[0]],q.k);}else{assert.equal(q.opsi[0]*q.d,q.k*60);assert.ok(q.opsi.every(x=>Number.isInteger(x)&&x>0));}}
  const o=D.haluan();uniq(o.map(q=>q.j),5,'headings');for(const q of o){uniq(q.opsi,3,'heading '+q.j);const dg={belok:q.a*45+q.s*q.d,balik:q.a*45+180,dua:q.a*45+q.s*q.d+q.s2*q.d2,derajat:q.a*45,nama:q.a*45}[q.j];assert.equal(q.opsi[0]*45,((dg%360)+360)%360,q.j);for(const x of q.opsi)assert.ok(x>=0&&x<8);}
}
bintang(src,['plb1','plb2','plb3']);console.log(`OK: ${N} putaran soal Pelabuhan & Kapal`);
