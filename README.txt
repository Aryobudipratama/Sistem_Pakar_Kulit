SISTEM PAKAR KONDISI KULIT - CERTAINTY FACTOR (VERSI TANPA SERVER)
==================================================================

Cukup KLIK DUA KALI  index.html  -> terbuka di browser (Chrome/Edge/Firefox/Safari).
Tidak perlu XAMPP, PHP, MySQL, atau internet.

Teknologi: HTML + CSS + JavaScript (tanpa framework, tanpa instalasi).

Fitur :
1. 20 pertanyaan dengan pilihan A-E.
2. CF User: A=0.00, B=0.25, C=0.50, D=0.75, E=1.00.
3. Setiap pertanyaan memiliki kontribusi ke K1-K4.
4. CF Pakar x CF User menghasilkan CF Gejala.
5. CF positif digabung untuk K1, K2, K3, K4.
6. Hasil menampilkan keempat nilai dan detail kontribusi.
7. Validasi: pertanyaan yang belum dijawab ditandai merah dan layar digulung ke sana.
8. Tampilan responsif untuk PC/laptop, tablet, dan HP.

STRUKTUR FILE
-------------
index.html          halaman pertanyaan
hasil.html          halaman hasil (jawaban dikirim lewat alamat: hasil.html?j=...)
assets/style.css    tampilan responsif
assets/data.js      BASIS PENGETAHUAN: kondisi, pertanyaan, bobot CF pakar
assets/cf.js        rumus CF + format angka
assets/quiz.js      logika halaman pertanyaan
assets/hasil.js     logika perhitungan & tampilan hasil


FORMULA
-------
CF Gejala = CF Pakar x CF User
CFcombine = CF1 + CF2 x (1 - CF1)

CATATAN PENELITIAN
------------------
Bobot CF Pakar yang berada di data.js adalah CONTOH RANCANGAN/DEMO.
Jangan menyatakan angka tersebut sebagai hasil penilaian pakar nyata.
Untuk skripsi, ambil bobot dari pakar yang relevan melalui wawancara/lembar
validasi dan dokumentasikan metode pengambilan nilainya.

Catatan teknis: jawaban tidak disimpan di mana pun (tidak ada database); hasil
dihitung ulang di browser dari alamat halaman hasil.
