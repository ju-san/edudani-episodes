// Checks the reading texts of membaca.js and the numbering of all packs.   node test/membaca.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const src=read('membaca.js'),K={};new Function('K','THREE',src)(K,{});
const B=K.baca,two=(p,w)=>{assert.ok(Array.isArray(p)&&p.length===2&&p.every(s=>typeof s==='string'&&s.trim()),'both languages: '+w);};
const uniq=(list,w)=>{for(const l of [0,1])assert.equal(new Set(list.map(p=>p[l])).size,list.length,'no doubles: '+w);};

assert.ok(B.buku.length>=6);B.buku.forEach(([a,b])=>{two(a,'buku');two(b,a[0]);
  for(const l of [0,1])for(const w of b[l].toLowerCase().split(/\W+/).filter(w=>w.length>4))assert.ok(!a[l].toLowerCase().includes(w),`request gives the title away: ${w}`);});
uniq(B.buku.map(b=>b[1]),'titles');
B.bab.forEach(([a,b])=>{two(a,'bab');two(b,a[0]);});
B.cerita.forEach(c=>{assert.equal(c.hal.length,4);c.hal.forEach(h=>two(h,'cerita'));assert.equal(c.judul.length,3);c.judul.forEach(h=>two(h,'judul'));uniq(c.judul,'judul');uniq(c.hal,'hal');});
assert.equal(Object.keys(B.teka).length,7);Object.values(B.teka).forEach(t=>two(t,'teka'));
B.kata.forEach(k=>k.forEach(([w,t])=>{assert.match(w,/^[A-Z]{5}$/);assert.equal(new Set(w).size,5,w+': five different letters');assert.ok(t);}));
B.berita.forEach(n=>{two(n.judul,'berita');two(n.isi,'isi');assert.equal(n.tanya.length,4);assert.equal(n.fakta.length,2);assert.equal(n.pendapat.length,2);
  n.tanya.forEach(([q,o])=>{two(q,'tanya');assert.equal(o.length,3);o.forEach(a=>two(a,q[0]));uniq(o,q[0]);});[...n.fakta,...n.pendapat].forEach(t=>two(t,'fakta'));});
for(let i=0;i<2000;i++){
  const d=B.daftar();assert.equal(d.length,5);assert.ok(d.every((c,k)=>!k||c.hal>d[k-1].hal));
  for(const n of [4,5]){const o=B.mixed(n);assert.deepEqual(o.slice().sort(),[...Array(n).keys()]);assert.ok(o.some((v,k)=>v!==k));}
}
// 3 stars must be possible, but not without any time left
for(const [id,base] of Object.entries({ep4b:4*70+3*70,ep4c:2*(4*40+60),ep4d:5*60+150,ep4e:4*80+4*50})){
  const m=new RegExp(`id:'${id}'[\\s\\S]*?time:(\\d+),max:(\\d+)`).exec(src),time=+m[1],left=(m[2]*0.85-base)/2;
  assert.ok(left>0&&left<time*0.35,`${id}: ${left}`);console.log(id,`poin ${base}, waktu ${time} dtk, bintang 3 bila sisa waktu >= ${Math.ceil(left)} dtk tanpa salah`);
}
// every downloaded episode has its own id, and the numbers follow on from the three built-in ones, unit by unit; a unit has at most 3
const files=JSON.parse(read('index.json')).files,units=files.flatMap(f=>[...read(f).matchAll(/\{id:'(u\d+)',(?:part:(\d),)?premium/g)].map(m=>({id:m[1],part:+m[2]||1})));
assert.deepEqual(units.map(u=>u.part),units.map(u=>u.part).sort(),'part 2 after part 1');
const all=files.flatMap(f=>[...read(f).matchAll(/id:'(\w+)',unit:'(\w+)',no:(\d+)/g)].map(m=>({id:m[1],unit:m[2],no:+m[3]}))).sort((a,b)=>units.findIndex(u=>u.id===a.unit)-units.findIndex(u=>u.id===b.unit)||a.no-b.no);
for(const u of units){const n=all.filter(e=>e.unit===u.id).length;assert.ok(n>=1&&n<=3,`${u.id}: ${n} episodes`);}
assert.ok(all.every(e=>units.some(u=>u.id===e.unit)));
assert.equal(new Set(all.map(e=>e.id)).size,all.length);assert.deepEqual(all.map(e=>e.no),all.map((_,i)=>i+4));
console.log('OK:',all.map(e=>`${e.no}=${e.id}`).join(' '));
