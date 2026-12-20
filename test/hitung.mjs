// Checks the random maths exercises of unit4.js: every one can be solved and has one right answer.   node test/hitung.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../unit4.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.hitung,N=3000;
// every amount the money on the table can make, in every country
const make=l=>{const r=new Set([0]);for(const v of l)for(const s of [...r])r.add(s+v);return r;},all5=make(H.UANG5),sums=new Set([...make(H.UANG)].filter(x=>all5.has(x)));
for(const [l,c] of Object.entries(H.MATA)){assert.ok(c.tulis.includes('{n}'));for(const v of new Set(H.uang(l)))assert.ok(v*c.kali>=0.5,l);for(const v of c.koin)assert.ok(H.uang(l).includes(v),l);}
const opts=(o,right,w)=>{assert.equal(o[0],right,w);assert.equal(o.length,3,w+': three answers');assert.equal(new Set(o).size,3,w+': no doubles');assert.ok(o.every(v=>Number.isInteger(v)&&v>0),w);};
// whatever the prices are, there is a shopping list for every customer, and the money on the table can make the amount
const all=Object.entries(H.HARGA).reduce((a,[k,v])=>a.flatMap(o=>v.map(x=>({...o,[k]:x}))),[{}]);let few=1e9;
for(const h of all)H.BATAS.forEach((b,i)=>{const l=H.daftar(h,...b);few=Math.min(few,l.length);assert.ok(l.length>=1,'no shopping list '+JSON.stringify([h,b]));
  for(const x of l){const t=H.total(h,x);assert.ok(sums.has(i<2?t:(i===2?10000:20000)-t),'money '+t);}});
console.log(`${all.length} kombinasi harga, paling sedikit ${few} pilihan belanjaan`);
for(let i=0;i<N;i++){
  const b=H.belanja();assert.equal(b.ronde.length,4);
  for(const r of b.ronde){const t=r.list.reduce((s,[id,n])=>s+b.harga[id]*n,0);assert.equal(r.goal,r.pay?r.pay-t:t);assert.ok(r.goal>=500&&r.goal%500===0&&sums.has(r.goal),'money for '+r.goal);assert.equal(new Set(r.list.map(x=>x[0])).size,r.list.length);}

  for(const o of H.pesanan()){assert.ok(Number.isInteger(o.need)&&o.need>=1&&o.need<o.n);assert.equal(o.need/o.n,o.p/o.q);}
  const c=H.banding();assert.equal(c.filter(x=>x.answer===2).length,1,'one equal pair');for(const x of c){const d=x.a/x.b-x.c/x.d;assert.equal(x.answer,Math.abs(d)<1e-9?2:d>0?0:1);}

  const k=H.kebun();assert.equal(k.length,4);
  for(const q of k){const ok=[];for(let p=1;p<=H.MAXP;p++)for(let l=1;l<=H.MAXL;l++)if(H.petakOk(q,p,l))ok.push([p,l]);
    assert.ok(ok.length>=1,'no bed fits '+JSON.stringify(q));assert.equal(new Set(ok.map(x=>x.slice().sort().join())).size,1,'one shape only '+JSON.stringify(q));
    const [p,l]=ok[0];opts(q.opsi,q.tanya==='kel'?2*(p+l):p*l*q.per,'garden '+q.t);assert.ok(!(p===3&&l===2),'already solved at the start');}

  const j=H.jam();assert.equal(j.length,5);
  for(const q of j){assert.equal(q.jawab%5,0);let n=0;for(let h=1;h<=12;h++)for(let m=0;m<60;m+=5)if(H.jamOk(q,h,m))n++;assert.equal(n,1,'one position of the hands');}
  assert.equal(j[0].jawab+j[0].jalan,j[0].masuk);assert.equal((j[4].jawab+j[4].tidur*60)%1440,j[4].bangun);assert.ok(j[2].jawab>=13*60);assert.ok(j[1].jawab<18*60);

  const d=H.data(),s=d.n.reduce((a,x)=>a+x,0);assert.ok(s<=24&&new Set(d.n).size===4);
  opts(d.tanya[0].opsi,Math.max(...d.n)-Math.min(...d.n),'difference');opts(d.tanya[1].opsi,s,'sum');opts(d.tanya[2].opsi,(d.n[d.tanya[2].i]+d.n[d.tanya[2].j])/2,'teams');
  const l=H.lompat();assert.deepEqual(l.map(x=>x.rank).sort(),[1,2,3,4]);assert.deepEqual(l.slice().sort((a,b)=>b.cm-a.cm).map(x=>x.rank),[1,2,3,4]);assert.ok(new Set(l.map(x=>x.f)).size===3&&l.every(x=>x.cm>100&&x.cm<200));
}
// 3 stars must be possible, but not without any time left
for(const [id,base] of Object.entries({mtk1:2*100+2*130,mtk2:4*90+2*60,mtk3:4*70+4*50,mtk4:5*90,mtk5:4*40+3*60+3*50})){
  const m=new RegExp(`id:'${id}'[\\s\\S]*?time:(\\d+),max:(\\d+)`).exec(src),time=+m[1],left=(m[2]*0.85-base)/2;
  assert.ok(left>0&&left<time*0.35,`${id}: ${left}`);console.log(id,`poin ${base}, waktu ${time} dtk, bintang 3 bila sisa waktu >= ${Math.ceil(left)} dtk tanpa salah`);
}
console.log(`OK: ${N} putaran soal matematika`);
