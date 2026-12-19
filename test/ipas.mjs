// Checks the random picks of ipas.js: nothing is asked twice, every question has its answer.   node test/ipas.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../ipas.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.ipas,N=3000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a).size,n,w+': no doubles');};let twice=0;
for(const p of Object.values(H.ASAL))assert.ok(H.PULAU.includes(p));for(const p of H.PULAU)assert.equal(Object.values(H.ASAL).filter(x=>x===p).length,3);
// every id that can be drawn has its texts in the episode
for(const id of Object.keys(H.ASAL))assert.match(src,new RegExp(`\\b${id}:\\[L\\(`),id);
for(const id of Object.values(H.ZAT).flat())assert.match(src,new RegExp(`\\b${id}:L\\(`),id);
for(let i=0;i<N;i++){
  uniq(H.bagian(),5,'parts');
  const s=H.sakit();uniq(s.map(x=>x.join()),4,'plants');assert.ok(new Set(s.map(x=>x[0])).size>=3);assert.ok(s.every(([c,v])=>H.SEBAB.includes(c)&&(v===0||v===1)));if(new Set(s.map(x=>x[0])).size===3)twice++;
  const z=H.zat();uniq(z.map(x=>x[0]),8,'things');for(const [k,n] of [['padat',3],['cair',3],['gas',2]])assert.equal(z.filter(x=>x[1]===k&&H.ZAT[k].includes(x[0])).length,n);
  const u=H.ubah();uniq(u.map(x=>x.id),4,'changes');for(const q of u){assert.equal(q.opsi[0],q.id);uniq(q.opsi,3,'names');}
  const a=H.asal();uniq(a,5,'origins');for(const p of H.PULAU)assert.ok(a.filter(x=>H.ASAL[x]===p).length<=2);
  for(const n of [H.FOTO,H.SIKAP])uniq(H.dua(n),2,'questions');
}
assert.ok(twice>N*0.3&&twice<N*0.7);
// 3 stars must be possible, but not without any time left
for(const [id,base] of Object.entries({ipa1:5*40+4*55+2*40,ipa2:8*25+4*30+4*40,ipa3:5*45+5*40+2*50})){
  const m=new RegExp(`id:'${id}'[\\s\\S]*?time:(\\d+),max:(\\d+)`).exec(src),time=+m[1],left=(m[2]*0.85-base)/2;
  assert.ok(left>0&&left<time*0.35,`${id}: ${left}`);console.log(id,`poin ${base}, waktu ${time} dtk, bintang 3 bila sisa waktu >= ${Math.ceil(left)} dtk tanpa salah`);
}
console.log(`OK: ${N} putaran soal IPAS`);
