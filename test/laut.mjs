// Checks the random picks of laut.js: animals, coral, tides, the sand castle and rubbish.   node test/laut.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../laut.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.laut,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\nconst ',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('HL',D.HEWAN);obj('TK',D.TAHU);obj('OM',D.OMBAK);obj('SP',[...D.SAMPAH,...D.ALAM,...Object.keys(D.URAI)]);obj('SK',D.SIKAP);
assert.deepEqual(D.urai(),['kertas','kantong','gelas','kaleng','botol']);
for(let i=0;i<N;i++){
  const s=D.siapa();uniq(s.map(q=>q.id),5,'animals');for(const q of s){uniq(q.ids,4,'choices');assert.equal(q.ids[0],q.id);}
  const k=D.karang();uniq(k,8,'coral');assert.equal(k.filter(x=>x[0]==='p').length,4);uniq(D.tahu(),4,'reef');uniq(D.ombak(),4,'sea');uniq(D.sikap(),4,'actions');
  const p=D.pasang();uniq(p.map(q=>q.j),4,'tides');for(const q of p){uniq(q.opsi,3,'answers');
    if(q.j==='surut')assert.equal(q.opsi[0]-q.h,6);else if(q.j==='naiklagi')assert.equal(q.opsi[0]-(q.h+6),6);
    else if(q.j==='turun'){assert.ok(q.kini>q.h&&q.kini<q.h+6);assert.equal(q.opsi[0],0);}else{assert.ok(q.kini>q.h+6&&q.kini<q.h+12);assert.equal(q.opsi[0],1);}
    if(!q.kini)for(const x of q.opsi)assert.ok(x>0&&x<24);}
  const c=D.istana();uniq(c.map(q=>q.n+'x'+q.k),4,'castles');for(const q of c){uniq(q.opsi,3,'hours');assert.equal(q.a+q.n*q.opsi[0],q.c);assert.ok(q.c<=9&&q.k>=2);for(const x of q.opsi)assert.ok(x>0&&Number.isInteger(x));}
  const b=D.pantai();uniq(b,8,'beach');assert.equal(b.filter(x=>D.SAMPAH.includes(x)).length,5);
}
bintang(src,['lau1','lau2','lau3']);console.log(`OK: ${N} putaran soal Pantai & Bawah Laut`);
