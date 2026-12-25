# Server episode (tanpa update APK)

Folder ini berisi paket episode yang diunduh aplikasi dari internet. Isinya **tidak** ikut masuk ke APK.

## Isi folder

- `index.json`: daftar paket dan nomor versinya.
- `alamat.js`: memindahkan HP yang memakai APK lama dari alamat GitHub Pages ke alamat Cloudflare Pages, termasuk rekaman suara yang sudah tersimpan. Dites dengan `node test/alamat.mjs`.
- `privasi.html` dan `hapus-akun.html`: halaman wajib untuk Google Play (https://edudani-episodes.pages.dev/privasi dan /hapus-akun). Jangan dihapus atau dipindah. Aslinya di `playstore/web`; ubah di sana, lalu salin ke sini.
- `_headers`: pengaturan Cloudflare Pages supaya aplikasi boleh mengambil file dari alamat ini.
- `unit2.js`: contoh paket berisi Unit 2 "Gemar Membaca" dengan Episode 4 "Ayo Membaca".
- `tempat.js`: lokasi di luar kelas yang bisa dipakai semua paket. Harus ditulis **sebelum** unit yang memakainya di `"files"`.
- `tempat2.js`: lokasi tambahan (`pantai`, `bawahLaut`, `peternakan`, `sawah`, `kemah`, `gunungapi`) dan pembantu `K.tempat.alat2`. Ditulis tepat sesudah `tempat.js`.
- `membaca.js`: Episode 5-6 untuk Unit 2 (`ep4b`, `ep4c`) dan Episode 136-137 untuk Bagian 2 Unit 1 (`u11`; `ep4d`, `ep4e`): mencocokkan judul dan daftar isi, menyusun cerita, teka-teki, serta berita dengan fakta dan pendapat.
- `unit3.js`: Unit 3 "Mandiri & Disiplin" (Episode 7-9) dan Episode 138-139 untuk Bagian 2 Unit 2 (`u12`). `id` tetap `ep5`-`ep9` supaya nilai pemain tidak hilang: perpustakaan, kantin, halaman sekolah, rumah, dan lapangan.
- `unit4.js`: Unit 4 "Petualangan Matematika" (Episode 10-12) dan Episode 140-141 untuk Bagian 2 Unit 3 (`u13`), `id` `mtk1`-`mtk5`: uang, pecahan, luas dan keliling, waktu, serta data. Mata uang Episode 10 mengikuti bahasa (Rp, $, 円, 원, 元, ريال), diatur di `K.hitung.MATA`. Soalnya dibuat acak oleh `K.hitung` dan dites dengan `node test/hitung.mjs`.
- `ipas.js`: Unit 5 "Jelajah IPAS" (Episode 13-15, `id` `ipa1`-`ipa3`): bagian tumbuhan dan fotosintesis, wujud zat, serta budaya Indonesia di peta raksasa. Episode 15 memakai negara sesuai bahasa aplikasi (lihat `negara.js`). Soalnya dipilih acak oleh `K.ipas` dan dites dengan `node test/ipas.mjs`.
- `negara.js`: peta, rumah adat, dan soal Episode 15 untuk bahasa lain: Inggris → Amerika Serikat, Jepang, Korea → Korea Selatan, Mandarin → Cina, Arab → Arab Saudi. Bahasa Indonesia tetap memakai peta Indonesia di `ipas.js`. Ditulis **sesudah** `ipas.js` di `"files"`. Cara menambah negara ada di komentar paling atas filenya.
- `mandiri.js`: Unit 6 "Mandiri di Rumah" (Episode 16-18, `id` `rmh1`-`rmh3`): dapur aman dan gizi seimbang, hemat energi, serta cucian keluarga. Soalnya dipilih acak oleh `K.mandiri` dan dites dengan `node test/mandiri.mjs`.
- `inggris.js`: Unit 7 "Petualangan Bahasa Inggris" (Episode 19-21, `id` `ing1`-`ing3`): pasar, arah dan letak gedung di kota, serta teman baru di taman. Kata yang dipelajari selalu tampil dan diucapkan dalam bahasa Inggris, apa pun bahasa aplikasinya; daftar ucapannya ada di `saysEn` tiap episode. Soalnya dipilih acak oleh `K.inggris` dan dites dengan `node test/inggris.mjs`.
- `logika.js`: Unit 8 "Logika & Coding" (Episode 22-24, `id` `kod1`-`kod3`): menyusun perintah robot, pola dan aturan JIKA, serta teka-teki logika. Datanya di `K.logika`, dites dengan `node test/logika.mjs`.
- `bumi.js`: Unit 9 "Bumi & Antariksa" (Episode 25-27, `id` `bum1`-`bum3`): siang-malam dan planet, air dan cuaca, serta misi ke Bulan. Datanya di `K.bumi`, dites dengan `node test/bumi.mjs`.
- `ruang.js`: Unit 10 "Bangun Ruang & Sudut" (Episode 28-30, `id` `rua1`-`rua3`): bangun ruang, jaring-jaring dan volume, serta sudut. Datanya di `K.ruang`, dites dengan `node test/ruang.mjs`.
- `gaya.js`: Unit 11 "Gaya, Cahaya & Bunyi" (`u14`, Episode 31-33, `id` `gay1`-`gay3`): magnet dan gesekan, cahaya dan bayangan, serta bunyi. Tidak memakai musik atau alat musik. Datanya di `K.gaya`, dites dengan `node test/gaya.mjs`.
- `hewan.js`: Unit 12 "Dunia Hewan" (`u15`, Episode 34-36, `id` `hew1`-`hew3`): rantai makanan, metamorfosis, dan habitat. Model hewannya tanpa wajah. Datanya di `K.hewan`, dites dengan `node test/hewan.mjs`.
- `tubuh.js`: Unit 13 "Tubuh Sehat" (`u16`, Episode 37-39, `id` `tub1`-`tub3`): organ dan pancaindra, pemanasan dan kebersihan, serta pertolongan pertama. Datanya di `K.tubuh`, dites dengan `node test/tubuh.mjs`.
- `uang.js`: Unit 14 "Pintar Mengelola Uang" (`u17`, Episode 40-42, `id` `uan1`-`uan3`): kebutuhan dan keinginan, warung jus, serta menabung dan berbagi. Harga memakai "koin", jadi sama untuk semua negara. Datanya di `K.uang`, dites dengan `node test/uang.mjs`.
- `dunia.js`: Unit 15 "Jelajah Dunia" (`u18`, Episode 43-45, `id` `dun1`-`dun3`): kompas dan peta harta, benua dan samudra, serta tempat terkenal, beda waktu, dan skala. Peta hanya menggambar benua, tanpa batas negara. Datanya di `K.dunia`, dites dengan `node test/dunia.mjs`.
- `listrik.js`: Unit 16 "Energi & Mesin" (`u19`, Episode 46-48, `id` `ene1`-`ene3`): rangkaian listrik, sumber energi, dan mesin sederhana. Datanya di `K.listrik`, dites dengan `node test/listrik.mjs`.
- `adab.js`: Unit 17 "Adab & Akhlak" (`u20`, Episode 49-51, `id` `adb1`-`adb3`): adab dan ucapan baik, jujur dan amanah, serta menolong dan berteman. Tulisan Arab pendeknya hanya tampil di kartu (`K.adab.ARAB`), tidak di lantai atau di benda yang diketuk. Datanya di `K.adab`, dites dengan `node test/adab.mjs`.
- `alam.js`: Unit 18 "Lingkungan & Alam" (`u21`, Episode 52-54, `id` `alm1`-`alm3`): tiga jenis sampah dan 3R, saringan air dan teka-teki menanam pohon, serta siaga bencana. Datanya di `K.alam`, dites dengan `node test/alam.mjs`.
- `digital.js`: Unit 19 "Aman di Dunia Digital" (`u22`, Episode 55-57, `id` `dig1`-`dig3`): data pribadi dan kata sandi, foto editan dan hoaks, serta waktu layar. Datanya di `K.digital`, dites dengan `node test/digital.mjs`.
- `kali.js`: Unit 20 "Matematika Lanjutan" (`u23`, Episode 58-60, `id` `mlj1`-`mlj3`): perkalian dan pembagian, desimal dan persen, serta kelipatan dan faktor (KPK dan FPB). Datanya di `K.lanjut`, dites dengan `node test/kali.mjs`.
- `penemu.js`: Unit 21 "Penemu & Penemuan" (`u24`, Episode 61-63, `id` `pnm1`-`pnm3`): garis waktu penemuan dan ide dari alam, tokoh dan karyanya, serta bengkel penemu. Tokoh hanya ditampilkan lewat karyanya, tanpa gambar orang. Datanya di `K.penemu`, dites dengan `node test/penemu.mjs`.
- `jalan.js`: Unit 22 "Aman di Jalan" (`u25`, Episode 64-66, `id` `jln1`-`jln3`): menyeberang dan rambu, berkendara dengan aman, serta angkutan umum dan jadwal. Tidak bergantung pada jalur kiri atau kanan. Datanya di `K.jalan`, dites dengan `node test/jalan.mjs`.
- `olahraga.js`: Unit 23 "Olahraga & Sportivitas" (`u26`, Episode 67-69, `id` `olr1`-`olr3`): alat dan aturan olahraga, panahan dan skor, serta sikap sportif. Datanya di `K.olah`, dites dengan `node test/olahraga.mjs`.
- `ibadah.js`: Unit 24 "Ibadah Harian" (`u27`, Episode 70-72, `id` `ibd1`-`ibd3`): wudu, salat lima waktu, serta puasa dan sedekah. Hanya hal yang sama di semua mazhab; mintalah ustaz memeriksa kalau teksnya diubah. Datanya di `K.ibadah`, dites dengan `node test/ibadah.mjs`.
- `tumbuhan.js`: Unit 25 "Dunia Tumbuhan" (`u28`, Episode 73-75, `id` `tbh1`-`tbh3`): bagian yang kita makan dan akar, fotosintesis dan percobaan yang adil, serta penyerbukan dan perjalanan biji. Datanya di `K.tumbuh`, dites dengan `node test/tumbuhan.mjs`.
- `ukur.js`: Unit 26 "Ukur & Peluang" (`u29`, Episode 76-78, `id` `ukr1`-`ukr3`): penggaris, timbangan, dan gelas ukur, tangga satuan, serta grafik gambar dan peluang. Peluang hanya memakai kelereng di mangkuk, tanpa dadu atau kartu. Datanya di `K.ukur`, dites dengan `node test/ukur.mjs`.
- `profesi.js`: Unit 27 "Profesi & Cita-cita" (`u30`, Episode 79-81, `id` `prf1`-`prf3`): ahli dan alat kerjanya, membangun kota kecil, serta tangga cita-cita. Pekerjaan ditampilkan lewat alatnya, tanpa gambar orang. Datanya di `K.profesi`, dites dengan `node test/profesi.mjs`.
- `inggris2.js`: Unit 28 "Bahasa Inggris Lanjutan" (`u31`, Episode 82-84, `id` `inl1`-`inl3`): kegiatan sehari-hari, jam dan jadwal, serta kalimat dan obrolan. Memakai pembantu dari `inggris.js` (`K.inggris.bicara`), jadi harus ditulis sesudahnya di `index.json`. Datanya di `K.inggris2`, dites dengan `node test/inggris2.mjs`.
- `laut.js`: Unit 29 "Pantai & Bawah Laut" (`u32`, Episode 85-87, `id` `lau1`-`lau3`): penghuni terumbu karang, pasang surut dan ombak, serta menjaga laut. Datanya di `K.laut`, dites dengan `node test/laut.mjs`.
- `desa.js`: Unit 30 "Peternakan & Desa" (`u33`, Episode 88-90, `id` `des1`-`des3`): merawat ternak, dari sawah ke piring, serta hitungan panen. Datanya di `K.desa`, dites dengan `node test/desa.mjs`.
- `gunung.js`: Unit 31 "Berkemah di Gunung" (`u34`, Episode 91-93, `id` `kem1`-`kem3`): persiapan, arah, dan simpul; gunung api; sandi senter dan rasi bintang. Datanya di `K.gunung`, dites dengan `node test/gunung.mjs`.
- `tempat3.js`: lokasi tambahan `dapurResto`, `bandara`, `kabin`, `landasan`, `kantorDetektif`, serta model `K.tempat.pesawat`. Harus ditulis sesudah `tempat2.js` di `index.json`.
- `koki.js`: Unit 32 "Koki Cilik" (`u35`, Episode 94-96, `id` `kok1`-`kok3`): alat, takaran, dan resep; gizi, label, dan dapur bersih; masakan dunia dan sains di dapur. Semua makanannya halal. Datanya di `K.koki`, dites dengan `node test/koki.mjs`.
- `bandara.js`: Unit 33 "Bandara & Penerbangan" (`u36`, Episode 97-99, `id` `ban1`-`ban3`): tiket dan kursi; berat tas, jam tiba, dan keselamatan; bagian pesawat dan empat gaya. Datanya di `K.terbang`, dites dengan `node test/bandara.mjs`.
- `detektif.js`: Unit 34 "Kantor Detektif" (`u37`, Episode 100-102, `id` `det1`-`det3`): kode rahasia dan brankas; sidik jari, jejak, dan bukti; logika. Tidak ada orang yang dicurigai. Datanya di `K.detektif`, dites dengan `node test/detektif.mjs`.
- `tempat4.js`: lokasi tambahan `labSains`, `stasiun`, `gerbong`, `proyek`, `jembatan`, `penerbit`, serta model `K.tempat.kereta`. Harus ditulis sesudah `tempat3.js` di `index.json`.
- `tempat5.js`: lokasi tambahan `klinik`, `pelabuhan`, `dek`, `pabrik`, `rumahKaca`, serta model `K.tempat.kapal`, `petikemas`, `suar`, `daur`, dan `selada`. Harus ditulis sesudah `tempat4.js` di `index.json`.
- `tempat6.js`: lokasi tambahan `pasarPagi`, `toko`, `bengkelRobot`, `posCuaca`, serta model `K.tempat.gir`, `girCocok`, `robot`, `lengan`, `anemo`, `baling`, `sangkar`, `takar`, `buah`, `barang`, dan `mesinKasir`. Harus ditulis sesudah `tempat5.js` di `index.json`.
- `sains.js`: Unit 35 "Laboratorium Sains" (`u38`, Episode 103-105, `id` `sai1`-`sai3`): alat lab dan zat yang larut; memisahkan campuran dan lapisan cairan; termometer dan data percobaan. Datanya di `K.sains`, dites dengan `node test/sains.mjs`.
- `kereta.js`: Unit 36 "Stasiun & Kereta" (`u39`, Episode 106-108, `id` `krt1`-`krt3`): aman di peron, papan jadwal, dan pola angka; jarak, kecepatan, rute, dan pecahan kursi; arah rel, muatan, dan rel tunggal. Datanya di `K.kereta`, dites dengan `node test/kereta.mjs`.
- `arsitek.js`: Unit 37 "Arsitek & Jembatan" (`u40`, Episode 109-111, `id` `ars1`-`ars3`): simetri, denah berskala, dan tampak bangunan; bentuk yang kuat dan jumlah blok; jenis jembatan, rangka, dan batas beban. Datanya di `K.arsitek`, dites dengan `node test/arsitek.mjs`.
- `penulis.js`: Unit 38 "Penulis Cilik" (`u41`, Episode 112-114, `id` `tul1`-`tul3`): lawan kata, persamaan kata, dan jenis kata; tanda baca, kata sambung, dan kalimat sumbang; membuat buku, bagian surat, dan judul paragraf. Datanya di `K.penulis`, dites dengan `node test/penulis.mjs`.
- `klinik.js`: Unit 39 "Klinik Hewan" (`u42`, Episode 115-117, `id` `kli1`-`kli3`): menyayangi hewan, alat dokter, dan timbangan; suhu tubuh, takaran makanan, dan detak jantung; jadwal periksa, teka-teki kandang, dan kelompok hewan. Datanya di `K.klinik`, dites dengan `node test/klinik.mjs`.
- `pelabuhan.js`: Unit 40 "Pelabuhan & Kapal" (`u43`, Episode 118-120, `id` `plb1`-`plb3`): benda terapung, rahasia kapal, dan muatan seimbang; urutan muat, jumlah peti kemas, dan koordinat; keselamatan di laut, mercusuar, dan haluan. Datanya di `K.pelabuhan`, dites dengan `node test/pelabuhan.mjs`.
- `pabrik.js`: Unit 41 "Pabrik Daur Ulang" (`u44`, Episode 121-123, `id` `pbr1`-`pbr3`): memilah bahan, cara memisahkan, dan membuat kertas; mesin angka, pemeriksaan produk, dan hasil per menit; diagram batang, teka-teki pipa, dan kebiasaan bijak. Datanya di `K.pabrik`, dites dengan `node test/pabrik.mjs`.
- `rumahkaca.js`: Unit 42 "Rumah Kaca Pintar" (`u45`, Episode 124-126, `id` `rkc1`-`rkc3`): hidroponik, sensor, dan nutrisi; aturan JIKA-MAKA, grafik suhu, dan jadwal pompa; pecahan lahan, pertumbuhan, dan urutan panen. Datanya di `K.rumahkaca`, dites dengan `node test/rumahkaca.mjs`.
- `pasar.js`: Unit 43 "Pasar & Toko Cilik" (`u46`, Episode 127-129, `id` `psr1`-`psr3`): belanja tepat, berat dan harga, adab di pasar; kode batang, nota, dan pembayaran; masa jual barang, stok, dan teka-teki rak. Harga memakai "koin". Datanya di `K.belanja`, dites dengan `node test/pasar.mjs`.
- `robot.js`: Unit 44 "Bengkel Robot" (`u47`, Episode 130-132, `id` `rbt1`-`rbt3`): bagian robot, arah putaran gir, dan langkah merakit; hitungan gerak, teka-teki susun kotak, dan keselamatan bengkel; bilangan biner, program, dan aturan JIKA - KALAU TIDAK. Datanya di `K.robotik`, dites dengan `node test/robot.mjs`.
- `cuaca.js`: Unit 45 "Pos Cuaca" (`u48`, Episode 133-135, `id` `cua1`-`cua3`): alat cuaca, jenis awan, dan arah angin; peta cuaca, suhu di bawah nol, dan curah hujan; jarak petir, kekuatan angin, dan prakiraan cuaca. Datanya di `K.cuaca`, dites dengan `node test/cuaca.mjs`.
- Materi Unit 8-45 tidak terikat pada satu negara, jadi sama untuk semua bahasa.
- `bagian2.js`: unit Bagian 2 (materi sama, level lebih tinggi): `u11` "Jago Membaca", `u12` "Makin Mandiri", `u13` "Jago Matematika". Hanya berisi daftar unit; episodenya ada di file lain. Di aplikasi nomornya dihitung ulang per bagian, jadi `u11` tampil sebagai "Bagian 2 · Unit 1".
- `tema.js`: jadwal bulanan dan daftar tema maskot di halaman Belajar. Dites dengan `node test/tema.mjs`.
- `gerakan.js`, `gerakan2.js`, `gerakan3.js`, `gerakan4.js`: model 3D dan pose untuk tema di `tema.js`. Urutannya di `index.json` harus seperti ini, karena berkas berikutnya memakai alat bantu dari berkas sebelumnya. Tidak perlu dibuka untuk mengganti jadwal.
- `event.js`: event berjangka beserta hadiahnya di Lemari. Dites dengan `node test/event.mjs`.
- `test/teka.mjs`: memeriksa bahwa setiap teka-teki acak di `unit3.js` punya tepat satu jawaban. Jalankan dengan `node test/teka.mjs`. Tidak diunduh aplikasi.

## Susunan bagian dan unit

- Setiap unit berisi **paling banyak 3 episode** supaya anak tidak bosan. Tes `membaca.mjs` gagal kalau lebih.
- Episode berikutnya dengan materi yang sama masuk ke unit di bagian berikutnya. Tulis `part:2` (atau `part:3`) pada unitnya. Tanpa `part`, unit masuk Bagian 1.
- Episode dibuka berurutan. `id` episode jangan diubah, karena nilai pemain disimpan dengan `id` itu; `no` boleh berubah.

## Hosting yang dipakai

- Repo: https://github.com/ju-san/edudani-episodes (publik, branch `main`)
- Cloudflare Pages (proyek `edudani-episodes`, terbit otomatis setiap `git push` ke `main`): https://edudani-episodes.pages.dev/index.json
- GitHub Pages (alamat lama, masih dipakai APK 1.20 ke bawah sampai menerima `alamat.js`): https://ju-san.github.io/edudani-episodes/index.json
- Alamat Cloudflare sudah diisi di `K.PACK_URL` (`www/js/packs.js`). APK yang dibuild setelah ini otomatis mengecek episode baru.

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
   Cloudflare Pages dan GitHub Pages memperbarui situs dalam sekitar 1 menit.

Aplikasi mengecek server setiap kali beranda dibuka, paling sering 30 menit sekali, atau saat tombol **Lainnya → Cek episode baru** ditekan. Episode yang sudah diunduh tersimpan di HP dan tetap bisa dimainkan tanpa internet.

## Memakai lokasi di luar kelas

Di awal `build(G,R)`, panggil salah satu lokasi. Ruang kelas dikosongkan dan diganti:

```js
const U=K.tempat.kantin(R); // atau perpus, halaman, rumah, lapangan, koperasi, kebun, lab, dapur, keluarga, jemuran, pasar, kota, taman
U.view(4.4,0.3,2.2);        // dekatkan kamera: setengah lebar adegan, geser (HP mendatar), geser (HP tegak)
const card=U.card('Petunjuk');   // kartu berisi petunjuk atau tombol
U.tag(benda,'Nama');        // label yang mengikuti benda
```

Daftar lengkap fungsinya ada di komentar paling atas `tempat.js`. Barang siap pakai ada di `K.tempat.items`, misalnya `bottle`, `umbrella`, `shirt`, dan `cone`.

## Menambah bacaan

Semua bacaan Episode 5, 6, 136, dan 137 ada di bagian atas `membaca.js` (buku, cerita, teka-teki, kata, berita), ditulis sebagai `['Indonesia','English']`. Pada daftar jawaban, yang **pertama** adalah jawaban benar; urutannya diacak saat dimainkan. Setelah menambah bacaan, jalankan `node test/membaca.mjs`.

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

## Tema gerakan maskot (tanpa APK baru)

Maskot di samping jalur episode bisa memakai tema yang berbeda tiap bulan. Jadwal dan daftar temanya ada di `tema.js`, sebuah berkas pendek. Butuh EduSmart 1.34 atau lebih baru; aplikasi lama tetap memakai gerakan bawaan.

**Mulai EduSmart 1.35, superadmin bisa mengatur ini langsung dari HP:** Peringkat → Semua pengguna → Pengaturan aplikasi. Selama pengaturan itu tersimpan, jadwal, koreksi Hijriah, dan isi tema yang diubah di sana mengalahkan `tema.js`. Tekan "Pakai jadwal dari GitHub" di halaman itu supaya `tema.js` berlaku lagi. Model 3D baru tetap ditambahkan lewat GitHub.

**Mengganti jadwal**, langsung dari halaman GitHub:

1. Buka `tema.js`, klik ikon pensil, lalu ubah bagian `JADWAL`. `'01'` sampai `'12'` berlaku setiap tahun. Nama bulan Hijriah, misalnya `'ramadan'`, tanggalnya dicari sendiri setiap tahun dan mengalahkan bulan Masehi. `'2027-03'` hanya untuk Maret 2027 dan mengalahkan semuanya. Bulan yang dihapus memakai gerakan campuran bawaan.
2. Klik **Commit changes**.
3. Buka `index.json`, naikkan `version` satu angka, lalu **Commit changes** lagi. Tanpa langkah ini, HP tidak mengunduh perubahannya.

HP memeriksa versi baru saat aplikasi dibuka. Kalau isi berkas salah tulis, aplikasi tetap memakai versi sebelumnya. Pergantian bulan mengikuti tanggal di HP dan tidak perlu diunggah lagi.

| Tema | Gerakan |
|---|---|
| `olahraga` | futsal, badminton, berkuda, panah, tenis, renang, basket, padel, voli, pingpong, golf, lompattali, skateboard, silat, lari, dumbel, boling, frisbee |
| `profesi` | koki, pemadam, laptop, petani, dokter, tukang, polisi, guru, astronot, montir, kurir, arsitek, fotografer, penjahit, pedagang, dokterhewan |
| `sains` | roket, mikroskop, planet, kimia, baca, teropong, magnet, gunungapi, listrik, pelangi, dna, fosil, satelit, cuaca, timbangan, globe |
| `negara` | indonesia, jepang, dadah, prancis, belanda, uea, malaysia, singapura, turki, maroko, italia, jerman, cina, korea, kanada, india |
| `transportasi` | mobil, pesawat, otopet, perahu, sepeda, motor, bus, kereta, truk, traktor, helikopter, balonudara, kapalselam, kapallaut |
| `hewan` | kucing, ayam, berkuda, kelinci, ikan, sapi, domba, bebek, kurakura, burung, gajah, jerapah, unta, kupukupu, penguin |
| `ibadah` | mengaji, sedekah, doa, wudu, salat, tasbih, masjid, bukapuasa, ketupat, lentera, kabah, zakat, sahur, sajadah |
| `lingkungan` | pohon, sampah, sapu, petani, lampu, siram, panelsurya, kincir, keran, tasbelanja, sungai, panen, botol, rumahburung, kompos |
| `kreatif` | lukis, balok, robot, laptop, pesawatkertas, origami, tanahliat, gunting, layang, puzzle, rajut, gelembung, pasir, menulis, batik |
| `petualangan` | kemah, pancing, daki, dayung, panah, peta, senter, harta, jembatan, selam, panjat, binokular, flyingfox, airterjun, rakit |

Tema `ibadah` menyala otomatis selama Ramadan (`'ramadan':'ibadah'`), dari 1 Ramadan sampai hari terakhirnya. Setelah itu tema bulan Masehi dipakai lagi. Bulan yang bisa ditulis: `muharram`, `safar`, `rabiulawal`, `rabiulakhir`, `jumadilawal`, `jumadilakhir`, `rajab`, `syaban`, `ramadan`, `syawal`, `zulkaidah`, `zulhijah`.

Tanggalnya mengikuti kalender Umm al-Qura di HP. Kalau sidang isbat menetapkan tanggal yang berbeda, ubah `hijriShift` di `tema.js`: `-1` berarti mulai sehari lebih lambat, `1` sehari lebih cepat. Koreksi ini juga berlaku untuk animasi dan kartu ucapan di beranda. Kembalikan ke `0` setelah bulan itu selesai.

**Membuat tema baru** dari gerakan yang sudah ada: tambahkan satu baris di bagian `TEMA`, misalnya `santai:['baca','dadah','peace','berkuda']`, lalu pakai namanya di `JADWAL`.

**Membuat gerakan baru** perlu menulis model 3D dan posenya di `gerakan4.js` (atau berkas baru sesudahnya). Formatnya dijelaskan di `gerakan.js`. Setelah itu jalankan `node test/tema.mjs`.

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

