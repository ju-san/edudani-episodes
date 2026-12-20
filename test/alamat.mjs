// node test/alamat.mjs : paket memindahkan alamat server dan rekaman suara yang sudah tersimpan
import fs from 'node:fs';import assert from 'node:assert';
const dir=new URL('../',import.meta.url),code=fs.readFileSync(new URL('alamat.js',dir),'utf8');
const LAMA='https://ju-san.github.io/edudani-episodes/',BARU='https://edudani-episodes.pages.dev/';
const toko=isi=>{const m=new Map(Object.entries(isi)),url=r=>typeof r==='string'?r:r.url;
  return {m,open:async()=>({keys:async()=>[...m.keys()].map(url=>({url})),match:async r=>m.get(url(r)),put:async(r,v)=>{m.set(url(r),v);},delete:async r=>m.delete(url(r))})};};
const jalan=async(url,isi)=>{const K={PACK_URL:url},t=isi&&toko(isi);new Function('K','THREE','caches',code)(K,null,t||undefined);await new Promise(r=>setTimeout(r,20));return {url:K.PACK_URL,isi:t&&Object.fromEntries(t.m)};};
assert.equal((await jalan(LAMA+'index.json')).url,BARU+'index.json');           // APK lama
assert.equal((await jalan(BARU+'index.json')).url,BARU+'index.json');           // APK baru
assert.equal((await jalan('http://127.0.0.1:8766/server/index.json')).url,'http://127.0.0.1:8766/server/index.json'); // uji di komputer
assert.equal((await jalan('')).url,'');
const r=await jalan(LAMA+'index.json',{[LAMA+'audio/id/a.mp3']:'A',[LAMA+'audio/ar/b.mp3']:'lama',[BARU+'audio/ar/b.mp3']:'baru','https://lain.test/c.mp3':'C'});
assert.deepEqual(r.isi,{[BARU+'audio/id/a.mp3']:'A',[BARU+'audio/ar/b.mp3']:'baru','https://lain.test/c.mp3':'C'});
assert(JSON.parse(fs.readFileSync(new URL('index.json',dir),'utf8')).files.includes('alamat.js'),'alamat.js belum ada di index.json');
console.log('ok: alamat.js');
