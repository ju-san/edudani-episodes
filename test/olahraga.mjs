// Checks the random picks of olahraga.js: scores, archery totals, race places, one free team mate.   node test/olahraga.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../olahraga.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.olah,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\nconst ',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('AT',D.ALAT);obj('TM',Object.keys(D.TIM));obj('NE',[...D.NET,...D.TANPA]);obj('SI',D.SIKAP);obj('SA',[...D.BAIK,...D.BURUK]);
for(let i=0;i<N;i++){
  const a=D.alat();uniq(a.map(x=>x.id),6,'gear');for(const q of a){uniq(q.opsi,3,'sport');assert.equal(q.opsi[0],q.id);for(const p of D.MIRIP)assert.ok(!(p.includes(q.opsi[0])&&q.opsi.slice(1).some(x=>p.includes(x))));}
  for(const q of D.tim()){assert.equal(q.n,D.TIM[q.id]);uniq(q.opsi,3,'players');}uniq(D.net(),8,'net');
  const p=D.panah();uniq(p.map(x=>x.n),4,'totals');for(const q of p){assert.equal(q.jawab.length,q.k);assert.equal(q.jawab.reduce((x,y)=>x+y),q.n);}
  for(const q of D.klasemen()){const f=x=>x.w*3+x.d;assert.equal(q.b?f(q.a)-f(q.b):f(q.a),q.n);assert.ok(q.n>0);uniq(q.opsi,3,'points');}
  for(const q of D.renang()){uniq(q.w,4,'times');assert.equal(q.w.filter(x=>x<q.w[q.i]).length,q.juara-1);}
  uniq(D.sikap(),5,'fair');for(const s of D.oper()){assert.equal(s.length,3);assert.equal(s[0].dari,1);s.forEach((q,j)=>{assert.ok(q.bebas>=0&&q.bebas<3);if(j)assert.equal(q.dari,s[j-1].bebas);
    // the free path really is free: at least 0.4 away from both red players (portrait, columns 1.5 apart)
    const x=c=>(c-1)*1.5,ax=x(q.dari),bx=x(q.bebas),L=Math.hypot(bx-ax,1.25);for(const o of [0,1,2])if(o!==q.bebas){const px=(x(o)-ax)*0.72,pz=0.9;assert.ok(Math.abs((bx-ax)*pz-1.25*px)/L>0.4);}});}
  const s=D.siap();uniq(s,8,'ready');assert.equal(s.filter(x=>D.BAIK.includes(x)).length,5);
}
bintang(src,['olr1','olr2','olr3']);console.log(`OK: ${N} putaran soal Olahraga & Sportivitas`);
