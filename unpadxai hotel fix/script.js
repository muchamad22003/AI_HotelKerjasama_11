// === URL GOOGLE APPS SCRIPT (ubah dengan URL-mu sendiri) ===
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwq6bnDyQ3_pw3CbCocK192kRVXRO6_EBs4TNCXqNsPnqNCvgSmfnP9bF_0bI4s6abf9w/exec';

// === PASSWORD PETUGAS ===
const PASSWORD_BENAR = 'admin123';

// === ELEMENT LOGIN ===
const loginForm = document.getElementById('loginForm');
const loginCard = document.getElementById('loginCard');
const mainCard = document.getElementById('mainCard');
const loginStatus = document.getElementById('loginStatus');

loginForm.addEventListener('submit', e => {
  e.preventDefault();
  const inputPass = document.getElementById('passwordInput').value;
  if (inputPass === PASSWORD_BENAR) {
    loginCard.style.display = 'none';
    mainCard.style.display = 'block';
  } else {
    loginStatus.textContent = '❌ Password salah, coba lagi!';
    loginStatus.className = 'status error';
  }
});

// === ELEMENT FORM DATA ===
const form = document.getElementById('dataForm');
const timestamp = document.getElementById('timestamp');
const statusEl = document.getElementById('status');

// Update waktu setiap detik
function updateTime() {
  const now = new Date();
  timestamp.value = now.toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
}
setInterval(updateTime, 1000);
updateTime();

// Fungsi menampilkan status
function showStatus(message, type) {
  statusEl.textContent = message;
  statusEl.className = `status ${type}`;
}

// Kirim data ke Google Sheets
form.addEventListener('submit', e => {
  e.preventDefault();
  showStatus('⏳ Mengirim data...', 'loading');

  const data = {
    timestamp: timestamp.value,
    nama: document.getElementById('nama').value,
    hotel: document.getElementById('hotel').value
  };

  fetch(SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
    .then(() => {
      showStatus('✅ Data berhasil dikirim!', 'success');
      form.reset();
      updateTime();
    })
    .catch(() => {
      showStatus('❌ Gagal mengirim data.', 'error');
    });
});
