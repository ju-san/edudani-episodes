// Checks the random picks of logika.js: every puzzle has exactly one answer.   node test/logika.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../logika.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.logika,N=1500,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
// left is left: looking away from the camera, left is towards -x
assert.deepEqual(H.belok([0,-1],'l').map(x=>x+0),[-1,0]);assert.deepEqual(H.belok([0,-1],'r').map(x=>x+0),[1,0]);
for(const b of H.BENTUK)for(const n of ['PIC','BT'])assert.match(src,new RegExp(`${n}=[^\\n]*\\b${b}:`),n+' '+b);
const per=(r,n)=>Array.from({length:n-1},(_,i)=>i+1).find(p=>r.every((x,i)=>i<p||String(x)===String(r[i-p])))||n;
for(let i=0;i<N;i++){
  for(const [p,[lo,hi]] of H.misi().map((p,j)=>[p,[[4,5],[5,6],[7,8]][j]])){assert.ok(p.contoh.length>=lo&&p.contoh.length<=hi&&hi<=H.MAKS);assert.ok(H.jalan(p,p.contoh).ok);assert.ok(!H.jalan(p,p.contoh.slice(0,-1)).ok);uniq([p.awal,p.bintang,...p.batu],7,'field');}
  const u=H.ulang();assert.equal(u.length,3);for(const p of u){const ok=[1,2,3,4].filter(k=>H.jalan(p,Array.from({length:k},()=>p.isi).flat()).ok);assert.deepEqual(ok,[p.kali]);}uniq(u.map(p=>p.isi),3,'repeats');
  if(i<200){const b=H.bug();assert.ok(!H.jalan(b,b.prog).ok);assert.ok(H.jalan(b,b.contoh).ok);assert.deepEqual(b.prog.map((c,j)=>c!==b.contoh[j]?j:-1).filter(j=>j>=0),[b.salah]);}
  const pl=H.pola();assert.equal(pl.length,5);for(const q of pl){assert.equal(q.baris.length,8);uniq(q.opsi,3,'choices');assert.equal(String(q.opsi[0]),String(q.baris[q.hilang]));
    const p0=per(q.baris,8);assert.ok(p0<=4);for(const o of q.opsi.slice(1)){const r=q.baris.slice();r[q.hilang]=o;assert.ok(per(r,8)>4,'a wrong thing must break the pattern: '+JSON.stringify(r));}}
  const a=H.aturan();assert.deepEqual(a.map(x=>x.aturan.jenis),['satu','dan','atau']);for(const x of a){uniq(x.benda,3,'things');const y=x.benda.filter(b=>H.cocok(x.aturan,b)).length;assert.ok(y===1||y===2);assert.ok(x.aturan.b||x.aturan.w);}
  for(const r of H.urut()){uniq(r,5,'numbers');assert.ok(H.balik(r)>=4&&H.balik(r)<=7);}
  for(const q of H.tekateki()){const ok=H.KOTAK.filter(k=>q.tulisan.filter(t=>H.benarnya(t,k)).length===q.benar);assert.deepEqual(ok,[q.kunci]);uniq(q.tulisan.map(t=>[t[1],t[2]]),3,'notes');}
  for(const l of H.lampu()){assert.ok(!l.every(Boolean));const s=H.jawabLampu(l);assert.ok(s&&s.length>=2&&s.reduce((x,k)=>H.tekan(x,k),l).every(Boolean));}
  for(const q of H.nilai()){uniq(q.opsi,4,'numbers');assert.equal(q.opsi[0],q.nilai[q.tanya]);const bt=Object.keys(q.nilai);let fit=0;
    for(let x=1;x<=9;x++)for(let y=1;y<=9;y++)for(let z=1;z<=9;z++){const v={[bt[0]]:x,[bt[1]]:y,[bt[2]]:z};if(q.baris.every(([s,j])=>s.reduce((t,b)=>t+v[b],0)===j))fit++;}
    assert.equal(fit,1,'one solution');}
}
// 3 stars must be possible, but not without any time left
for(const [id,base] of Object.entries({kod1:3*60+3*40+3*40,kod2:5*20+9*12+2*60,kod3:3*40+2*50+3*40})){
  const m=new RegExp(`id:'${id}'[\\s\\S]*?time:(\\d+),max:(\\d+)`).exec(src),time=+m[1],left=(m[2]*0.85-base)/2;
  assert.ok(left>0&&left<time*0.35,`${id}: ${left}`);console.log(id,`poin ${base}, waktu ${time} dtk, bintang 3 bila sisa waktu >= ${Math.ceil(left)} dtk tanpa salah`);
}
console.log(`OK: ${N} putaran soal logika`);
