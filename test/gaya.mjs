// Checks the random picks of gaya.js: nothing twice, one right answer, every mirror puzzle can be solved.   node test/gaya.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../gaya.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.gaya,N=3000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
for(const id of [...H.TARIK,...H.TIDAK])assert.match(src,new RegExp(`\\n  ${id}\\(g\\)`),'model '+id);
for(const [n,ids] of [['NK',H.KERAS],['NR',[...H.EMPUK,...H.LICIN]],['NQ',Object.keys(H.GETAR)],['NB',Object.values(H.GETAR).flat()]])for(const id of ids)assert.match(src,new RegExp(`const ${n}=\\{[^;]*\\b${id}:L\\(`),n+' '+id);
// the owner wants no music in the game
assert.doesNotMatch(src,/musik|\blagu|gitar|gendang|suling|bilah|menyanyi|guitar|drum|flute|\btune\b/i);
let lebih=0;
for(let i=0;i<N;i++){
  const b=H.benda();uniq(b,8,'things');assert.equal(b.filter(x=>H.TARIK.includes(x)).length,4);
  const k=H.kutub();uniq(k,4,'poles');assert.equal(k.filter(H.tarik).length,2);
  for(const q of H.lintasan()){uniq(q.alas,3,'ground');const w=H.menang(q),j=q.alas.map(a=>H.JAUH[a]);assert.equal(H.JAUH[w],q.tanya==='jauh'?Math.max(...j):Math.min(...j));}
  const t=H.tembus();uniq(t.map(q=>q.id),5,'materials');for(const q of t){uniq(q.opsi,3,'light');assert.equal(q.opsi[0],H.TEMBUS[q.id]);}
  for(const n of [2,3,4]){const p=H.cermin(n);uniq(p.cermin,n,'mirrors');assert.ok(H.sinar(p,p.benar).kena,'solvable');assert.ok(!H.sinar(p,p.awal).kena,'not solved at the start');assert.ok(!p.cermin.some(c=>c+''===p.bintang+''));
    // every mirror on the way counts: the light passes them all
    const sel=new Set(H.sinar(p,p.benar).sel.map(String));assert.ok(p.cermin.every(c=>sel.has(c+'')));if([...Array(2**n)].filter((_,v)=>H.sinar(p,p.cermin.map((_,j)=>v>>j&1)).kena).length>1)lebih++;}
  const s=H.bayang();uniq(s.map(q=>q.bentuk),3,'shadows');for(const q of s)assert.ok(Math.abs(q.awal-q.tuju)>=2&&q.tuju>=0&&q.tuju<H.TEMPAT);
for(const q of H.getar())uniq(q.opsi,3,'what moves');const k2=H.acak();uniq(k2,5,'loudness');assert.notDeepEqual(k2,H.KERAS);const r=H.redam();uniq(r,6,'soft things');assert.equal(r.filter(x=>H.EMPUK.includes(x)).length,3);uniq(H.rambat(),4,'sound');
}
bintang(src,['gay1','gay2','gay3']);
console.log(`OK: ${N} putaran soal Gaya, Cahaya & Bunyi (${lebih} dari ${3*N} teka-teki cermin punya lebih dari satu jalan)`);
