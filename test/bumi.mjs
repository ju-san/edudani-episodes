// Checks the random picks of bumi.js: nothing is asked twice, every question has one right answer.   node test/bumi.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../bumi.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.bumi,N=3000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
// every id has its texts and its model
const has=(name,ids)=>{for(const id of ids)assert.match(src,new RegExp(`\\b${name}=[^;]*\\b${id}:L\\(`),name+' '+id);};
has('NP',H.PLANET);has('C',H.PLANET);has('NA',H.AIR);has('DA',H.AIR);has('KC',Object.keys(H.CUACA));has('DO',Object.values(H.CUACA).flat());has('TB',Object.keys(H.BULAN));has('NB',[...H.BEKAL,...H.BUKAN]);has('NU',H.URUTAN);
for(const id of [...H.BEKAL,...H.BUKAN])assert.match(src,new RegExp(`\\n        ${id}\\(g\\)`),'model '+id);
for(const id of H.PLANET){assert.match(src,new RegExp(`\\n  ${id}:\\(\\)=>`),'skin '+id);assert.match(src,new RegExp(`SIZE=[^;]*\\b${id}:`),'size '+id);}
assert.deepEqual(Object.values(H.CUACA).map(x=>x.length),[3,3,3,3,3]);uniq(Object.values(H.CUACA).map(x=>x[0]),5,'what to do');
for(let i=0;i<N;i++){
  const p=H.putar();uniq(p.tanya,4,'times');assert.notEqual(p.tanya[0],p.mulai);uniq(H.ciri(),4,'planets');
  H.air().forEach((q,j)=>{assert.equal(q.id,H.AIR[j]);assert.equal(q.opsi[0],q.id);uniq(q.opsi,3,'water');});
  uniq(H.cuaca().map(q=>q.id),5,'weather');for(const q of H.suhu()){assert.equal(q.opsi[0],q.t);uniq(q.opsi,3,'degrees');assert.ok(q.opsi.every(t=>t>=0&&t<=40));}
  uniq(H.bulan(),5,'moon');uniq(H.bekal(),8,'things');const u=H.urutan();uniq(u,5,'steps');assert.notDeepEqual(u,H.URUTAN);
}
// 3 stars must be possible, but not without any time left
for(const [id,base] of Object.entries({bum1:4*20+8*15+4*20,bum2:4*25+5*20+3*20,bum3:5*25+5*15+5*15})){
  const m=new RegExp(`id:'${id}'[\\s\\S]*?time:(\\d+),max:(\\d+)`).exec(src),time=+m[1],left=(m[2]*0.85-base)/2;
  assert.ok(left>0&&left<time*0.35,`${id}: ${left}`);console.log(id,`poin ${base}, waktu ${time} dtk, bintang 3 bila sisa waktu >= ${Math.ceil(left)} dtk tanpa salah`);
}
console.log(`OK: ${N} putaran soal Bumi`);
