/* Halaman pertanyaan (setara index.php) */
(function () {
  const form = document.getElementById('quizForm');
  const wadah = document.getElementById('questions');
  const daftar = pertanyaanTerurut();

  // Tampilkan 20 pertanyaan beserta pilihan A-E
  wadah.innerHTML = daftar.map(function (q) {
    const pilihan = OPSI_JAWABAN.map(function (o) {
      return '<label class="option">' +
        '<input type="radio" name="jawaban-' + q.id + '" value="' + o.huruf + '">' +
        '<span><strong>' + o.huruf + '</strong> ' + esc(o.label) + '</span>' +
        '<small>CF ' + formatNumber(cfUserFromAnswer(o.huruf), 2) + '</small>' +
        '</label>';
    }).join('');
    return '<section class="question-card">' +
      '<div class="question-number">P' + esc(q.urutan) + '</div>' +
      '<h2>' + esc(q.pertanyaan) + '</h2>' +
      '<div class="options">' + pilihan + '</div>' +
      '</section>';
  }).join('');

  const questionCards = Array.prototype.slice.call(document.querySelectorAll('.question-card'));

  function clearValidationState() {
    document.querySelectorAll('.question-card.is-missing').forEach(function (card) {
      card.classList.remove('is-missing');
    });
    const existing = document.getElementById('validationMessage');
    if (existing) existing.remove();
  }

  function showValidationError(missingQuestions) {
    clearValidationState();

    missingQuestions.forEach(function (card) { card.classList.add('is-missing'); });

    const message = document.createElement('div');
    message.id = 'validationMessage';
    message.className = 'notice validation-error';

    const numbers = missingQuestions.map(function (card) {
      const number = card.querySelector('.question-number');
      return number ? number.textContent.trim() : '';
    }).filter(Boolean);

    message.innerHTML =
      '<strong>Masih ada pertanyaan yang belum dijawab.</strong>' +
      '<p>Silakan isi: <strong>' + numbers.join(', ') + '</strong>.</p>' +
      '<p class="muted">Anda akan diarahkan ke pertanyaan pertama yang belum diisi.</p>';

    form.parentNode.insertBefore(message, form);

    const firstMissing = missingQuestions[0];
    firstMissing.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const firstInput = firstMissing.querySelector('input[type="radio"]');
    if (firstInput) {
      setTimeout(function () { firstInput.focus({ preventScroll: true }); }, 450);
    }
  }

  questionCards.forEach(function (card) {
    card.addEventListener('change', function () {
      if (card.querySelector('input[type="radio"]:checked')) {
        card.classList.remove('is-missing');
      }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearValidationState();

    const missingQuestions = questionCards.filter(function (card) {
      return !card.querySelector('input[type="radio"]:checked');
    });

    if (missingQuestions.length > 0) {
      showValidationError(missingQuestions);
      return;
    }

    // Kirim jawaban ke halaman hasil lewat alamat (mis. hasil.html?j=ABCDE...)
    const jawaban = questionCards.map(function (card) {
      return card.querySelector('input[type="radio"]:checked').value;
    }).join('');
    window.location.href = 'hasil.html?j=' + encodeURIComponent(jawaban);
  });
})();
