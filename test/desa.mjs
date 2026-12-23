// Checks the random picks of desa.js: animals, the cow, the water channel and the harvest sums.   node test/desa.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../desa.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.desa,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\nconst ',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('HD',D.HEWAN);obj('BU',[...D.PERLU,...D.BUKAN]);obj('SK',D.SIKAP);obj('PD',D.PADI);obj('OL',D.OLAH);
let n4=0,n8=0;
for(let i=0;i<N;i++){
  const h=D.hasil();uniq(h.map(q=>q.h),5,'products');for(const q of h){uniq(q.ids,4,'animals');assert.equal(q.ids[0],D.HASIL[q.h]);for(const x of D.RAGU[q.h]||[])assert.ok(!q.ids.includes(x));}
  const b=D.butuh();uniq(b,8,'cow');assert.equal(b.filter(x=>D.PERLU.includes(x)).length,4);uniq(D.sikap(),4,'actions');const o=D.olah();uniq(o.map(q=>q.id),4,'plants');for(const q of o){uniq(q.opsi,3,'foods');assert.equal(q.opsi[0],q.id);}
  const s=D.saluran();assert.equal(s.length,3);for(const p of s){uniq(p.batu,5,'stones');assert.ok(!p.batu.includes(p.s)&&!p.batu.includes(p.t)&&p.s<4&&p.t>11);const d=D.jauh(p);assert.equal(d[p.s],p.pendek);assert.ok(p.pendek>=4&&p.pendek<=8);if(p.pendek===4)n4++;if(p.pendek>=6)n8++;
    let k=p.s,l=0;while(k!==p.t){k=D.tetangga(k).find(j=>d[j]===d[k]-1);l++;}assert.equal(l,p.pendek);}
  const t=D.telur();uniq(t.map(q=>q.k),4,'eggs');for(const q of t){uniq(q.opsi,3,'eggs');assert.equal(q.opsi[0],q.a*q.b);for(const x of q.opsi)assert.ok(x>0);}
  const g=D.bagi();uniq(g.map(q=>q.w),4,'carrots');for(const q of g){uniq(q.opsi,3,'shares');q.opsi.forEach(([k,r],j)=>{assert.ok(k>0&&r>0);if(j)assert.notEqual(k*q.n+r,q.w);else {assert.equal(k*q.n+r,q.w);assert.ok(r<q.n);}});assert.ok(q.w<=36);}
  const a=D.hari();uniq(a.map(q=>q.w),3,'feed');for(const q of a){uniq(q.opsi,3,'days');assert.equal(q.opsi[0]*q.n*q.m,q.w);for(const x of q.opsi)assert.ok(x>1&&Number.isInteger(x));}
}
console.log(`saluran: ${n4} pendek (4), ${n8} panjang (6-8) dari ${N*3}`);
bintang(src,['des1','des2','des3']);console.log(`OK: ${N} putaran soal Peternakan & Desa`);
