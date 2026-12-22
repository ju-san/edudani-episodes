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
   Gerakan lain dibuat di gerakan.js sampai gerakan4.js. Tema baru cukup satu baris, misalnya  santai:['baca','dadah','kucing','lukis'],  */
themes:{
  olahraga:['futsal','badminton','berkuda','panah','tenis','renang','basket','padel',
    'voli','pingpong','golf','lompattali','skateboard','silat','lari','dumbel','boling','frisbee'],
  profesi:['koki','pemadam','laptop','petani','dokter','tukang',
    'polisi','guru','astronot','montir','kurir','arsitek','fotografer','penjahit','pedagang','dokterhewan'],
  sains:['roket','mikroskop','planet','kimia','baca','teropong',
    'magnet','gunungapi','listrik','pelangi','dna','fosil','satelit','cuaca','timbangan','globe'],
  negara:['indonesia','jepang','dadah','prancis','belanda','uea',
    'malaysia','singapura','turki','maroko','italia','jerman','cina','korea','kanada','india'],
  transportasi:['mobil','pesawat','otopet','perahu',
    'sepeda','motor','bus','kereta','truk','traktor','helikopter','balonudara','kapalselam','kapallaut'],
  hewan:['kucing','ayam','berkuda','kelinci','ikan',
    'sapi','domba','bebek','kurakura','burung','gajah','jerapah','unta','kupukupu','penguin'],
  ibadah:['mengaji','sedekah','doa','wudu',
    'salat','tasbih','masjid','bukapuasa','ketupat','lentera','kabah','zakat','sahur','sajadah'],
  lingkungan:['pohon','sampah','sapu','petani','lampu',
    'siram','panelsurya','kincir','keran','tasbelanja','sungai','panen','botol','rumahburung','kompos'],
  kreatif:['lukis','balok','robot','laptop','pesawatkertas',
    'origami','tanahliat','gunting','layang','puzzle','rajut','gelembung','pasir','menulis','batik'],
  petualangan:['kemah','pancing','daki','dayung','panah',
    'peta','senter','harta','jembatan','selam','panjat','binokular','flyingfox','airterjun','rakit'],
},

});
