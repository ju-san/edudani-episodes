// Checks the random picks of tubuh.js: nothing twice, one right answer, texts and models for everything.   node test/tubuh.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bintang} from './_bintang.mjs';
const src=readFileSync(new URL('../tubuh.js',import.meta.url),'utf8'),K={};new Function('K','THREE',src)(K,{});
const H=K.tubuh,N=3000,uniq=(a,n,w)=>{assert.equal(a.length,n,w);assert.equal(new Set(a.map(String)).size,n,w+': no doubles');};
const ada=(name,ids,v='L\\(')=>{for(const id of ids)assert.match(src,new RegExp(`\\b${name}=\\{[^;]*\\b${id}:${v}`),name+' '+id);};
ada('NO',H.ORGAN);ada('NI',H.INDRA);ada('FQ',H.ORGAN);ada('IQ',H.INDRA);ada('NG',H.GERAK);ada('HB',H.BIASA,'\\[L\\(');ada('KS',H.LUKA,'\\[L\\(');ada('SAKIT',H.LUKA);ada('TS',H.LUKA,'\\[');ada('NB',[...H.KOTAK,...H.BUKAN]);
for(const id of [...H.KOTAK,...H.BUKAN])assert.match(src,new RegExp(`\\n        ${id}\\(g\\)`),'model '+id);for(const id of H.ORGAN)assert.match(src,new RegExp(`\\n  ${id}\\(g\\)`),'organ '+id);
for(const id of [...H.INDRA,...H.BIASA])assert.match(src,new RegExp(`(const BD=\\{|\\n        )${id}\\(g\\)`),'picture '+id);
for(const id of [...H.CUCI,...H.DARURAT])assert.match(src,new RegExp(`nama:\\{[^\\n]*\\b${id}:L\\(`),'step '+id);
// the circles must not overlap
const T=Object.values(H.TITIK);T.forEach((a,i)=>T.slice(i+1).forEach(b=>assert.ok(Math.hypot(a[0]-b[0],a[1]-b[1])>0.45,`${a} ${b}`)));
for(let i=0;i<N;i++){
  uniq(H.letak(),5,'organs');const f=H.fungsi();uniq(f.map(q=>q.id),4,'jobs');const d=H.indra();uniq(d.map(q=>q.id),5,'senses');for(const q of [...f,...d]){uniq(q.opsi,3,'choices');assert.equal(q.opsi[0],q.id);}
  H.senam().forEach((s,j)=>{assert.equal(s.length,j+3);assert.ok(s.every((g,k)=>H.GERAK.includes(g)&&g!==s[k-1]));});
  uniq(H.biasa(),4,'habits');uniq(H.luka(),4,'first aid');uniq(H.kotak(),8,'box');for(const r of [H.CUCI,H.DARURAT])assert.notDeepEqual(H.acak(r),r);
}
bintang(src,['tub1','tub2','tub3']);console.log(`OK: ${N} putaran soal Tubuh Sehat`);
