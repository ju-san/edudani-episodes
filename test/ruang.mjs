// Checks the random picks of ruang.js: counts follow from the solids, exactly one net folds into a cube.   node test/ruang.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../ruang.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.ruang,N=1000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
for(const b of H.BANGUN){assert.match(src,new RegExp(`\\n  ${b}\\(\\)\\{`),'thing '+b);for(const n of ['NAMA','C'])assert.match(src,new RegExp(`\\b${n}=[^;]*\\b${b}:L\\(`),n+' '+b);}
// faces, edges, corners
const nums={kubus:[6,12,8],balok:[6,12,8],limas:[5,8,5],prisma:[5,9,6]};for(const [b,n] of Object.entries(nums))assert.deepEqual(['sisi','rusuk','titik'].map(a=>H.jumlah(b,a)),n,b);
// the faces look outwards: the normal points away from the middle
for(const [b,p] of Object.entries(H.POLI)){const c=[0,1,2].map(i=>p.v.reduce((s,v)=>s+v[i],0)/p.v.length);for(const f of p.f){const [a,d,e]=f.map(i=>p.v[i]),u=d.map((x,i)=>x-a[i]),w=e.map((x,i)=>x-a[i]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];assert.ok(n.reduce((s,x,i)=>s+x*(a[i]-c[i]),0)>0,b+' '+f);}}
// folding: the known nets do, others do not; all 11 nets of a cube turn up
assert.ok(H.lipat([[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]]));assert.ok(!H.lipat([[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]]));assert.ok(!H.lipat([[0,0],[1,0],[2,0],[3,0],[0,1],[1,1]]));
const bentuk=s=>{const v=[];let a=s;for(let f=0;f<2;f++){for(let r=0;r<4;r++){a=a.map(([x,y])=>[-y,x]);v.push(JSON.stringify(H.rapi(a)));}a=a.map(([x,y])=>[-x,y]);}return v.sort()[0];},ya=new Set(),tidak=new Set();
for(let i=0;i<25000;i++){const s=H.acak();(H.lipat(s)?ya:tidak).add(bentuk(s));}
assert.equal([...ya].filter(x=>tidak.has(x)).length,0);assert.ok(ya.size===10||ya.size===11,'nets: '+ya.size); // the 2 x 5 net does not fit in 4 x 3
for(let i=0;i<N;i++){
  uniq(H.kenal(),6,'solids');for(const q of H.hitung()){uniq(q.opsi,4,'numbers');assert.equal(q.opsi[0],H.jumlah(q.b,q.apa));}uniq(H.benda().map(q=>q.b),5,'things');for(const q of H.benda()){assert.equal(q.opsi[0],q.b);uniq(q.opsi,3,'names');}
  const j=H.jaring();assert.equal(j.length,3);uniq(j.flat().map(s=>JSON.stringify(s)),9,'nets');for(const r of j)assert.deepEqual(r.map(H.lipat),[true,false,false]);
  const t=H.tumpuk();uniq(t.map(q=>H.isi(q.h)),4,'piles');for(const q of t){uniq(q.opsi,4,'cubes');assert.equal(q.opsi[0],q.h.flat().reduce((a,b)=>a+b));q.h.forEach((r,z)=>r.forEach((v,x)=>assert.ok(v>=0&&v<=3&&(!z||v<=q.h[z-1][x]))));}
  for(const q of H.sisa()){uniq(q.opsi,4,'missing');assert.equal(q.opsi[0],q.p*q.l*q.t-q.ada);assert.ok(q.opsi[0]>=2&&q.ada>q.p*q.l);}
  const a=H.jenis();assert.equal(a.length,6);for(const J of H.JENIS)assert.equal(a.filter(q=>q.tanya===J).length,2);for(const q of a){uniq(q.sudut.map(s=>s.j),3,'angles');for(const s of q.sudut)assert.ok(s.j==='siku'?s.besar===90:s.j==='lancip'?s.besar>=25&&s.besar<=60:s.besar>=110&&s.besar<=150);}
  const p=H.putar();uniq(p,4,'pointer');assert.ok(p.every(d=>d%15===0&&d>0&&d<180));for(const q of H.jam()){uniq(q.opsi,4,'clock');assert.equal(q.opsi[0],30*q.h);}
}
// 3 stars must be possible, but not without any time left
for(const [id,base] of Object.entries({rua1:6*15+4*25+5*15,rua2:3*35+4*25+2*30,rua3:6*15+4*25+3*25})){
  const m=new RegExp(`id:'${id}'[\\s\\S]*?time:(\\d+),max:(\\d+)`).exec(src),time=+m[1],left=(m[2]*0.85-base)/2;
  assert.ok(left>0&&left<time*0.35,`${id}: ${left}`);console.log(id,`poin ${base}, waktu ${time} dtk, bintang 3 bila sisa waktu >= ${Math.ceil(left)} dtk tanpa salah`);
}
console.log(`OK: ${N} putaran soal bangun ruang (${ya.size} bentuk jaring-jaring)`);
