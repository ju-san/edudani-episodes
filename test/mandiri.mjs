// Checks the random picks of mandiri.js: nothing is asked twice, the shirt clues have exactly one answer.   node test/mandiri.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../mandiri.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.mandiri,N=3000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
// every id that can be drawn has its model and texts
for(const id of Object.values(H.PIRING).flat()){assert.match(src,new RegExp(`\\n  ${id}\\(`),id);assert.match(src,new RegExp(`\\b${id}:L\\(`),id);}
for(const id of H.BAHAYA){assert.match(src,new RegExp(`add\\('${id}'`),id);assert.match(src,new RegExp(`\\b${id}:\\[L\\(`),id);}
for(const id of H.ALAT){assert.match(src,new RegExp(`\\b${id}:L\\(`),id);assert.match(src,new RegExp(`\\b${id}:\\[-?\\d`),id);}
for(let i=0;i<N;i++){
  uniq(H.bahaya(),4,'dangers');uniq(H.dipakai(),2,'in use');uniq(H.cucian(),9,'laundry');uniq(H.dua(H.BIASA),2,'habits');
  const p=H.piring();uniq(p.map(x=>x[0]),8,'food');for(const k of Object.keys(H.PIRING))assert.equal(p.filter(x=>x[1]===k&&H.PIRING[k].includes(x[0])).length,2);
  const e=H.energi();uniq(e.map(x=>x.id),4,'energy');for(const q of e){assert.equal(q.opsi[0],H.ENERGI[q.id]);uniq(q.opsi,3,'answers');}
  const s=H.kaus().map(String);assert.equal(s.length,10);assert.equal(new Set(s).size,5);for(const x of s)assert.equal(s.filter(y=>y===x).length,2);
  const q=H.pemilik(),all=[[0,0],[0,1],[1,0],[1,1]],told=q.petunjuk.find(c=>c[0]==='tahu')[1];uniq(Object.values(q.baju),4,'shirts');uniq(q.petunjuk.map(c=>c[1]),4,'clues');
  const fits=perms(all).map(a=>Object.fromEntries(H.ORANG.map((o,j)=>[o,a[j]]))).filter(a=>String(a[told])===String(q.baju[told])&&q.petunjuk.every(c=>H.cocok(c,a)));
  assert.equal(fits.length,1);assert.deepEqual(H.ORANG.map(o=>fits[0][o]),H.ORANG.map(o=>q.baju[o]));
}
// 3 stars must be possible, but not without any time left
for(const [id,base] of Object.entries({rmh1:4*20+4*35+8*25,rmh2:5*40+4*35+2*50,rmh3:9*20+5*25+4*45})){
  const m=new RegExp(`id:'${id}'[\\s\\S]*?time:(\\d+),max:(\\d+)`).exec(src),time=+m[1],left=(m[2]*0.85-base)/2;
  assert.ok(left>0&&left<time*0.35,`${id}: ${left}`);console.log(id,`poin ${base}, waktu ${time} dtk, bintang 3 bila sisa waktu >= ${Math.ceil(left)} dtk tanpa salah`);
}
console.log(`OK: ${N} putaran soal rumah`);
