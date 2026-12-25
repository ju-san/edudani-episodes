// Checks the random picks of robot.js: parts, gears, amounts, the crane puzzle, lamp numbers, programs and gates.   node test/robot.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../robot.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.robotik,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles '+a);};
const isi=(nama,ids,re)=>{const a=src.search(new RegExp(`\\b${nama}=\\{`)),b=src.indexOf('};',a);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}${re}`),nama+' '+id);};
isi('BG',D.BAGIAN,'\\(g');isi('NB',D.BAGIAN,':');isi('QB',D.BAGIAN,':');isi('RK',D.RAKIT,'\\(g');isi('NK',D.RAKIT,':');isi('AM',D.AMAN,'\\(g');isi('QA',D.AMAN,':');isi('NA',D.ARAH,':');
const lari={tambah(q){let s=q.a;for(let i=0;i<q.n;i++)s+=q.b;return s;},kurang(q){let s=q.e;for(let i=0;i<q.n;i++)s-=q.b;return s;},jika:q=>q.x>q.c?q.x*2:q.x+10,dua:q=>(q.a+q.b)*2};
let jml=0;
for(let i=0;i<N;i++){
  const b=D.bagian();uniq(b.map(q=>q.id),4,'parts');b.forEach(q=>{uniq(q.ids,3,'part');assert.equal(q.ids[0],q.id);});
  const g=D.gir();uniq(g.map(q=>q.j),4,'gears');for(const q of g){uniq(q.opsi,3,'gear');if(q.j==='macet'){assert.equal(q.opsi[0],'macet');continue;}let s=q.s;for(let k=1;k<q.n.length;k++)s=-s;assert.equal(q.n.length,q.j);assert.equal(q.opsi[0],s>0?'searah':'lawan');}
  const h=D.hitung();uniq(h.map(q=>q.j),4,'sums');for(const q of h){uniq(q.opsi,3,'sum '+q.j);const x={gir:q.a*q.t/q.b,roda:q.d*q.n/q.d,baterai:(100-20)/q.c,waktu:60/q.w}[q.j];assert.equal(q.opsi[0],x);assert.ok(q.opsi.every(v=>Number.isInteger(v)&&v>0),q.j+q.opsi);}
  if(i<400)D.susun().forEach((q,r)=>{let s=q.a.map(x=>x.slice());for(const [a,c] of q.jawab)s[c].push(s[a].pop());assert.equal(JSON.stringify(s),JSON.stringify(q.b));assert.equal(q.a.flat().length,q.k);assert.ok(q.jawab.length>=3&&q.jawab.length<=6);jml+=q.jawab.length;});
  uniq(D.aman(),4,'safe');const l=D.biner();uniq(l.map(q=>q.t),3,'lamps');for(const q of l)assert.ok(q.t<2**q.n&&q.t.toString(2).replace(/0/g,'').length>=2);
  const p=D.program();uniq(p.map(q=>q.j),4,'programs');for(const q of p){uniq(q.opsi,3,'program '+q.j);assert.equal(q.opsi[0],lari[q.j](q));}
  const {r,isi:k}=D.pilah();assert.equal(k.length,6);assert.deepEqual([0,1,2].map(x=>k.filter(o=>D.gerbang(r,o)===x).length),[2,2,2]);assert.ok(r.w1!==r.w2);
}
bintang(src,['rbt1','rbt2','rbt3']);console.log(`OK: ${N} putaran soal Bengkel Robot, rata-rata ${(jml/1200).toFixed(1)} pemindahan per susunan`);
