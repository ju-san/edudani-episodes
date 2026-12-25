// Checks the random picks of klinik.js: weights, temperatures, food, heartbeats, appointments, cages and kinds of animals.   node test/klinik.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../klinik.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.klinik,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles '+a);};
const isi=(nama,ids,re)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('};',a);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}${re}`),nama+' '+id);};
isi('AM',D.AMAN,'\\(g');isi('QA',D.AMAN,':');isi('AL',D.ALAT,'\\(g');isi('NA',D.ALAT,':');isi('QT',D.ALAT,':');isi('QG',Object.keys(D.GOL),':');
const jenis=new Set();
for(let i=0;i<N;i++){
  uniq(D.aman(),4,'care');for(const q of D.alat()){uniq(q.ids,3,'tools');assert.equal(q.ids[0],q.id);}
  const t=D.timbang();uniq(t.map(q=>q.j),4,'scale');for(const q of t){uniq(q.opsi,3,'scale '+q.j);for(const x of q.opsi)assert.ok(Number.isInteger(x)&&x>0);if(q.j==='banding')assert.equal(q.opsi[0],Math.max(...q.opsi));else assert.equal(q.opsi[0],q.j==='total'?q.n*q.b:q.a-q.b);}
  const s=D.suhu();uniq(s.map(q=>q.id),4,'animals');for(const q of s){uniq(q.opsi,3,'temperature');assert.equal(q.opsi[0],q.t>q.b?'tinggi':q.t<q.a?'rendah':'normal');assert.ok(q.t>360&&q.t<430);}assert.equal(new Set(s.map(q=>q.opsi[0])).size,3);
  const k=D.takar();assert.equal(k.length,3);for(const q of k){assert.equal(q.t*(q.dua?2:1),q.w*q.g);assert.ok(q.t%10===0&&q.t>=50&&q.t<=420,q.t);let r=q.t,n=0;for(const c of D.SENDOK){n+=Math.floor(r/c);r%=c;}assert.ok(!r&&n<=9,q.t+' '+n);}
  const d=D.detak();uniq(d.map(q=>q.j),4,'beats');for(const q of d){uniq(q.opsi,3,'beats '+q.j);if(q.j==='banding')assert.equal(q.opsi[0],q.a/15>q.b/30?q.id:q.id2);else{assert.equal(q.d*q.k,60);assert.equal(q.opsi[0],q.a*q.k);}}
  const j=D.jadwal();uniq(j.baris.map(b=>b.id),4,'patients');uniq(j.baris.map(b=>b.l),4,'lengths');for(let n=1;n<4;n++){const g=j.baris[n].b-j.baris[n-1].b-j.baris[n-1].l;assert.equal(g>0,n-1===j.z);}
  for(const q of j.list){uniq(q.opsi,3,'timetable '+q.j);const b=j.baris.find(x=>x.id===q.id),x=q.opsi[0];if(q.j==='selesai')assert.equal(x,b.b+b.l);if(q.j==='telat')assert.equal(x,b.b+b.l+q.telat);if(q.j==='lama')assert.ok(j.baris.every(y=>y.l<=j.baris.find(z=>z.id===x).l));if(q.j==='jeda')assert.equal(x,j.baris.find(y=>y.id===q.id2).b-b.b-b.l);if(q.j==='kontrol'){assert.equal(x,q.tg+7*q.mg);for(const y of q.opsi)assert.ok(y<=28);}}
  if(i<400)for(const q of D.kandang()){uniq(q.h,4,'cages');assert.equal(D.susunan(q.h).filter(p=>q.c.every(c=>D.cocok(p,c))).map(String).join(';'),String(q.p),'one way');uniq(q.c.map(c=>JSON.stringify(c)),q.c.length,'clues');q.c.forEach(c=>jenis.add(c.j));}
  const g=D.golongan();uniq(g.map(q=>D.GOL[q.id]),5,'groups');for(const q of g){uniq(q.opsi,3,'group');assert.equal(q.opsi[0],D.GOL[q.id]);}
}
assert.equal(jenis.size,5);
bintang(src,['kli1','kli2','kli3']);console.log(`OK: ${N} putaran soal Klinik Hewan`);
