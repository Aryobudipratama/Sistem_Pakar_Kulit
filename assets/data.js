/*
 * BASIS PENGETAHUAN - Sistem Pakar CF Kondisi Kulit (versi tanpa server)
 * Data ini identik dengan database.sql. Edit nilai di bawah ini langsung
 * (cukup dengan Notepad/VS Code) lalu muat ulang halaman di browser.
 *
 * Bobot CF pakar di bawah adalah CONTOH/DEMO. Wajib divalidasi oleh pakar
 * sebelum dipakai untuk penelitian final.
 */

// Kondisi kulit (K5 hanya cadangan, tidak ikut perhitungan utama)
const KONDISI = [
  { id: 1, kode: "K1", nama: "Kulit Sensitif",
    deskripsi: "Kecenderungan kulit yang mudah mengalami kemerahan, rasa perih/menyengat, gatal, panas, atau iritasi terhadap pemicu tertentu." },
  { id: 2, kode: "K2", nama: "Kulit Berjerawat",
    deskripsi: "Kecenderungan munculnya jerawat, komedo, bruntusan, dan kondisi kulit yang mudah berminyak." },
  { id: 3, kode: "K3", nama: "Kulit Kusam",
    deskripsi: "Kecenderungan tampilan kulit yang kurang cerah, kurang bercahaya, kurang segar, atau tampak tidak merata." },
  { id: 4, kode: "K4", nama: "Noda Hitam",
    deskripsi: "Kecenderungan adanya area kulit yang lebih gelap atau bercak pigmentasi yang menetap/lebih terlihat." },
  { id: 5, kode: "K5", nama: "Tidak Terkategori Dominan",
    deskripsi: "Digunakan hanya bila seluruh nilai akhir sangat rendah; bukan diagnosis medis." },
];

// Daftar pertanyaan (gejala)
const PERTANYAAN = [
  { id: 1, kode: "P1", urutan: 1,
    pertanyaan: "Seberapa sering kulit wajah Anda mengalami kemerahan setelah menggunakan produk skincare atau kosmetik tertentu?" },
  { id: 2, kode: "P2", urutan: 2,
    pertanyaan: "Seberapa sering kulit wajah Anda terasa perih atau menyengat setelah menggunakan produk skincare?" },
  { id: 3, kode: "P3", urutan: 3,
    pertanyaan: "Seberapa sering kulit wajah Anda mengalami iritasi setelah terkena debu, panas, atau perubahan cuaca?" },
  { id: 4, kode: "P4", urutan: 4,
    pertanyaan: "Seberapa sering kulit wajah Anda terasa gatal, panas, atau tidak nyaman setelah menggunakan produk tertentu?" },
  { id: 5, kode: "P5", urutan: 5,
    pertanyaan: "Seberapa sering kulit wajah Anda mudah memerah setelah mengalami gesekan ringan, misalnya setelah mencuci atau mengusap wajah?" },
  { id: 6, kode: "P6", urutan: 6,
    pertanyaan: "Seberapa sering jerawat muncul pada wajah Anda?" },
  { id: 7, kode: "P7", urutan: 7,
    pertanyaan: "Seberapa sering Anda menemukan komedo pada area hidung, dahi, atau dagu?" },
  { id: 8, kode: "P8", urutan: 8,
    pertanyaan: "Seberapa sering jerawat muncul kembali pada area wajah yang sama?" },
  { id: 9, kode: "P9", urutan: 9,
    pertanyaan: "Seberapa sering wajah Anda terlihat berminyak, terutama pada area dahi, hidung, dan dagu?" },
  { id: 10, kode: "P10", urutan: 10,
    pertanyaan: "Seberapa sering muncul jerawat kecil atau bruntusan pada wajah Anda?" },
  { id: 11, kode: "P11", urutan: 11,
    pertanyaan: "Seberapa sering kulit wajah Anda terlihat kurang cerah?" },
  { id: 12, kode: "P12", urutan: 12,
    pertanyaan: "Seberapa sering wajah Anda terlihat lelah atau kurang segar?" },
  { id: 13, kode: "P13", urutan: 13,
    pertanyaan: "Seberapa sering kulit wajah Anda terlihat kurang bercahaya?" },
  { id: 14, kode: "P14", urutan: 14,
    pertanyaan: "Seberapa sering warna kulit wajah Anda terlihat tidak merata?" },
  { id: 15, kode: "P15", urutan: 15,
    pertanyaan: "Seberapa sering kulit wajah Anda terasa kasar dan terlihat kurang segar?" },
  { id: 16, kode: "P16", urutan: 16,
    pertanyaan: "Seberapa sering Anda melihat adanya noda atau bercak berwarna lebih gelap pada wajah?" },
  { id: 17, kode: "P17", urutan: 17,
    pertanyaan: "Seberapa sering bekas jerawat pada wajah meninggalkan noda berwarna gelap?" },
  { id: 18, kode: "P18", urutan: 18,
    pertanyaan: "Seberapa sering terdapat bagian tertentu pada wajah yang warnanya lebih gelap dibandingkan bagian kulit lainnya?" },
  { id: 19, kode: "P19", urutan: 19,
    pertanyaan: "Seberapa sering noda atau bagian kulit yang lebih gelap terlihat semakin jelas setelah terkena sinar matahari?" },
  { id: 20, kode: "P20", urutan: 20,
    pertanyaan: "Seberapa sering Anda memiliki noda kecokelatan atau kehitaman pada wajah yang menetap dalam waktu cukup lama?" },
];

// CF Pakar: kontribusi setiap pertanyaan terhadap K1-K4
const BOBOT_CF_PAKAR = {
  P1:   { K1: 0.90, K2: 0.10, K3: 0.20, K4: 0.10 },
  P2:   { K1: 0.95, K2: 0.05, K3: 0.10, K4: 0.05 },
  P3:   { K1: 0.85, K2: 0.10, K3: 0.30, K4: 0.05 },
  P4:   { K1: 0.90, K2: 0.10, K3: 0.10, K4: 0.05 },
  P5:   { K1: 0.80, K2: 0.05, K3: 0.20, K4: 0.05 },
  P6:   { K1: 0.05, K2: 0.95, K3: 0.20, K4: 0.30 },
  P7:   { K1: 0.05, K2: 0.85, K3: 0.10, K4: 0.10 },
  P8:   { K1: 0.05, K2: 0.85, K3: 0.15, K4: 0.35 },
  P9:   { K1: 0.20, K2: 0.75, K3: 0.30, K4: 0.10 },
  P10:  { K1: 0.10, K2: 0.80, K3: 0.20, K4: 0.25 },
  P11:  { K1: 0.10, K2: 0.15, K3: 0.90, K4: 0.25 },
  P12:  { K1: 0.10, K2: 0.10, K3: 0.65, K4: 0.10 },
  P13:  { K1: 0.10, K2: 0.15, K3: 0.90, K4: 0.20 },
  P14:  { K1: 0.10, K2: 0.20, K3: 0.75, K4: 0.70 },
  P15:  { K1: 0.10, K2: 0.15, K3: 0.80, K4: 0.25 },
  P16:  { K1: 0.05, K2: 0.15, K3: 0.40, K4: 0.95 },
  P17:  { K1: 0.05, K2: 0.15, K3: 0.30, K4: 0.90 },
  P18:  { K1: 0.05, K2: 0.15, K3: 0.50, K4: 0.85 },
  P19:  { K1: 0.05, K2: 0.10, K3: 0.35, K4: 0.80 },
  P20:  { K1: 0.05, K2: 0.10, K3: 0.35, K4: 0.90 },
};
