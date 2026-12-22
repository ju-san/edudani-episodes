// Checks the random sums of kali.js.   node test/kali.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../kali.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const A=K.lanjut,N=3000,uniq=(a,n,w)=>{assert.equal(a.length,n,w+' '+a);assert.equal(new Set(a.map(String)).size,n,w+': no doubles '+a);},bulat=a=>a.forEach(x=>assert.ok(Number.isInteger(x)&&x>0,'whole number '+x));
for(let i=0;i<N;i++){
  const k=A.kali();uniq(k.map(q=>[q.a,q.b].sort()+''),8,'tables');for(const q of k){assert.equal(q.n,q.a*q.b);assert.equal(q.opsi[0],q.n);uniq(q.opsi,4,'kick');bulat(q.opsi);}
  for(const q of A.bagi()){assert.equal(q.n,q.isi*q.k+q.r);assert.equal(!!q.r,!!q.sisa);assert.ok(q.r<q.isi&&q.n<=60);assert.equal(q.opsi[0],q.sisa?q.r:q.k);uniq(q.opsi,3,'share');bulat(q.opsi);}
  for(const q of A.pecah()){assert.equal(q.n,q.a*(q.p+q.s));assert.equal(q.n,q.opsi[0]);uniq(q.opsi,3,'big');bulat(q.opsi);}
  const p=A.papan();uniq(p.map(q=>q.v),4,'board');for(const q of p){bulat([q.v]);assert.ok(q.v<100);if(q.bentuk==='pecahan')assert.equal(q.p[0]/q.p[1]*100,q.v);}
  const s=A.pasang();assert.equal(s.length,8);for(const q of s)assert.equal(s.filter(x=>x.v===q.v).length,2);uniq(s.map(q=>q.v+q.bentuk),8,'pairs');
  const d=A.diskon();uniq(d.map(q=>[q.harga,q.d]),3,'discount');for(const q of d){assert.equal(q.n,q.harga*(100-q.d)/100);assert.equal(q.opsi[0],q.n);uniq(q.opsi,3,'price');bulat(q.opsi);}
  const b=A.batu();assert.notEqual(b[0].k,b[1].k);for(const q of b)q.kolom.forEach((c,j)=>{assert.equal(c.b%q.k,0);assert.ok(c.x%q.k!==0&&c.x>0);if(j)assert.equal(c.b-q.kolom[j-1].b,q.k);});
  for(const q of A.lampu()){let t=1;while(t%q.a||t%q.b)t++;assert.equal(q.n,t);assert.equal(q.opsi[0],t);uniq(q.opsi,3,'lamps');bulat(q.opsi);}
  for(const q of A.bagirata()){let f=0;for(let x=1;x<=q.a;x++)if(q.a%x===0&&q.b%x===0)f=x;assert.equal(q.n,f);assert.equal(q.opsi[0],f);uniq(q.opsi,3,'baskets');bulat(q.opsi);}
}
bintang(src,['mlj1','mlj2','mlj3']);console.log(`OK: ${N} putaran soal Matematika Lanjutan`);
