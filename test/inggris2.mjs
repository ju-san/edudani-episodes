// Checks the random picks of inggris2.js: every question has exactly one right answer, and everything that is spoken is in saysEn.   node test/inggris2.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../inggris2.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.inggris2,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\nconst ',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\n  ${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('MD',Object.keys(D.HARI));obj('LT',Object.keys(D.LETAK));
assert.deepEqual([[7,0],[6,30],[9,15],[4,45],[12,45]].map(D.teksJam),["It is seven o'clock.",'It is half past six.','It is a quarter past nine.','It is a quarter to five.','It is a quarter to one.']);
assert.equal(D.teksHari(6,1),'Today is Saturday. What day is it tomorrow?');
for(const list of [D.TANYA,D.OBROLAN]){uniq(list.map(x=>x[0]),6,'questions');uniq(list.map(x=>x[1]),6,'answers');}
for(const k of D.KALIMAT){assert.match(k,/[.?]$/);const w=k.slice(0,-1).split(' ');uniq(w,w.length,k);assert.equal(w.filter(x=>/^[A-Z]/.test(x)).length,1,k);}
uniq(D.WAKTU,12,'times');assert.ok(D.URUT.every(x=>D.HARI[x]));
const jamSah=w=>w[0]>0&&w[0]<13&&[0,15,30,45].includes(w[1]);
for(let i=0;i<N;i++){
  const a=D.kegiatan();uniq(a.map(q=>q.id),6,'activities');for(const q of a){uniq(q.ids,4,'pictures');assert.equal(q.ids[0],q.id);}
  const t=D.tanya(D.TANYA,4);uniq(t.map(q=>q.q),4,'asked');for(const q of t){uniq(q.opsi,3,'answers');assert.equal(q.opsi[0],D.TANYA.find(x=>x[0]===q.q)[1]);}
  const j=D.jam();uniq(j.map(q=>q.w),5,'clocks');assert.equal(new Set(j.map(q=>q.w[1])).size,4);for(const q of j){uniq(q.opsi,3,'faces');assert.ok(q.opsi.every(jamSah));assert.deepEqual(q.opsi[0],q.w);uniq(q.opsi.map(D.teksJam),3,'spoken times');assert.ok(D.WAKTU.some(w=>String(w)===String(q.w)));}
  const d=D.jadwal();uniq(d.isi,5,'lessons');uniq(d.tanya.map(q=>q.i),4,'days');assert.equal(d.tanya.filter(q=>q.j).length,2);for(const q of d.tanya){uniq(q.opsi,3,'timetable');assert.ok(q.j?q.q.includes(d.isi[q.i])&&q.opsi[0]===`On ${D.MINGGU[q.i]}.`:q.q.includes(D.MINGGU[q.i])&&q.opsi[0]===`We have ${d.isi[q.i]}.`);}
  const h=D.hari();uniq(h.map(q=>q.i),3,'today');for(const q of h){uniq(q.opsi,3,'names');assert.equal(D.SEMUA.indexOf(q.opsi[0]),(q.i+q.d+7)%7);assert.ok(!q.opsi.includes(D.SEMUA[q.i]));}
  for(const q of D.kalimat()){assert.deepEqual(q.order.slice().sort((x,y)=>x-y),q.w.map((_,k)=>k));assert.ok(q.order.some((v,k)=>v!==k));assert.ok(D.KALIMAT.includes(q.w.join(' ')+q.t));}
  const l=D.letak();uniq(l.map(q=>q.id),4,'places');for(const q of l){uniq(q.ids,3,'scenes');assert.equal(q.ids[0],q.id);}
  const o=D.obrol();uniq(o.map(q=>q.q),4,'talk');for(const q of o){uniq(q.opsi,3,'replies');const x=q.opsi.map(s=>D.OBROLAN.findIndex(y=>y[1]===s));assert.equal(D.OBROLAN[x[0]][0],q.q);for(const p of D.MIRIP)assert.ok(!(p.includes(x[0])&&(p.includes(x[1])||p.includes(x[2]))));}
}
bintang(src,['inl1','inl2','inl3']);console.log(`OK: ${N} putaran soal Bahasa Inggris Lanjutan`);
