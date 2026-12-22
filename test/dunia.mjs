// Checks the random picks of dunia.js: directions, treasure trips, a model and a name for everything.   node test/dunia.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../dunia.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.dunia,N=3000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
for(const id of Object.keys(H.NEGARA))assert.match(src,new RegExp(`\\n  ${id}\\(g\\)`),'model '+id);
for(const id of H.BENUA)assert.ok(H.TANAH[id].length);
// a point of the sea buoy must not lie on land
const di=(p,[x,y])=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[q,r]=p[j];if((b>y)!==(r>y)&&x<(q-a)*(y-b)/(r-b)+a)c=!c;}return c;};
for(const [id,p] of Object.entries(H.SAMUDRA))for(const b of H.BENUA)for(const t of H.TANAH[b])assert.ok(!di(t,p),`${id} lies in ${b}`);
const kota={jakarta:[107,-6.5,'asia'],tokyo:[139,36.5,'asia'],kairo:[31,29,'afrika'],paris:[2.3,48.8,'eropa'],sydney:[150,-33,'australia'],brasilia:[-48,-16,'amerikaselatan'],chicago:[-88,42,'amerikautara'],makkah:[40,21.4,'asia'],moskwa:[37.6,55.7,'eropa'],beijing:[116,40,'asia']};
for(const [k,[x,y,b]] of Object.entries(kota)){const ada=H.BENUA.filter(id=>H.TANAH[id].some(p=>di(p,[x,y])));assert.deepEqual(ada,[b],k);}
const A=d=>H.MATA.indexOf(d);
for(let i=0;i<N;i++){
  const k=H.kompas();assert.equal(k.length,4);for(const q of k){uniq(q.opsi,3,'directions');const j=q.jenis==='belok'?(A(q.dari)+q.belok.reduce((a,b)=>a+b,0)*2+8)%8:q.jenis==='lawan'?(A(q.dari)+4)%8:A(q.a)+1;assert.equal(A(q.opsi[0]),j%8);}
  uniq(H.kotak(),4,'squares');
  H.harta().forEach((q,n)=>{assert.equal(q.kaki.length,n+1);let [x,y]=q.awal;for(const [d,s] of q.kaki){x+=H.LANGKAH[d][0]*s;y+=H.LANGKAH[d][1]*s;assert.ok(x>=0&&y>=0&&x<H.KOLOM&&y<H.BARIS);}assert.deepEqual([x,y],q.tuju);assert.notDeepEqual(q.awal,q.tuju);});
  uniq(H.benua(),6,'continents');uniq(H.samudra(),3,'oceans');const c=H.ciri();uniq(c.map(q=>q.id),4,'facts');for(const q of c){uniq(q.opsi,3,'continents');assert.equal(q.opsi[0],H.CIRI[q.id]);}
  const b=H.bangunan();uniq(b.map(q=>q.id),5,'places');for(const q of b){uniq(q.opsi,3,'countries');assert.equal(q.opsi[0],H.NEGARA[q.id]);}
  for(const q of H.waktu()){uniq(q.opsi,3,'hours');assert.notEqual(q.beda,0);assert.equal(q.opsi[0],q.jam+H.KOTA[q.b]-H.KOTA[q.a]);assert.ok(q.opsi.every(t=>t>=0&&t<24),q.opsi+'');}
  const s=H.skala();uniq(s.map(q=>q.s),3,'scales');for(const q of s){uniq(q.opsi,3,'distances '+JSON.stringify(q));assert.equal(q.opsi[0],q.s*q.c);assert.ok(q.c<=10);}
}
bintang(src,['dun1','dun2','dun3']);console.log(`OK: ${N} putaran soal Jelajah Dunia`);
