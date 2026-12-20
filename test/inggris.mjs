// Checks the random picks of inggris.js: every question has exactly one right answer.   node test/inggris.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../inggris.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.inggris,N=3000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
// every id that can be drawn has its model
const block=n=>{const i=src.indexOf(`const ${n}={`);assert.ok(i>0,n);return src.slice(i,src.indexOf('\n};',i));};
for(const [n,ids] of [['ONE',Object.keys(H.BARANG)],['HOUSE',Object.keys(H.GEDUNG)],['DO',Object.keys(H.AKSI)]])for(const id of ids)assert.match(block(n),new RegExp(`\\n  ${id}\\(`),n+' '+id);
assert.equal(H.teksPesan([['apel',2],['pisang',1]]),'Can I have two apples and one banana, please?');
for(const o of H.PESAN){assert.equal(o.length,2);assert.notEqual(o[0][0],o[1][0]);assert.ok(o[0][1]+o[1][1]<=8);for(const [id,n] of o)assert.ok(H.BARANG[id]&&H.ANGKA[n]);}
for(const l of Object.keys(H.HARGA)){K.lang=l;assert.ok(H.SOPAN.some(x=>x[1]===`They are ${H.HARGA[l]}.`));}K.lang='id';
uniq(H.PESAN.map(H.teksPesan),H.PESAN.length,'orders');
for(const list of [H.SOPAN,H.KENALAN]){uniq(list.map(x=>x[0]),list.length,'questions');uniq(list.map(x=>x[1]),list.length,'answers');}
for(const k of H.KALIMAT){const w=k.split(' ');uniq(w,w.length,k);assert.equal(w.filter(x=>/^[A-Z]/.test(x)&&x!=='I').length+(w[0]==='I'?1:0),1,k);}
// left is left: walking away from the camera, left is towards -x
assert.deepEqual(H.belok([0,-1],'left').map(x=>x+0),[-1,0]);assert.deepEqual(H.belok([0,-1],'right').map(x=>x+0),[1,0]);assert.deepEqual(H.belok([1,0],'right').map(x=>x+0),[0,1]);
const same=(i)=>Math.floor(i/3);
for(let i=0;i<N;i++){
  uniq(H.kata(),6,'words');uniq(H.pesanan(),3,'orders');uniq(H.perlu(),3,'people');
  for(const [list,n] of [[H.SOPAN,3],[H.KENALAN,3]]){const t=H.tanya(list,n);uniq(t.map(x=>x.q),n,'asked');for(const q of t){uniq(q.opsi,3,'answers');assert.equal(q.opsi[0],list.find(x=>x[0]===q.q)[1]);}}
  let at=[1,2],dir=[0,-1];
  const trips=H.rute();assert.equal(trips.length,3);
  for(const r of trips){assert.equal(r.length,4);uniq(r.map(s=>s.to),4,'crossings');
    for(const s of r){const o=H.bisa(at,dir);assert.ok(Object.keys(o).length>=2);assert.deepEqual(o[s.cmd].to,s.to);assert.deepEqual(Object.keys(s.ways),Object.keys(o));
      uniq(Object.values(o).map(x=>x.to),Object.keys(o).length,'ways');assert.equal(Math.abs(s.to[0]-at[0])+Math.abs(s.to[1]-at[1]),1);at=s.to;dir=s.dir;}}
  // clues, checked by their meaning on the map and not by the rules that made them
  const p=H.peta();uniq(p.di,6,'buildings');uniq(p.awal,2,'known');uniq(p.tanya.map(q=>q[0]),4,'asked buildings');assert.equal(new Set(p.tanya.map(q=>q[1][0])).size,3);
  const known=p.awal.slice();
  for(const [t,[kind,a,b]] of p.tanya){const A=p.di.indexOf(a),B=p.di.indexOf(b);assert.ok(known.includes(A)&&(kind!=='between'||known.includes(B)));
    const fits=[0,1,2,3,4,5].filter(x=>!known.includes(x)&&(kind==='between'?same(x)===same(A)&&same(x)===same(B)&&Math.abs(x-A)===1&&Math.abs(x-B)===1:kind==='next to'?same(x)===same(A)&&Math.abs(x-A)===1:Math.abs(x-A)===3));
    assert.deepEqual(fits,[t]);known.push(t);}
  assert.equal(known.length,6);
  const a=H.aksi();uniq(a,6,'children');uniq([...new Set(a.map(x=>x[1]))],4,'actions');assert.equal(a.filter(x=>x[0]==='He').length,3);
  for(const q of H.kalimat()){assert.deepEqual(q.order.slice().sort((x,y)=>x-y),q.w.map((_,j)=>j));assert.ok(q.order.some((v,j)=>v!==j));}
}
// 3 stars must be possible, but not without any time left
for(const [id,base] of Object.entries({ing1:6*20+3*60+3*30,ing2:12*15+4*40+3*35,ing3:6*20+3*50+3*35})){
  const m=new RegExp(`id:'${id}'[\\s\\S]*?time:(\\d+),max:(\\d+)`).exec(src),time=+m[1],left=(m[2]*0.85-base)/2;
  assert.ok(left>0&&left<time*0.35,`${id}: ${left}`);console.log(id,`poin ${base}, waktu ${time} dtk, bintang 3 bila sisa waktu >= ${Math.ceil(left)} dtk tanpa salah`);
}
console.log(`OK: ${N} putaran soal bahasa Inggris`);
