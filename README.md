# Server episode (tanpa update APK)

Folder ini berisi paket episode yang diunduh aplikasi dari internet. Isinya **tidak** ikut masuk ke APK.

## Isi folder

- `index.json`: daftar paket dan nomor versinya.
- `unit2.js`: contoh paket berisi Unit 2 "Gemar Membaca" dengan Episode 4 "Ayo Membaca".
- `tempat.js`: lokasi di luar kelas yang bisa dipakai semua paket. Harus ditulis **sebelum** unit yang memakainya di `"files"`.
- `membaca.js`: Episode 5-8 untuk Unit 2 (`ep4b`-`ep4e`): mencocokkan judul dan daftar isi, menyusun cerita, teka-teki, serta berita dengan fakta dan pendapat.
- `unit3.js`: Unit 3 "Mandiri & Disiplin" (Episode 9-13, `id` tetap `ep5`-`ep9` supaya nilai pemain tidak hilang): perpustakaan, kantin, halaman sekolah, rumah, dan lapangan.
- `event.js`: event berjangka beserta hadiahnya di Lemari. Dites dengan `node test/event.mjs`.
- `test/teka.mjs`: memeriksa bahwa setiap teka-teki acak di `unit3.js` punya tepat satu jawaban. Jalankan dengan `node test/teka.mjs`. Tidak diunduh aplikasi.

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

## Memakai lokasi di luar kelas

Di awal `build(G,R)`, panggil salah satu lokasi. Ruang kelas dikosongkan dan diganti:

```js
const U=K.tempat.kantin(R); // atau perpus, halaman, rumah, lapangan
U.view(4.4,0.3,2.2);        // dekatkan kamera: setengah lebar adegan, geser (HP mendatar), geser (HP tegak)
const card=U.card('Petunjuk');   // kartu berisi petunjuk atau tombol
U.tag(benda,'Nama');        // label yang mengikuti benda
```

Daftar lengkap fungsinya ada di komentar paling atas `tempat.js`. Barang siap pakai ada di `K.tempat.items`, misalnya `bottle`, `umbrella`, `shirt`, dan `cone`.

## Menambah bacaan

Semua bacaan Episode 5-8 ada di bagian atas `membaca.js` (buku, cerita, teka-teki, kata, berita), ditulis sebagai `['Indonesia','English']`. Pada daftar jawaban, yang **pertama** adalah jawaban benar; urutannya diacak saat dimainkan. Setelah menambah bacaan, jalankan `node test/membaca.mjs`.

## Membuat event (tanpa APK baru)

Event ada di `event.js`. Salin blok yang ada di `events`, lalu ubah isinya:

| Isian | Arti |
|---|---|
| `id` | Nama unik, misalnya `ramadan2027`. Jangan memakai ulang `id` lama, karena pemain yang sudah selesai tidak akan bisa ikut lagi. |
| `start`, `end` | Hari pertama dan terakhir, `'2027-02-08'`. Mengikuti tanggal di HP pemain. |
| `title`, `text` | Judul dan penjelasan dalam enam bahasa: `id`, `en`, `ar`, `ja`, `ko`, `zh`. |
| `color`, `sky` | Warna kartu, dan dua warna latar halaman event. |
| `art` | Gambar SVG dengan rasio 5:3. Gambar ini sekaligus menjadi puzzle-nya. |
| `pieces` | Jumlah keping. Setiap episode yang selesai dengan minimal 1 bintang memberi 1 keping. |
| `reward` | `gems` (permata) dan `item` (`id` barang di `items`). |

Barang hadiah ditulis di `items` dengan `id`, `slot`, `icon`, `name`, dan `make(g,a)` yang membuat model 3D-nya. Barang ini tidak bisa dibeli. Barang event lama sebaiknya tetap dibiarkan di `items`, supaya pemain yang sudah mendapatkannya tetap bisa memakainya.

Setelah itu jalankan `node test/event.mjs`, naikkan `version` di `index.json`, lalu unggah.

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

