// Checks the random picks of cuaca.js: instruments, clouds, wind, the map, temperatures, rain, thunder and the forecast.   node test/cuaca.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../cuaca.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.cuaca,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles '+a);};
const isi=(nama,ids,re)=>{const a=src.search(new RegExp(`\\b${nama}=\\{`)),b=src.indexOf('\n',src.indexOf('};',a)),c=src.indexOf('\n};',a),e=src.slice(a,src.indexOf('\n',a)).includes('};')?b:c;assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,e<0?b:e),new RegExp(`\\b${id}${re}`),nama+' '+id);};
const A=Object.keys(D.ALAT);isi('AL',A,'\\(g');isi('QA',A,':');isi('AW',D.AWAN,'\\(g');isi('NW',D.AWAN,':');isi('QW',D.AWAN,':');isi('TD',D.IKON,'\\(g');isi('NI',D.IKON,':');isi('KC',D.KENCANG,'\\(g');isi('NK',D.KENCANG,':');isi('NA',D.ARAH,':');isi('QR',Object.keys(D.RENCANA),':');isi('NH',D.HARI,':');
isi('NU',Object.values(D.ALAT).flat(),':');for(const id of A)uniq(D.ALAT[id],3,id);uniq(A.map(a=>D.ALAT[a][0]),6,'what instruments measure');
const menit=t=>{const [j,m]=t.split(':').map(Number);assert.ok(m<60&&j<24);return j*60+m;};
for(let i=0;i<N;i++){
  uniq(D.alat().map(q=>q.id),4,'instruments');const w=D.awan();uniq(w.map(q=>q.id),4,'clouds');w.forEach(q=>{uniq(q.ids,3,'cloud');assert.equal(q.ids[0],q.id);});
  const a=D.angin();uniq(a.map(q=>q.d),4,'wind');a.forEach((q,k)=>assert.ok(q.n===(k<2?4:8)&&(q.n===8||q.d%2===0)));assert.ok(a.some(q=>q.d%2));
  const {p,q:pq}=D.peta();uniq(p.map(x=>x.t),6,'towns');uniq(pq.map(q=>q.j),5,'clues');for(const q of pq)assert.deepEqual(p.map((_,k)=>k).filter(k=>D.cocok(p,q,k)),[q.jawab],'one town '+q.j);
  const s=D.suhu();uniq(s.map(q=>q.j),4,'temperatures');for(const q of s){uniq(q.opsi,3,'temperature '+q.j+JSON.stringify(q));assert.equal(q.opsi[0],{naik:q.a+q.b,turun:q.a-q.b,terdingin:Math.min(...q.opsi),selisih:q.b-q.a}[q.j]);assert.ok(Math.abs(q.a)<=10&&(q.j==='selisih'||Math.abs(q.x)<=10),'on the thermometer');}
  const h=D.hujan();uniq(h.map(q=>q.j),4,'rain');for(const q of h){uniq(q.opsi,3,'rain '+q.j);const t=q.h.reduce((x,y)=>x+y,0);assert.equal(q.opsi[0],{basah:q.h.indexOf(Math.max(...q.h)),total:t,kering:q.h.filter(x=>x===0).length,rata:t/5}[q.j]);assert.ok(q.opsi.every(x=>Number.isInteger(x)&&x>=0));}
  const g=D.petir();uniq(g.map(q=>q.j),4,'thunder');for(const q of g){uniq(q.opsi,3,'thunder '+q.j+q.opsi);if(q.j==='jarak')assert.equal(q.opsi[0]*3,q.k*3);if(q.j==='waktu')assert.equal(q.opsi[0]/3,q.d);if(q.j==='gerak'){assert.equal(q.opsi[0],q.b<q.a?'dekat':'jauh');assert.ok(q.b>0);}if(q.j==='tunggu')assert.equal(menit(q.opsi[0])-menit(q.mulai),30);}
  const r=D.rencana();uniq(r.map(q=>q.id),4,'plans');for(const q of r){const [f,k]=D.RENCANA[q.id];assert.deepEqual(q.h.map((x,j)=>f(x)&&k(x)?j:-1).filter(j=>j>=0),[q.jawab]);}
}
bintang(src,['cua1','cua2','cua3']);console.log(`OK: ${N} putaran soal Pos Cuaca`);
