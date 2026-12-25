// Checks the random picks of kereta.js: board, patterns, distances, seats, switches, cargo and the single track.   node test/kereta.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../kereta.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.kereta,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
{const a=src.indexOf('const AM={'),b=src.indexOf('\n};',a);for(const id of D.AMAN)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`));}
{const a=src.indexOf('const QA={'),b=src.indexOf('};',a);for(const id of D.AMAN)assert.match(src.slice(a,b),new RegExp(`\\b${id}:`));}
assert.deepEqual([0,65,1439,1445].map(D.jam),['00:00','01:05','23:59','00:05']);
const nilai=f=>{const [a,b]=f.split('/').map(Number);return a/b;};
for(let i=0;i<N;i++){
  uniq(D.aman(),4,'safe');
  const p=D.papan();uniq(p.baris.map(b=>b.w),4,'colours');uniq(p.baris.map(b=>b.jalur),4,'platforms');uniq(p.baris.map(b=>b.lama),4,'trips');p.baris.reduce((a,b)=>{assert.ok(b.b>a);return b.b;},0);assert.ok(p.baris[0].b<p.kini&&p.baris[1].b>p.kini);
  uniq(p.list.map(q=>q.j),5,'board');for(const q of p.list){uniq(q.opsi,3,'board '+q.j);const b=p.baris.find(x=>x.w===q.w),t=p.baris.slice().sort((x,y)=>x.lama-y.lama)[0].w;assert.equal(q.opsi[0],{dulu:p.baris[1].w,cepat:t,jalur:b&&b.jalur,tunggu:b&&b.b-p.kini,tiba:b&&b.b+b.lama}[q.j]);if(q.j==='tunggu')for(const x of q.opsi)assert.ok(x>0);if(q.j==='tiba')assert.ok(b.b>p.kini);}
  const o=D.pola();assert.equal(o.length,4);for(const q of o){uniq(q.opsi,3,'pattern');assert.equal(q.opsi[0],q.n[q.k]);const n=q.n,d=n[1]-n[0];for(let k=1;k<5;k++)assert.equal(n[k],q.j==='kali'?n[k-1]*2:q.j==='selang'?(k%2?n[k-1]+d:n[k-1]+(n[2]-n[1])):n[k-1]+d);for(const x of [...n,...q.opsi])assert.ok(x>0&&x<130,q.j+x);}
  const l=D.laju();uniq(l.map(q=>q.j),4,'speed');for(const q of l){uniq(q.opsi,3,'speed '+q.j);assert.equal(q.s,q.v*q.t);assert.equal(q.opsi[0],{jarak:q.s,waktu:q.t,laju:q.v,beda:(q.v-q.u)*q.t}[q.j]);for(const x of q.opsi)assert.ok(x>0);}
  const r=D.rute();for(let k=1;k<4;k++)assert.ok(r.km[k]-r.km[k-1]>=30&&r.km[k]-r.km[k-1]<=65);uniq(r.list.map(q=>q.j),4,'route');const at=x=>r.km['ABCD'.indexOf(x)];
  for(const q of r.list){uniq(q.opsi,3,'route '+q.j);if(q.j==='jarak')assert.equal(q.opsi[0],at(q.b)-at(q.a));if(q.j==='sisa'){assert.equal(q.opsi[0],r.km[3]-q.p);assert.ok(q.p>r.km[1]&&q.p<r.km[2]);}if(q.j==='dekat'){const s=[...'ABCD'].map(x=>Math.abs(at(x)-q.p)),b=Math.abs(at(q.opsi[0])-q.p);assert.equal(s.filter(x=>x<=b).length,1,'one nearest');}if(q.j==='antara')assert.ok(at(q.opsi[0][0])<q.p&&at(q.opsi[0][1])>q.p);if(q.j!=='jarak')for(const x of q.opsi)if(typeof x==='number')assert.ok(x>0);}
  const k=D.kursi();assert.equal(k.length,4);for(const q of k){uniq(q.opsi,3,'seats');assert.equal(q.x,q.n*q.a/q.b);assert.ok(Number.isInteger(q.x)&&q.x>=3&&q.x<q.n);if(q.j==='banyak'){assert.equal(q.opsi[0],q.x);continue;}const v=q.j==='isi'?q.x/q.n:1-q.x/q.n;assert.ok(Math.abs(nilai(q.opsi[0])-v)<1e-9);uniq(q.opsi.map(f=>nilai(f).toFixed(6)),3,'different fractions');}
  let z=-1;const s=D.rel();assert.equal(s.length,4);for(const q of s){uniq(q.warna,4,'sheds');assert.ok(q.ke>=0&&q.ke<4&&q.ke!==z);z=q.ke;assert.equal(D.sampai(q.w)===q.ke,q.j==='tebak');}
  for(const q of D.muat()){uniq(q.t,6,'crates');uniq(q.jawab,q.jawab.length,'way');assert.equal(q.jawab.reduce((a,x)=>a+q.t[x],0),q.tot);assert.ok(!q.t.includes(q.tot));}
  for(const q of D.tunggal()){uniq(q.opsi,3,'track');uniq(q.w,2,'trains');assert.ok(q.m>=2&&q.m<q.d);if(q.j==='tunggu')assert.equal(q.opsi[0],q.a+q.d-(q.a+q.m));if(q.j==='kosong')assert.equal(q.opsi[0],q.a+q.d);if(q.j!=='siapa')for(const x of q.opsi)assert.ok(x>0);}
}
bintang(src,['krt1','krt2','krt3']);console.log(`OK: ${N} putaran soal Stasiun & Kereta`);
