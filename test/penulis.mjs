// Checks the random picks of penulis.js: opposites, kinds of words, marks, linking words and texts.   node test/penulis.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../penulis.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const D=K.penulis,N=2000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const obj=(nama,ids)=>{const a=src.indexOf(`const ${nama}={`),b=src.indexOf('\n};',a+5);assert.ok(a>0,nama);for(const id of ids)assert.match(src.slice(a,b),new RegExp(`\\b${id}\\(g\\)\\{`),`model ${nama}.${id}`);};
const kata=(nama,ids,n=1)=>{const l=[...src.matchAll(new RegExp(`const [^\\n]*\\b${nama}=\\{`,'g'))];assert.ok(l.length>=n,nama);const t=l.map(x=>{const a=x.index;return src.slice(a,src.indexOf('};',a));}).join('\n');for(const id of ids)assert.match(t,new RegExp(`\\b${id}:`),`${nama}.${id}`);};
const T=D.TANDA;obj('LW',D.LAWAN.flat());obj('TD',Object.keys(T));obj('TP',D.TOPIK);obj('GG',D.GAGASAN);obj('BK',D.BUKU);
kata('NL',D.LAWAN.flat());kata('QS',[...D.SAMA,...Object.keys(D.SAMBUNG)],2);kata('NK',Object.values(D.JENIS).flat());kata('QT',Object.values(T).flat());kata('QO',D.TOPIK);kata('NB',D.BUKU);kata('NS',[...D.SURAT,...Object.keys(D.SAMBUNG)],2);kata('QG',D.GAGASAN);
for(let i=0;i<N;i++){
  const l=D.lawan();uniq(l.map(q=>q.kata),5,'opposites');for(const q of l){uniq([q.kata,...q.ids],4,'opposite');const p=D.LAWAN.find(x=>x.includes(q.kata));assert.ok(p.includes(q.ids[0]));assert.ok(!p.includes(q.ids[1])&&!p.includes(q.ids[2]));if(D.UKURAN.includes(q.kata))assert.ok(!q.ids.slice(1).some(x=>D.UKURAN.includes(x)),'one opposite');}
  uniq(D.sama(),4,'same');uniq(D.topik(),4,'topics');uniq(D.gagasan(),4,'ideas');
  const j=D.jenis();uniq(j.map(q=>q.kata),5,'words');assert.equal(new Set(j.map(q=>q.j)).size,3);for(const q of j){uniq(q.opsi,3,'kinds');assert.ok(D.JENIS[q.opsi[0]].includes(q.kata));}
  const t=D.tanda();uniq(t.map(q=>q.id),5,'marks');assert.equal(new Set(t.map(q=>q.t)).size,3);for(const q of t){uniq(q.opsi,3,'mark');assert.ok(T[q.opsi[0]].includes(q.id));}
  const s=D.sambung();uniq(s.map(q=>q.id),4,'links');for(const q of s){uniq(q.opsi,3,'link');assert.equal(q.opsi[0],q.id);}
}
bintang(src,['tul1','tul2','tul3']);console.log(`OK: ${N} putaran soal Penulis Cilik`);
