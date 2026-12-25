// Checks the random picks of pabrik.js: materials, number machines, faulty products, amounts, the chart and the pipes.   node test/pabrik.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../pabrik.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.pabrik,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles '+a);};
const isi=(nama,ids,re)=>{const a=src.search(new RegExp(`\\b${nama}=\\{`)),b=src.indexOf('};',a);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}${re}`),nama+' '+id);};
const B=Object.keys(D.BARANG);isi('BR',B,'\\(g');isi('NR',B,':');isi('SF',D.SIFAT,'\\(g');isi('QS',D.SIFAT,':');isi('KT',D.KERTAS,'\\(g');isi('NK',D.KERTAS,':');isi('BJ',D.BIJAK,'\\(g');isi('QB',D.BIJAK,':');isi('WB',[...D.BENTUK.badan,...D.BENTUK.tutup],':');
let putar=0,pp=0;
for(let i=0;i<N;i++){
  const p=D.pilah();uniq(p,6,'things');assert.equal(new Set(p.map(x=>D.BARANG[x])).size,4);uniq(D.sifat(),4,'separating');uniq(D.bijak(),4,'habits');
  for(const q of D.mesin()){uniq(q.opsi,3,'machine '+q.j);const [[a,b],[c,d]]=q.contoh,k=(d-b)/(c-a),n=b-k*a;assert.notEqual(a,c);assert.equal(k*q.x+n,q.y,'the examples give the rule');assert.ok(q.x!==a&&q.x!==c);assert.equal(q.opsi[0],q.j==='balik'?q.x:q.y);}
  for(const q of D.periksa()){assert.equal(q.isi.length,6);const f=['badan','tutup','garis'],beda=o=>f.filter(x=>o[x]!==q.s[x]).length;assert.equal(q.isi.filter(o=>o.rusak).length,q.k);for(const o of q.isi)assert.equal(beda(o),o.rusak?1:0);}
  const l=D.laju();uniq(l.map(q=>q.j),4,'amounts');for(const q of l){uniq(q.opsi,3,'amount '+q.j);assert.equal(q.opsi[0],{menit:q.a*q.m,kemas:q.t/q.k,dua:(q.a+q.b)*q.m,lama:q.t/q.a}[q.j]);}
  const d=D.data();uniq(d.v,4,'chart');const s=d.v.slice().sort((a,b)=>b-a),t=s.reduce((a,b)=>a+b,0);for(const q of d.list){uniq(q.opsi,3,'chart '+q.j);const v=x=>d.v[D.BAHAN.indexOf(x)];assert.equal(q.j==='kedua'?v(q.opsi[0]):q.opsi[0],{kedua:s[1],selisih:s[0]-s[3],gabung:q.p&&v(q.p[0])+v(q.p[1]),target:q.T-t}[q.j]);}
  if(i<600)for(const q of D.pipa()){assert.ok(D.alir(q,q.jawab).ok,'can be solved');assert.equal(D.alir(q,q.jawab).lewat.join(),q.jalan.join());assert.ok(!D.alir(q,q.r).ok,'not solved yet');putar+=q.jalan.reduce((a,k)=>a+(q.jawab[k]-q.r[k]+4)%(q.t[k]==='I'?2:4),0);pp++;}
}
bintang(src,['pbr1','pbr2','pbr3']);console.log(`OK: ${N} putaran soal Pabrik Daur Ulang, rata-rata ${(putar/pp).toFixed(1)} ketukan per saluran pipa`);
