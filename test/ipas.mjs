// Checks the random picks of ipas.js: nothing is asked twice, every question has its answer.   node test/ipas.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../ipas.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
new Function('K','THREE',readFileSync(new URL('../negara.js',import.meta.url),'utf8'))(K,{});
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
// the other countries (negara.js): everything is there, every house and every question stands in its own region
const COS=Math.PI/180,SCRIPT={en:/^[\x20-\x7e]+$/,ja:/[\u3040-\u30ff\u4e00-\u9fff]/,ko:/[\uac00-\ud7af]/,zh:/[\u4e00-\u9fff]/,ar:/[\u0600-\u06ff]/};
const inside=([x,y],p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[d,e]=p[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c;}return c;};
assert.deepEqual(Object.keys(H.NEGARA).sort(),Object.keys(SCRIPT).sort());
const houses=readFileSync(new URL('../negara.js',import.meta.url),'utf8').split('const RUMAH={')[1];
for(const [l,C] of Object.entries(H.NEGARA)){
  const D=C.daerah,kx=C.sk*Math.cos(C.proj[1]*COS),at=([a,b])=>[(a-C.proj[0])*kx,(b-C.proj[1])*C.sk],ok=t=>assert.match(t,SCRIPT[l],l+' '+t);
  uniq(D,5,l+' regions');for(const k of ['nama','warna','peta','titik','label','rumah'])assert.deepEqual(Object.keys(C[k]).sort(),D.slice().sort(),l+' '+k);
  const block=houses.slice(houses.indexOf(`\n  ${l}:{`)).split('\n  }')[0];
  for(const d of D){assert.match(block,new RegExp(`\\n    ${d}\\(\\)`),l+' house '+d);assert.ok(inside(C.titik[d],C.peta[d][0]),l+' house outside '+d);assert.equal(C.rumah[d].length,3);C.rumah[d].forEach(ok);ok(C.nama[d]);
    assert.equal(Object.values(C.asal).filter(x=>x[0]===d).length,3,l+' '+d);
    for(const p of [...C.peta[d],...C.netral])for(const q of p){const [x,z]=at(q);assert.ok(Math.abs(x)<C.w/2-0.04&&Math.abs(z)<2.02,`${l} ${d} off the board ${q}`);}
    // a house dropped on the right spot must never land in the circle of a region that is asked first
    for(const e of D)if(e!==d){const a=at(C.titik[d]),b=at(C.titik[e]),r=Math.hypot(a[0]-b[0],a[1]-b[1]);assert.ok(r>C.r+0.12,`${l} ${d} and ${e} too close: ${r.toFixed(2)}`);}}
  const IT=Object.values(C.asal);uniq(IT.map(x=>x[1]),15,l+' questions');uniq(D.map(d=>C.nama[d]),5,l+' names');uniq(D.map(d=>C.rumah[d][0]),5,l+' houses');
  for(const [,a,b] of IT){ok(a);ok(b);for(const d of D)assert.ok(!a.includes(C.nama[d]),l+' gives the answer away: '+a);}
  for(const v of Object.values(C.teks))ok(typeof v==='function'?v(IT[0][1]):v);
  const from=Object.fromEntries(Object.entries(C.asal).map(([k,v])=>[k,v[0]]));
  for(let i=0;i<300;i++){const a=H.asal(from);uniq(a,5,l);for(const d of D)assert.ok(a.filter(x=>from[x]===d).length<=2);}
}
console.log('OK: soal negara untuk '+Object.keys(H.NEGARA).join(', '));
// 3 stars must be possible, but not without any time left
for(const [id,base] of Object.entries({ipa1:5*40+4*55+2*40,ipa2:8*25+4*30+4*40,ipa3:5*45+5*40+2*50})){
  const m=new RegExp(`id:'${id}'[\\s\\S]*?time:(\\d+),max:(\\d+)`).exec(src),time=+m[1],left=(m[2]*0.85-base)/2;
  assert.ok(left>0&&left<time*0.35,`${id}: ${left}`);console.log(id,`poin ${base}, waktu ${time} dtk, bintang 3 bila sisa waktu >= ${Math.ceil(left)} dtk tanpa salah`);
}
console.log(`OK: ${N} putaran soal IPAS`);
