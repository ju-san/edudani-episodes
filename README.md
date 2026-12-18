# Server episode (tanpa update APK)

Folder ini berisi paket episode yang diunduh aplikasi dari internet. Isinya **tidak** ikut masuk ke APK.

## Isi folder

- `index.json`: daftar paket dan nomor versinya.
- `unit2.js`: contoh paket berisi Unit 2 "Gemar Membaca" dengan Episode 4 "Ayo Membaca".

## Hosting yang dipakai

- Repo: https://github.com/ju-san/edudani-episodes (publik, branch `main`)
- GitHub Pages: https://ju-san.github.io/edudani-episodes/index.json
- Alamat ini sudah diisi di `K.PACK_URL` (`www/js/packs.js`). APK yang dibuild setelah ini otomatis mengecek episode baru.

## Menambah episode baru (tanpa APK baru)

1. Tulis episode di file paket, misalnya tambahkan ke `unit2.js` atau buat `unit3.js`. Formatnya sama dengan `www/js/episodes.js`:
   - `id` harus unik, misalnya `ep5`.
   - `unit` adalah id unit, misalnya `u2`.
   - `no` adalah nomor urut episode.
   - Helper tersedia di `K.kit`: `cast`, `stand`, `put`, `P` (benda), `m` (warna), `PI`, `V`.
   - `icon` diisi salah satu nama ikon di `www/img/ic`, misalnya `abc`, `search`, `star-badge`, atau `trophy`.
   - Teks dua bahasa: judul, `goal`, `how`, dan `blurb` ditulis sebagai `{id:'…', en:'…'}`. Teks di dalam `build()` ditulis dengan `L('teks Indonesia','English text')`. Contohnya ada di `unit2.js`.
2. Kalau ada file baru, tambahkan namanya ke `"files"` di `index.json`.
3. **Naikkan `"version"`** di `index.json`, misalnya dari 1 menjadi 2.
4. Unggah dari folder ini:
   ```
   git add -A
   git commit -m "Tambah episode 5"
   git push
   ```
   GitHub Pages memperbarui situs dalam sekitar 1 menit.

Aplikasi mengecek server setiap kali beranda dibuka, paling sering 30 menit sekali, atau saat tombol **Lainnya → Cek episode baru** ditekan. Episode yang sudah diunduh tersimpan di HP dan tetap bisa dimainkan tanpa internet.

## Catatan

- Episode dengan `id` sama dengan episode bawaan (`ep1`–`ep3`) akan menggantikannya. Cara ini bisa dipakai untuk memperbaiki episode bawaan.
- Unit dengan `id` sama (`u1`, `u2`, ...) akan menimpa judul dan warnanya.
- Peti hadiah otomatis muncul di tengah unit yang punya minimal 2 episode, dan piala muncul di akhir setiap unit.
- Kalau sebuah paket butuh fitur yang baru ada di APK baru, naikkan `K.APP_VER` di APK baru dan isi `"minApp"` di `index.json`. APK lama akan memberi tahu bahwa aplikasinya perlu diupdate.
- Isi paket dijalankan sebagai kode di dalam aplikasi. Simpan di hosting milikmu sendiri dan jangan beri orang lain akses untuk mengubahnya.
- Benda atau mekanik yang benar-benar baru (misalnya ruangan halaman sekolah) bisa ditulis di dalam paket memakai Three.js. Perubahan di sisi Android (izin, plugin, ikon) tetap butuh APK baru.

## Unit premium (berbayar)

Tambahkan `premium:true` pada unit, misalnya `{id:'u2', premium:true, ...}`. Unit itu terkunci sampai orang tua membeli produk `premium_semua_unit` lewat Google Play. Satu kali beli membuka semua unit premium, termasuk yang ditambahkan nanti. Hapus `premium:true` untuk menggratiskan unit lagi.

Catatan: file paket di repo ini bisa dibaca siapa saja. Kuncinya ada di aplikasi, jadi cukup untuk pemakaian biasa, tapi bukan perlindungan penuh dari orang yang sengaja membongkar aplikasi.

