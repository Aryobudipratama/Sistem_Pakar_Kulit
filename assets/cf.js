/* Fungsi perhitungan Certainty Factor (setara functions.php) */

// Skala jawaban pengguna: A=0.00, B=0.25, C=0.50, D=0.75, E=1.00
const OPSI_JAWABAN = [
  { huruf: 'A', label: 'Tidak pernah' },
  { huruf: 'B', label: 'Jarang' },
  { huruf: 'C', label: 'Kadang-kadang' },
  { huruf: 'D', label: 'Sering' },
  { huruf: 'E', label: 'Sangat sering' },
];

const CF_USER = { A: 0.00, B: 0.25, C: 0.50, D: 0.75, E: 1.00 };

function cfUserFromAnswer(answer) {
  const key = String(answer).toUpperCase();
  return Object.prototype.hasOwnProperty.call(CF_USER, key) ? CF_USER[key] : 0.0;
}

// CFcombine = CF1 + CF2 x (1 - CF1)
function combinePositiveCf(a, b) {
  const value = a + b * (1 - a);
  return Math.max(0.0, Math.min(1.0, value));
}

// Format angka gaya Indonesia: 1.234,56 (setara number_format($v, $dec, ',', '.'))
function formatNumber(value, decimals) {
  const negatif = value < 0;
  const faktor = Math.pow(10, decimals);
  const bulat = Math.round((Math.abs(value) + 1e-12) * faktor) / faktor;
  const bagian = bulat.toFixed(decimals).split('.');
  bagian[0] = bagian[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const teks = bagian.join(',');
  return (negatif && bulat !== 0 ? '-' : '') + teks;
}

function percent(value) {
  return formatNumber(value * 100, 2) + '%';
}

// Cegah injeksi HTML saat menyusun halaman
function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function pertanyaanTerurut() {
  return PERTANYAAN.slice().sort(function (a, b) { return a.urutan - b.urutan; });
}
