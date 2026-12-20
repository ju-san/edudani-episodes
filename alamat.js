/* Pindah alamat server episode: GitHub Pages -> Cloudflare Pages.
   Paket yang tersimpan dijalankan setiap aplikasi dibuka, sebelum aplikasi mengecek episode baru. Jadi HP yang sudah
   menerima file ini langsung mengecek ke alamat baru, tanpa APK baru. Jangan dihapus dari index.json selama masih ada
   APK lama (1.20 ke bawah) yang dipakai. Dites dengan node test/alamat.mjs */
(function(){
const LAMA='https://ju-san.github.io/edudani-episodes/',BARU='https://edudani-episodes.pages.dev/';
if(String(K.PACK_URL).startsWith(LAMA))K.PACK_URL=BARU+'index.json';
// rekaman suara yang sudah diunduh disimpan menurut alamatnya: pindahkan, supaya tidak diunduh ulang dan tetap ada saat offline
if(typeof caches==='undefined')return;
(async()=>{
  const c=await caches.open('edudani-voice-v1');
  for(const r of await c.keys()){
    if(!r.url.startsWith(LAMA))continue;
    const u=BARU+r.url.slice(LAMA.length),isi=await c.match(r);
    if(isi&&!(await c.match(u)))await c.put(u,isi);
    await c.delete(r);
  }
})().catch(e=>console.warn('pindah suara',e));
})();
