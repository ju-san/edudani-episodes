/* TEMA MASKOT di halaman Belajar, berbeda tiap bulan (EduSmart 1.34 atau lebih baru; aplikasi lama mengabaikan berkas ini).
   Cara mengganti: ubah JADWAL di bawah, simpan, lalu naikkan "version" di index.json. Penjelasan: README.md, "Tema gerakan maskot". */
K.addPack({

/* ===== JADWAL: bulan -> tema =====
   '01' sampai '12' : bulan Masehi, berlaku setiap tahun.
   'ramadan'        : bulan Hijriah, tanggalnya dicari sendiri setiap tahun dan mengalahkan bulan Masehi. Nama yang bisa dipakai:
                      muharram, safar, rabiulawal, rabiulakhir, jumadilawal, jumadilakhir, rajab, syaban, ramadan, syawal, zulkaidah, zulhijah
   '2027-02'        : hanya Februari 2027, mengalahkan semuanya.
   Bulan yang tidak ditulis memakai gerakan campuran bawaan aplikasi. */
schedule:{
  '01':'profesi',
  '02':'sains',
  '03':'negara',
  '04':'lingkungan',
  '05':'kreatif',
  '06':'petualangan',
  '07':'transportasi',
  '08':'olahraga',
  '09':'hewan',
  '10':'sains',
  '11':'profesi',
  '12':'olahraga',

  'ramadan':'ibadah',
},

/* Koreksi tanggal Hijriah kalau hasil sidang isbat berbeda dari kalender HP (Umm al-Qura).
   -1 = Ramadan mulai sehari lebih lambat, 1 = sehari lebih cepat, 0 = sama. Berlaku juga untuk animasi dan kartu ucapan. */
hijriShift:0,

/* ===== TEMA: nama -> daftar gerakan =====
   Bawaan aplikasi: dadah, futsal, baca, badminton, peace, berkuda, laptop, panah, tenis, renang, basket, padel.
   Gerakan lain dibuat di gerakan.js. Tema baru cukup satu baris, misalnya  santai:['baca','dadah','kucing','lukis'],  */
themes:{
  olahraga:['futsal','badminton','berkuda','panah','tenis','renang','basket','padel'],
  profesi:['koki','pemadam','laptop','petani','dokter','tukang'],
  sains:['roket','mikroskop','planet','kimia','baca','teropong'],
  negara:['indonesia','jepang','dadah','prancis','belanda','uea'],
  transportasi:['mobil','pesawat','otopet','perahu'],
  hewan:['kucing','ayam','berkuda','kelinci','ikan'],
  ibadah:['mengaji','sedekah','doa','wudu'],
  lingkungan:['pohon','sampah','sapu','petani','lampu'],
  kreatif:['lukis','balok','robot','laptop','pesawatkertas'],
  petualangan:['kemah','pancing','daki','dayung','panah'],
},

});
