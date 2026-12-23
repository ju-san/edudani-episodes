// Checks the random picks of tumbuhan.js: parts, roots, the fair test, pollen and seeds.   node test/tumbuhan.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../tumbuhan.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.tumbuh,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\nconst ',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
obj('MK',Object.keys(D.MAKAN));obj('AK',[...D.TUNGGANG,...D.SERABUT]);obj('HB',D.HEBAT);obj('BA',[...D.PERLU,...D.BUKAN]);obj('TF',D.TAHU);obj('BN',D.BUNGA);obj('SB',Object.keys(D.SEBAR));obj('DR',D.DAUR);
// the roots that are drawn are the roots of the answer
for(const id of D.TUNGGANG)assert.match(src,new RegExp(`\\n  ${id}\\(g\\)\\{irisan\\(g\\);akarT\\(g\\)`));for(const id of D.SERABUT)assert.match(src,new RegExp(`\\n  ${id}\\(g\\)\\{irisan\\(g\\);akarS\\(g\\)`));
for(let i=0;i<N;i++){
  const a=D.makan();uniq(a.map(x=>x.id),5,'food');for(const q of a){uniq(q.opsi,3,'part');assert.equal(q.opsi[0],D.MAKAN[q.id]);for(const x of D.RAGU[q.id]||[])assert.ok(!q.opsi.includes(x));}
  uniq(D.akar(),8,'roots');uniq(D.hebat(),4,'clever');uniq(D.tahu(),4,'leaf');const b=D.bahan();uniq(b,8,'needs');assert.equal(b.filter(x=>D.PERLU.includes(x)).length,4);
  const c=D.coba();uniq(c.map(q=>q.v),3,'tests');for(const q of c){uniq(q.opsi,3,'plants');const adil=q.opsi.map(o=>o.filter(x=>!x).length===1&&!o[q.v]);assert.deepEqual(adil,[true,false,false]);}
  const s=D.serbuk();uniq(s.map(q=>q.jenis),2,'kinds');for(const q of s){uniq(q.ids,8,'flowers');assert.equal(q.ids.filter(x=>x.startsWith(q.jenis)).length,4);}
  const t=D.sebar();uniq(t.map(q=>q.id),5,'seeds');for(const q of t){uniq(q.opsi,3,'ways');assert.equal(q.opsi[0],D.SEBAR[q.id]);}
}
bintang(src,['tbh1','tbh2','tbh3']);console.log(`OK: ${N} putaran soal Dunia Tumbuhan`);
