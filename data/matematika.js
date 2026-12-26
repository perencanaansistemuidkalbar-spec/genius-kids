/* Matematika kelas 1-6. Baris "g" menunjuk pembangkit soal di js/generator.js */
GK.add(String.raw`
# mt1a|mt|1|1|Bilangan sampai 20|Membilang, membandingkan, dan mengurutkan bilangan sampai 20
? Berapa jumlah jari di kedua tanganmu?
= Membilang|Tunjuk benda satu per satu sambil menyebut angkanya. Angka terakhir adalah jumlahnya.
= Membandingkan|Tanda > berarti lebih besar. Tanda < berarti lebih kecil. Contoh: 9 > 5.
= Mengurutkan|Urutan bilangan: 1, 2, 3, 4, 5, dan seterusnya. Semakin ke kanan semakin besar.
* Hitung anak tangga yang kamu naiki hari ini.
! Angka nol (0) berarti tidak ada benda.
x Jangan menghitung benda yang sama dua kali. Beri tanda saat menghitung.
r Hitung satu per satu, bandingkan, lalu urutkan.
g hitung 20
g banding 1 20
g urutBil 1 20
g sesudah 2 19
g uraian 1

# mt1b|mt|1|1|Penjumlahan sampai 20|Menjumlahkan dua bilangan dengan hasil sampai 20
? Kamu punya 2 kue, lalu diberi 3 lagi. Jadi berapa?
= Arti menjumlahkan|Menjumlahkan berarti menggabungkan. Tandanya +.
= Menghitung maju|Untuk 8 + 3, mulai dari 8 lalu hitung maju: 9, 10, 11.
= Membuat sepuluh|Untuk 9 + 4, ambil 1 dari 4 agar 9 menjadi 10. Sisanya 3, jadi 13.
* Jumlahkan sendok dan garpu di meja makan.
! Menukar urutan tidak mengubah hasil: 3 + 5 sama dengan 5 + 3.
x Saat menghitung maju, jangan ikut menghitung angka awalnya.
r Penjumlahan menggabungkan dua kelompok benda.
g tambah 1 20
g ceritaTambah 1 20
g lengkapi 15
g uraian 1

# mt1c|mt|1|1|Pengurangan sampai 20|Mengurangkan dua bilangan sampai 20
? Ada 5 balon, 2 meletus. Berapa yang tersisa?
= Arti mengurangi|Mengurangi berarti mengambil sebagian. Tandanya -.
= Menghitung mundur|Untuk 9 - 3, mulai dari 9 lalu mundur: 8, 7, 6.
= Mencari selisih|Selisih 8 dan 5 adalah 8 - 5 = 3.
* Hitung sisa kue setelah kamu makan satu.
! Penjumlahan bisa memeriksa pengurangan: 9 - 3 = 6 karena 6 + 3 = 9.
x 5 - 2 tidak sama dengan 2 - 5. Urutannya penting.
r Pengurangan mengambil sebagian atau mencari selisih.
g kurang 1 20
g ceritaKurang 1 20
g selisih 15
g tambah 1 20
g uraian 1

# mt1d|mt|1|2|Bangun datar dan pola|Mengenal bangun datar dan melanjutkan pola
? Bentuk apa yang kamu lihat pada jam dinding?
= Bangun datar|Segitiga punya 3 sisi. Persegi punya 4 sisi sama panjang. Lingkaran tidak punya sudut.
= Pola bentuk|Pola adalah susunan yang berulang. Cari bagian yang berulang.
= Pola bilangan|2, 4, 6, 8 bertambah dua setiap kali.
* Cari benda berbentuk lingkaran, persegi, dan segitiga di rumah.
! Lebah membuat sarang berbentuk segi enam.
x Persegi yang dimiringkan tetaplah persegi.
r Kenali bangun dari sisi dan sudutnya, dan temukan pola yang berulang.
g namaBangun
g sisiBangun
g polaBentuk
g polaTambah 3 6

# mt1e|mt|1|2|Panjang, berat, dan waktu|Membandingkan panjang dan berat serta mengenal waktu
? Mana yang lebih lama, menggosok gigi atau tidur malam?
= Panjang|Luruskan ujung dua benda, lalu lihat mana yang lebih panjang.
= Berat|Benda berat lebih sulit diangkat.
= Hari dan jam|Satu minggu ada 7 hari. Jarum pendek menunjukkan jam.
* Ukur panjang meja dengan jengkal tanganmu.
! Satu hari memiliki 24 jam.
x Benda besar tidak selalu berat. Balon besar tetapi ringan.
r Bandingkan panjang dan berat, dan baca jam dengan teliti.
g panjangLebih
g berat
g hari
g jam 1

# mt1f|mt|1|2|Bilangan sampai 100|Mengenal puluhan dan satuan sampai 100
? Bagaimana cara cepat menghitung 30 sedotan?
= Puluhan dan satuan|Ikat setiap 10 sedotan. 34 berarti 3 ikat dan 4 sedotan.
= Membandingkan|Lihat puluhannya dahulu. 52 lebih besar dari 48 karena 5 puluhan lebih banyak.
= Mengurutkan|Contoh dari kecil: 27, 35, 61, 80.
* Kelompokkan kancing sepuluh-sepuluh lalu hitung.
! Seratus adalah 10 kelompok sepuluh.
x 34 dan 43 berbeda karena letak angkanya berbeda.
r Bilangan dua angka terdiri atas puluhan dan satuan.
g puluhan
g banding 10 100
g urutBil 10 100
g sesudah 11 98
g uraian 1

# mt2a|mt|2|1|Nilai tempat sampai 100|Menentukan nilai tempat dan bentuk panjang bilangan
? Mengapa angka 5 pada 53 lebih besar nilainya daripada 5 pada 35?
= Nilai tempat|Pada 47, angka 4 bernilai 40 (puluhan) dan angka 7 bernilai 7 (satuan).
= Bentuk panjang|47 = 40 + 7.
= Membandingkan|Bandingkan puluhan, lalu satuan.
* Baca nomor rumah di jalanmu dan sebutkan puluhannya.
! Kita memakai sistem sepuluh karena cocok dengan sepuluh jari tangan.
x Angka 0 pada 40 tetap harus ditulis.
r Letak angka menentukan nilainya.
g nilaiTempat 2
g puluhan
g banding 10 100
g urutBil 10 100
g polaTambah 5 20
g uraian 2

# mt2b|mt|2|1|Penjumlahan dan pengurangan sampai 100|Menjumlahkan dan mengurangkan bilangan sampai 100
? Bagaimana menghitung 28 + 15 tanpa jari?
= Bersusun|Jumlahkan satuan dengan satuan, puluhan dengan puluhan.
= Menyimpan|28 + 15: 8 + 5 = 13, tulis 3 simpan 1. Lalu 2 + 1 + 1 = 4. Hasilnya 43.
= Meminjam|42 - 17: 2 tidak cukup dikurangi 7, pinjam 1 puluhan. 12 - 7 = 5 dan 3 - 1 = 2. Hasilnya 25.
* Jumlahkan halaman buku yang kamu baca dua hari ini.
! Kamu bisa memeriksa hasil pengurangan dengan penjumlahan.
x Jangan lupa menambahkan angka yang disimpan.
r Kerjakan dari satuan, lalu puluhan.
g tambah 20 100
g kurang 20 100
g ceritaTambah 20 100
g ceritaKurang 20 100
g uraian 2

# mt2c|mt|2|1|Mengenal uang|Mengenal nilai uang rupiah dan menghitung kembalian
? Apa yang bisa kamu beli dengan Rp5.000?
= Nilai uang|Ada uang logam Rp500 dan Rp1.000, serta uang kertas Rp1.000, Rp2.000, Rp5.000, dan seterusnya.
= Menjumlahkan uang|Dua lembar Rp2.000 sama dengan Rp4.000.
= Kembalian|Kembalian = uang yang dibayar - harga barang.
* Main toko-tokoan dengan uang mainan di rumah.
! Uang kertas rupiah memuat gambar pahlawan nasional.
x Banyaknya lembar uang belum tentu nilainya lebih besar.
r Jumlahkan nilainya, bukan banyak lembarnya.
g uang
g kembalian
g tambah 20 100

# mt2d|mt|2|2|Konsep perkalian|Memahami perkalian sebagai penjumlahan berulang
? Ada 3 piring berisi 2 kue. Berapa kue semuanya?
= Penjumlahan berulang|3 x 2 berarti 2 + 2 + 2 = 6.
= Kelompok sama banyak|Kalikan banyak kelompok dengan isi setiap kelompok.
= Pertukaran|3 x 4 hasilnya sama dengan 4 x 3.
* Hitung roda pada 4 sepeda: 4 x 2.
! Bilangan apa pun dikali 1 hasilnya bilangan itu sendiri.
x 3 x 4 bukan 3 + 4.
r Perkalian adalah penjumlahan berulang.
g kaliArti
g kali 5 10
g ceritaKali 5 9
g polaTambah 5 5
g uraian 2

# mt2e|mt|2|2|Konsep pembagian|Memahami pembagian sebagai pengurangan berulang dan membagi rata
? Bagaimana membagi 12 permen untuk 3 anak dengan adil?
= Membagi rata|12 permen untuk 3 anak: setiap anak mendapat 4. Ditulis 12 : 3 = 4.
= Pengurangan berulang|12 - 3 - 3 - 3 - 3 = 0. Ada 4 kali pengurangan.
= Hubungan dengan perkalian|3 x 4 = 12, maka 12 : 3 = 4.
= Setengah dan seperempat|Setengah berarti dibagi 2 sama besar. Seperempat berarti dibagi 4 sama besar.
* Bagi buah di rumah sama rata untuk keluarga.
! Bilangan dibagi 1 hasilnya tetap.
x Bagian yang tidak sama besar bukan setengah.
r Pembagian adalah kebalikan perkalian.
g bagi 5 10
g ceritaBagi 5 9
g separuh
g kali 5 10

# mt2f|mt|2|2|Waktu dan ukuran|Membaca jam dan mengenal satuan panjang
? Pukul berapa kamu bangun hari ini?
= Membaca jam|Jarum panjang di angka 12 berarti tepat. Di angka 6 berarti 30 menit.
= Lama waktu|Dari pukul 07.00 sampai 09.00 adalah 2 jam.
= Satuan panjang|1 meter = 100 sentimeter.
* Catat jam mulai dan selesai saat kamu bermain.
! Satu jam terdiri atas 60 menit.
x Jarum pendek menunjukkan jam, bukan menit.
r Baca jarum pendek dulu, lalu jarum panjang.
g jam 1
g lamaWaktu
g satuanPanjang 2
g hari
g uraian 2

# mt3a|mt|3|1|Bilangan sampai 1.000|Membaca, membandingkan, dan menguraikan bilangan sampai 1.000
? Berapa halaman buku paling tebal di rumahmu?
= Nilai tempat|Pada 526, angka 5 bernilai 500, 2 bernilai 20, dan 6 bernilai 6.
= Membandingkan|Bandingkan ratusan, puluhan, lalu satuan.
= Pola|125, 150, 175, 200 bertambah 25.
* Bandingkan jumlah halaman dua buku.
! 1.000 adalah 10 kelompok seratus.
x 608 dibaca enam ratus delapan. Angka 0 tidak dibaca, tetapi harus ditulis.
r Uraikan bilangan menurut nilai tempatnya.
g nilaiTempat 3
g banding 100 1000
g urutBil 100 1000
g sesudah 100 999
g polaTambah 25 100
g uraian 3

# mt3b|mt|3|1|Penjumlahan dan pengurangan sampai 1.000|Menyelesaikan operasi dan soal cerita sampai 1.000
? Bagaimana cara cepat menaksir 298 + 305?
= Menjumlahkan bersusun|Mulai dari satuan, puluhan, lalu ratusan. Simpan jika hasilnya 10 atau lebih.
= Mengurangkan bersusun|Pinjam dari tempat di sebelah kiri jika tidak cukup.
= Menaksir|298 + 305 kira-kira 300 + 300 = 600.
* Taksir jumlah belanja sebelum dihitung kasir.
! Menaksir membantu menemukan hasil yang tidak masuk akal.
x Luruskan satuan dengan satuan saat menulis bersusun.
r Hitung dengan rapi lalu periksa dengan taksiran.
g tambah 100 1000
g kurang 100 1000
g ceritaTambah 100 1000
g ceritaKurang 100 1000
g uraian 3

# mt3c|mt|3|1|Perkalian dan pembagian|Menguasai perkalian dan pembagian dasar sampai 100
? Bagaimana kamu mengingat 7 x 8?
= Fakta dasar|Gunakan fakta yang sudah hafal. 7 x 8 = 7 x 4 x 2 = 28 x 2 = 56.
= Pembagian|56 : 7 = 8 karena 7 x 8 = 56.
= Soal cerita|Kata "setiap" sering menandakan perkalian. Kata "dibagi rata" menandakan pembagian.
* Hitung kursi di ruang rapat: baris x kursi tiap baris.
! Hasil perkalian 9: jumlah angkanya selalu habis dibagi 9.
x Bilangan tidak dapat dibagi nol.
r Perkalian dan pembagian saling berkebalikan.
g kali 10 10
g bagi 10 10
g ceritaKali 9 10
g ceritaBagi 9 10
g uraian 2

# mt3d|mt|3|2|Pecahan dasar|Mengenal pecahan, pecahan senilai, dan membandingkannya
? Mana yang lebih besar, setengah pizza atau seperempat pizza?
= Arti pecahan|3/4 berarti 3 bagian dari 4 bagian sama besar. Angka atas pembilang, angka bawah penyebut.
= Pecahan senilai|1/2 = 2/4 = 4/8.
= Membandingkan|Penyebut sama: bandingkan pembilang. Pembilang sama: penyebut kecil lebih besar.
* Lipat kertas menjadi 2, 4, lalu 8 bagian.
! Kata "setengah" sama dengan pecahan 1/2.
x 1/8 lebih kecil dari 1/4 walaupun 8 lebih besar dari 4.
r Pecahan menunjukkan bagian yang sama besar.
g pecahanGambar
g pecahanSenilai
g pecahanBanding
g pecahanTambahSama

# mt3e|mt|3|2|Pengukuran dan keliling|Mengubah satuan ukur dan menghitung keliling
? Berapa langkah untuk mengelilingi lapangan sekolah?
= Satuan|1 km = 1.000 m, 1 m = 100 cm, 1 kg = 1.000 g, 1 jam = 60 menit.
= Keliling|Keliling adalah jumlah panjang semua sisi.
= Persegi dan persegi panjang|Keliling persegi = 4 x sisi. Keliling persegi panjang = 2 x (panjang + lebar).
* Ukur keliling meja belajarmu.
! Penggaris biasa memiliki garis kecil berjarak 1 milimeter.
x Samakan satuan sebelum menjumlahkan.
r Keliling dihitung dengan menjumlahkan semua sisi.
g satuanPanjang 3
g kelilingLuas k
g lamaWaktu
g jam 2
g ceritaKeliling

# mt3f|mt|3|2|Membaca data|Membaca tabel dan diagram batang sederhana
? Buah apa yang paling disukai teman sekelasmu?
= Mengumpulkan data|Tanyakan kepada teman lalu catat dengan turus.
= Diagram batang|Tinggi batang menunjukkan banyaknya data.
= Membandingkan data|Cari yang terbanyak, tersedikit, dan selisihnya.
* Catat warna baju keluargamu selama seminggu.
! Turus dikelompokkan lima-lima agar mudah dihitung.
x Perhatikan angka di sumbu tegak. Satu garis belum tentu bernilai satu.
r Diagram membantu kita membaca data dengan cepat.
g diagram 3
g tambah 20 100
g kurang 20 100

# mt4a|mt|4|1|Bilangan sampai 10.000|Melakukan operasi hitung dan pembulatan bilangan sampai 10.000
? Kapan kita cukup memakai angka perkiraan?
= Nilai tempat|Pada 7.253, angka 7 bernilai 7.000.
= Membulatkan|Ke ratusan terdekat: lihat angka puluhan. 5 atau lebih dibulatkan ke atas.
= Operasi|Gunakan cara bersusun dan periksa dengan taksiran.
* Bulatkan harga barang sebelum berbelanja.
! Titik pada 7.253 adalah pemisah ribuan dalam penulisan Indonesia.
x 3.050 ke ratusan terdekat adalah 3.100, bukan 3.000.
r Pahami nilai tempat, hitung, lalu taksir.
g nilaiTempat 4
g bulat
g tambah 1000 10000
g kurang 1000 10000
g kali 99 9
g urutBil 1000 10000

# mt4b|mt|4|1|Faktor dan kelipatan|Menentukan faktor, kelipatan, dan bilangan prima
? Dengan berapa cara 12 kursi dapat disusun berbaris rapi?
= Faktor|Faktor adalah bilangan yang membagi habis. Faktor 12: 1, 2, 3, 4, 6, 12.
= Kelipatan|Kelipatan 4: 4, 8, 12, 16, dan seterusnya.
= Bilangan prima|Bilangan prima hanya punya dua faktor: 1 dan dirinya sendiri.
* Susun 24 kelereng menjadi persegi panjang yang berbeda-beda.
! 2 adalah satu-satunya bilangan prima genap.
x Angka 1 bukan bilangan prima.
r Faktor membagi habis, kelipatan adalah hasil kali.
g faktor
g kelipatan
g prima
g bagi 12 12

# mt4c|mt|4|1|Pecahan dan desimal|Menghubungkan pecahan dan desimal serta menjumlahkan pecahan berpenyebut sama
? Mengapa 0,5 sama dengan setengah?
= Pecahan ke desimal|1/2 = 5/10 = 0,5. 1/4 = 25/100 = 0,25.
= Menjumlahkan|Jika penyebut sama, jumlahkan pembilangnya saja: 2/7 + 3/7 = 5/7.
= Senilai|Kalikan pembilang dan penyebut dengan bilangan yang sama.
* Lihat angka pada timbangan: 1,5 kg berarti satu setengah kilogram.
! Indonesia memakai koma untuk desimal, beberapa negara memakai titik.
x Penyebut tidak ikut dijumlahkan.
r Pecahan dan desimal adalah dua cara menulis nilai yang sama.
g desimalPecahan
g pecahanTambahSama
g pecahanSenilai
g pecahanBanding

# mt4d|mt|4|2|Keliling dan luas|Menghitung keliling dan luas persegi serta persegi panjang
? Berapa ubin yang diperlukan untuk menutup lantai kamarmu?
= Luas|Luas adalah besar daerah yang tertutup. Luas persegi panjang = panjang x lebar.
= Keliling|Keliling adalah panjang garis tepi.
= Memilih rumus|Memagari kebun memakai keliling. Mengecat dinding memakai luas.
* Hitung luas buku tulismu dengan penggaris.
! Dua bangun dengan keliling sama dapat memiliki luas berbeda.
x Satuan luas adalah cm persegi, bukan cm.
r Keliling mengukur tepi, luas mengukur daerah.
g kelilingLuas x
g kelilingLuas l
g ceritaKeliling
g uraian 4

# mt4e|mt|4|2|Sudut|Mengenal dan mengukur sudut
? Sudut apa yang terbentuk saat pintu dibuka sedikit?
= Sudut|Sudut terbentuk dari dua garis yang bertemu di satu titik.
= Jenis sudut|Lancip kurang dari 90 derajat, siku-siku 90, tumpul antara 90 dan 180, lurus 180.
= Busur derajat|Letakkan pusat busur di titik sudut lalu baca skalanya.
* Cari sudut siku-siku di sekitarmu: buku, jendela, meja.
! Satu putaran penuh adalah 360 derajat.
x Panjang garis tidak memengaruhi besar sudut.
r Kenali sudut dari besar bukaannya.
g sudut
g sudutJam
g sisiBangun
g namaBangun

# mt4f|mt|4|2|Tabel dan diagram|Menyajikan dan menafsirkan data dalam tabel dan diagram batang
? Data apa yang bisa kamu kumpulkan di kelas?
= Menyajikan data|Data mentah disusun ke tabel, lalu digambar menjadi diagram.
= Menafsirkan|Baca judul, label, dan skala sebelum menjawab.
= Menarik simpulan|Simpulan harus sesuai data, bukan tebakan.
* Catat suhu setiap pagi selama satu minggu.
! Diagram garis cocok untuk menunjukkan perubahan dari waktu ke waktu.
x Skala yang tidak mulai dari nol bisa membuat perbedaan tampak berlebihan.
r Baca data dengan teliti sebelum menyimpulkan.
g diagram 4
g diagram 5
g kurang 100 1000
g tambah 100 1000

# mt5a|mt|5|1|FPB dan KPK|Menentukan FPB dan KPK serta menerapkannya
? Dua lampu berkedip bersama, kapan mereka berkedip bersama lagi?
= FPB|Faktor Persekutuan Terbesar adalah pembagi terbesar yang sama. FPB 12 dan 18 adalah 6.
= KPK|Kelipatan Persekutuan Terkecil adalah kelipatan sama yang terkecil. KPK 4 dan 6 adalah 12.
= Kapan dipakai|FPB untuk membagi rata sebanyak mungkin. KPK untuk kejadian yang berulang bersama.
* Bagikan 12 kue dan 18 permen ke bungkusan yang sama isinya.
! FPB x KPK dua bilangan sama dengan hasil kali kedua bilangan itu.
x KPK tidak selalu hasil kali kedua bilangan.
r FPB untuk membagi, KPK untuk bertemu lagi.
g fpb
g kpk
g ceritaKpk
g ceritaFpb
g faktor

# mt5b|mt|5|1|Operasi pecahan|Menjumlahkan, mengurangkan, dan mengalikan pecahan
? Berapa 1/2 kue ditambah 1/3 kue?
= Menyamakan penyebut|1/2 + 1/3 = 3/6 + 2/6 = 5/6.
= Mengalikan|Pembilang kali pembilang, penyebut kali penyebut.
= Pecahan dari jumlah|2/3 dari 12 = 12 : 3 x 2 = 8.
* Gandakan resep kue yang memakai 3/4 gelas gula.
! Mengalikan dengan pecahan kurang dari 1 membuat hasilnya lebih kecil.
x 1/2 + 1/3 bukan 2/5.
r Samakan penyebut untuk menjumlah, langsung kalikan untuk perkalian.
g pecahanBeda
g pecahanKali
g pecahanDari
g pecahanSenilai

# mt5c|mt|5|1|Desimal dan persen|Menghitung dengan desimal dan persen
? Apa arti diskon 25% di toko?
= Desimal|Luruskan tanda koma saat menjumlah atau mengurang.
= Persen|Persen berarti per seratus. 25% = 25/100 = 1/4.
= Persen dari bilangan|20% dari 150 = 20/100 x 150 = 30.
* Cari label diskon dan hitung potongannya.
! Tanda % berasal dari ungkapan "per cento" yang berarti per seratus.
x 0,5 sama dengan 50%, bukan 5%.
r Persen, pecahan, dan desimal dapat saling diubah.
g desimalOp
g desimalKali
g persen
g persenPecahan
g diskon

# mt5d|mt|5|2|Perbandingan dan skala|Menggunakan perbandingan dan skala dalam masalah sehari-hari
? Bagaimana peta kecil bisa menggambarkan pulau yang besar?
= Perbandingan|6 : 9 disederhanakan menjadi 2 : 3.
= Perbandingan senilai|Jika harga 2 buku Rp8.000, harga 5 buku Rp20.000.
= Skala|Skala 1 : 100.000 berarti 1 cm di peta mewakili 1 km.
* Ukur jarak dua kota di peta lalu hitung jarak sebenarnya.
! 1 km = 100.000 cm.
x Urutan perbandingan penting. 2 : 3 berbeda dari 3 : 2.
r Cari nilai satu bagian, lalu kalikan.
g sederhanaRasio
g senilai
g skala
g rasio
g kecepatan

# mt5e|mt|5|2|Luas dan volume|Menghitung luas gabungan serta volume kubus dan balok
? Berapa liter air di bak mandimu?
= Luas segitiga|1/2 x alas x tinggi.
= Luas gabungan|Pecah menjadi bangun sederhana, lalu jumlahkan atau kurangkan.
= Volume|Kubus = rusuk x rusuk x rusuk. Balok = panjang x lebar x tinggi.
* Ukur kotak sepatu dan hitung volumenya.
! 1 liter sama dengan 1.000 cm kubik.
x Volume memakai satuan kubik, luas memakai satuan persegi.
r Luas menutup permukaan, volume mengisi ruang.
g luasSegitiga
g luasGabung
g volume
g volumeAir
g uraian 5

# mt5f|mt|5|2|Data dan rata-rata|Mengolah data dan menghitung rata-rata
? Apa arti "rata-rata tinggi badan di kelas"?
= Rata-rata|Jumlah semua data dibagi banyak data.
= Membaca data|Bandingkan data dengan rata-ratanya.
= Simpulan|Rata-rata tidak selalu muncul dalam data.
* Hitung rata-rata waktu belajarmu selama lima hari.
! Satu nilai yang sangat besar dapat menaikkan rata-rata.
x Data bernilai 0 tetap dihitung banyaknya.
r Rata-rata = jumlah data : banyak data.
g rerata
g diagram 5
g rerataHilang
g persen

# mt6a|mt|6|1|Operasi hitung campuran|Menyelesaikan operasi campuran dan soal multilangkah
? Mengapa 2 + 3 x 4 hasilnya 14, bukan 20?
= Urutan operasi|Kerjakan tanda kurung, lalu kali dan bagi dari kiri, lalu tambah dan kurang dari kiri.
= Soal multilangkah|Tulis yang diketahui, yang ditanya, rencana, hitung, dan periksa.
= Menaksir|Bandingkan hasil dengan taksiran.
* Hitung total belanja beberapa barang dan kembaliannya.
! Kalkulator sederhana kadang menghitung berurutan tanpa mendahulukan perkalian.
x Tidak selalu dikerjakan dari kiri. Perhatikan operasinya.
r Ikuti urutan operasi dan kerjakan langkah demi langkah.
g campuran
g multi
g ceritaKpk
g kecepatan
g uraian 6

# mt6b|mt|6|1|Perkalian dan pembagian pecahan|Mengalikan dan membagi pecahan
? Berapa gelas 1/4 liter dari 2 liter jus?
= Mengalikan|2/3 x 4/5 = 8/15.
= Membagi|Kalikan dengan kebalikannya. 2/3 : 4/5 = 2/3 x 5/4 = 10/12 = 5/6.
= Menyederhanakan|Bagi pembilang dan penyebut dengan FPB-nya.
* Hitung banyak botol kecil yang bisa diisi dari satu galon.
! Membagi dengan pecahan kurang dari 1 menghasilkan bilangan lebih besar.
x Yang dibalik hanya pecahan pembagi.
r Kali langsung, bagi dengan membalik pembagi.
g pecahanKali
g pecahanBagi
g pecahanBeda
g pecahanDari

# mt6c|mt|6|1|Rasio dan proporsi|Menyelesaikan masalah rasio, proporsi, dan skala
? Bagaimana menjaga rasa sirup tetap sama saat membuat lebih banyak?
= Rasio|Rasio membandingkan dua besaran, misalnya gula dan air 1 : 4.
= Proporsi|Dua rasio yang sama membentuk proporsi: 1 : 4 = 3 : 12.
= Jumlah dan selisih|Hitung nilai satu bagian dari jumlah atau selisihnya.
* Campur sirup dengan perbandingan tetap.
! Bendera Merah Putih memiliki perbandingan lebar dan panjang 2 : 3.
x Tambahkan kedua bagian rasio jika yang diketahui jumlahnya.
r Tentukan nilai satu bagian terlebih dahulu.
g rasio
g sederhanaRasio
g senilai
g skala
g kecepatan

# mt6d|mt|6|2|Bangun ruang dan koordinat|Mengenal sifat bangun ruang, volume, dan letak titik
? Berapa sisi pada kotak pasta gigi?
= Sifat bangun ruang|Kubus dan balok memiliki 6 sisi, 12 rusuk, dan 8 titik sudut.
= Volume|Volume gabungan dihitung dengan menjumlahkan volume bagiannya.
= Koordinat|Titik (3, 2) berarti 3 ke kanan dan 2 ke atas.
* Buka kotak bekas dan amati jaring-jaringnya.
! Kubus memiliki 11 bentuk jaring-jaring yang berbeda.
x Pada koordinat, angka pertama untuk arah mendatar.
r Kenali unsur bangun ruang dan baca koordinat dengan urut.
g sifatRuang
g volume
g volumeAir
g koordinat
g luasGabung
g uraian 5

# mt6e|mt|6|2|Rata-rata, median, dan modus|Mengolah data dengan ukuran pemusatan
? Nilai mana yang paling mewakili seluruh kelas?
= Rata-rata|Jumlah data dibagi banyak data.
= Median|Nilai tengah setelah data diurutkan.
= Modus|Nilai yang paling sering muncul.
* Cari modus ukuran sepatu di keluargamu.
! Penjual sepatu lebih membutuhkan modus daripada rata-rata.
x Urutkan data dahulu sebelum mencari median.
r Pilih ukuran yang paling sesuai dengan masalahnya.
g rerata
g modusMedian
g rerataHilang
g diagram 6

# mt6f|mt|6|2|Persen dalam kehidupan|Menyelesaikan masalah diskon, untung, dan persentase
? Lebih murah mana, diskon 20% atau potongan Rp20.000?
= Diskon|Potongan = persen x harga awal. Bayar = harga awal - potongan.
= Untung|Untung = harga jual - harga beli.
= Menabung|Persentase membantu membandingkan pertumbuhan tabungan.
* Bandingkan dua promo di brosur belanja.
! Diskon 50% + 20% bukan 70%, tetapi 60% dari harga awal.
x Persen selalu dihitung dari nilai tertentu. Tanyakan: persen dari apa?
r Hitung nilai persennya, lalu tambah atau kurangi.
g diskon
g untung
g persen
g persenPecahan
g multi
g uraian 6
`);
