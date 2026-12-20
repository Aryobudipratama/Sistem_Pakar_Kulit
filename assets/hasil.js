/* Halaman hasil (setara proses.php) */
(function () {
  const app = document.getElementById('app');
  const param = new URLSearchParams(window.location.search).get('j');

  // Tanpa jawaban -> kembali ke halaman pertanyaan
  if (param === null || param === '') {
    window.location.replace('index.html');
    return;
  }

  const daftar = pertanyaanTerurut();
  const jawaban = param.toUpperCase();

  function tampilkanPesan(teks) {
    app.innerHTML =
      '<div class="notice warning"><strong>' + esc(teks) + '</strong></div>' +
      '<div class="actions"><a class="btn secondary" href="index.html">Kembali ke Pertanyaan</a></div>';
  }

  if (jawaban.length !== daftar.length) {
    tampilkanPesan('Data jawaban belum lengkap. Kembali ke halaman pertanyaan.');
    return;
  }
  if (!/^[A-E]+$/.test(jawaban)) {
    tampilkanPesan('Terdapat jawaban tidak valid.');
    return;
  }

  // Hanya K1-K4 yang ikut perhitungan utama (K5 hanya cadangan)
  const kondisi = KONDISI.filter(function (k) { return ['K1', 'K2', 'K3', 'K4'].indexOf(k.kode) !== -1; });
  const cfFinal = {};
  const details = [];
  kondisi.forEach(function (k) { cfFinal[k.kode] = 0.0; });

  daftar.forEach(function (q, i) {
    const answer = jawaban.charAt(i);
    const cfUser = cfUserFromAnswer(answer);
    const bobot = BOBOT_CF_PAKAR[q.kode] || {};

    kondisi.forEach(function (k) {
      const cfPakar = bobot[k.kode] || 0.0;
      const cfGejala = cfPakar * cfUser;
      if (cfGejala > 0) {
        cfFinal[k.kode] = combinePositiveCf(cfFinal[k.kode], cfGejala);
      }
      details.push({
        question: q.kode,
        answer: answer,
        cf_user: cfUser,
        kode_kondisi: k.kode,
        nama_kondisi: k.nama,
        cf_pakar: cfPakar,
        cf_gejala: cfGejala,
      });
    });
  });

  const results = kondisi.map(function (k) {
    return { kode: k.kode, nama: k.nama, deskripsi: k.deskripsi, cf: cfFinal[k.kode] };
  });
  results.sort(function (a, b) { return b.cf - a.cf; });
  const top = results[0];

  const barisBar = results.map(function (r) {
    const lebar = Math.max(0, Math.min(100, r.cf * 100));
    return '<div class="bar-row">' +
      '<div class="bar-label"><span>' + esc(r.kode + ' – ' + r.nama) + '</span><strong>' + percent(r.cf) + '</strong></div>' +
      '<div class="bar"><span style="width: ' + lebar + '%"></span></div>' +
      '</div>';
  }).join('');

  const barisTabel = details.filter(function (d) { return d.cf_pakar > 0; }).map(function (d) {
    return '<tr>' +
      '<td data-label="Soal">' + esc(d.question) + '</td>' +
      '<td data-label="Jawaban">' + esc(d.answer) + '</td>' +
      '<td data-label="CF User">' + formatNumber(d.cf_user, 2) + '</td>' +
      '<td data-label="Kondisi">' + esc(d.kode_kondisi + ' – ' + d.nama_kondisi) + '</td>' +
      '<td data-label="CF Pakar">' + formatNumber(d.cf_pakar, 2) + '</td>' +
      '<td data-label="CF Gejala">' + formatNumber(d.cf_gejala, 4) + '</td>' +
      '</tr>';
  }).join('');

  app.innerHTML =
    '<div class="hero compact">' +
      '<span class="badge">Hasil Perhitungan</span>' +
      '<h1>Hasil Analisis Tipe Kondisi Kulit Wajah</h1>' +
      '<p>Metode Certainty Factor dengan kontribusi setiap gejala terhadap K1–K4.</p>' +
    '</div>' +

    '<section class="result-main">' +
      '<div>' +
        '<span class="muted">Nilai tertinggi</span>' +
        '<h2>' + esc(top.kode + ' – ' + top.nama) + '</h2>' +
        '<p>' + esc(top.deskripsi) + '</p>' +
      '</div>' +
      '<div class="score">' + percent(top.cf) + '</div>' +
    '</section>' +

    '<section class="card">' +
      '<h2>Perbandingan keempat kondisi</h2>' + barisBar +
    '</section>' +

    '<section class="card">' +
      '<h2>Logika perhitungan</h2>' +
      '<p>Untuk setiap jawaban:</p>' +
      '<div class="formula">CF gejala = CF pakar × CF user</div>' +
      '<p>Nilai CF gejala kemudian digabungkan untuk masing-masing kondisi:</p>' +
      '<div class="formula">CFcombine = CF1 + CF2 × (1 − CF1)</div>' +
      '<p>Karena semua bobot pada demo ini bernilai positif, kombinasi menggunakan rumus CF positif tersebut.</p>' +
    '</section>' +

    '<section class="card">' +
      '<h2>Detail jawaban dan kontribusi</h2>' +
      '<div class="table-wrap">' +
        '<table class="responsive-table">' +
          '<thead><tr><th>Soal</th><th>Jawaban</th><th>CF User</th><th>Kondisi</th><th>CF Pakar</th><th>CF Gejala</th></tr></thead>' +
          '<tbody>' + barisTabel + '</tbody>' +
        '</table>' +
      '</div>' +
    '</section>' +

    '<div class="actions">' +
      '<a class="btn secondary" href="index.html">Ulangi Penilaian</a>' +
    '</div>' +
    '<div class="notice warning"><strong>Penting:</strong> bobot CF pakar di paket ini adalah bobot contoh untuk demonstrasi. Sebelum dijadikan skripsi/produk nyata, validasikan seluruh bobot dengan pakar dan sumber yang sesuai.</div>';
})();
