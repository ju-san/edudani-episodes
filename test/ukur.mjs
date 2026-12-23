// Checks the random picks of ukur.js: lengths, weights, jugs, units, graphs and chances.   node test/ukur.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../ukur.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.ukur,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\nconst ',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('BD',D.BENDA);obj('ST',Object.keys(D.SATUAN));obj('BU',D.BUAH);
const FAKTOR={g:1,kg:1000,cm:1,m:100},nilai=t=>{let s=0;for(let i=0;i<t.length;i+=2)s+=t[i]*FAKTOR[t[i+1]];return Math.round(s*1000)/1000;};
const MM={km:1e6,hm:1e5,dam:1e4,m:1e3,dm:100,cm:10,mm:1};
for(let i=0;i<N;i++){
  const g=D.garis();uniq(g.map(q=>q.n),4,'pencils');g.forEach((q,j)=>{uniq(q.opsi,3,'length');assert.equal(q.opsi[0],q.n);assert.ok(q.a+q.n<=12&&q.opsi.every(x=>x>0));assert.equal(q.a>0,j>1);if(q.a)assert.ok(q.opsi.includes(q.a+q.n));});
  const t=D.timbang();uniq(t.map(q=>q.w),3,'weights');uniq(t.map(q=>q.id),3,'things');for(const q of t){assert.ok(q.k>=2&&q.k<=5&&q.w%100===0);}
  for(const q of D.gelas()){uniq(q.opsi,3,'jug');assert.equal(q.opsi[0],q.step*q.k);assert.ok(q.k<10&&q.k%5);}
  const s=D.satuan();uniq(s.map(q=>q.id),5,'units');for(const q of s)uniq(q.opsi,3,'unit');
  for(const q of D.tangga()){const [a,b]=[D.TANGGA[q.i],D.TANGGA[q.j]];assert.ok(a&&b&&a!==b);assert.equal(q.a*MM[a],q.b*MM[b]);uniq(q.opsi,3,'change');assert.equal(q.opsi[0],q.b);assert.ok(q.opsi.every(x=>Number.isInteger(x)&&x>0));}
  for(const q of D.urut()){const v=q.t.map(nilai);uniq(v,4,'order');assert.deepEqual(v,v.slice().sort((a,b)=>a-b));for(const x of q.t)if(x.length===4)assert.ok(x[0]>0&&x[2]>0);}
  const p=D.gambar();uniq(p.map(q=>q.kunci),3,'keys');for(const q of p){const x=q.g.map(y=>y*q.kunci),n=q.jenis==='berapa'?x[q.a]:q.jenis==='selisih'?x[q.a]-x[q.b]:x[0]+x[1]+x[2];assert.equal(n,q.n);assert.ok(n>0);uniq(q.opsi,3,'graph');assert.equal(q.opsi[0],n);assert.ok(Math.max(...q.g)<=6);}
  const k=D.mungkin();assert.equal(k.length,4);for(const q of k){const a=q.isi[q.w],b=q.isi[1-q.w];assert.equal(q.j,a&&b?'mungkin':a?'pasti':'mustahil');assert.ok(a+b>=2&&a+b<=10);uniq(q.opsi,3,'chance');assert.equal(q.opsi[0],q.j);}
  D.mangkuk().forEach((b,j)=>{const f=b.map(([r,n])=>r/n);assert.ok(b.every(([r,n])=>r>0&&r<n&&n<=9));assert.ok(f[0]>f[1]+0.1&&f[1]>f[2]);if(j)assert.ok(b[0][0]<Math.max(b[1][0],b[2][0]));});
}
bintang(src,['ukr1','ukr2','ukr3']);console.log(`OK: ${N} putaran soal Ukur & Peluang`);
