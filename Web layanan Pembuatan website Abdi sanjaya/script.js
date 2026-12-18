// Database sementara berbasis Array di memori browser (tanpa localStorage)
const usersDB = [
  { name: 'Klien Demo', email: 'klien@aldi.com', pass: '123456' }
];

const ordersDB = [];
let currentSession = null;
let isLoginMode = true;

// Menu mobile
function toggleMenu() {
  document.getElementById('navMenu').classList.toggle('open');
}

// Pindah halaman (SPA)
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === id);
  });

  document.getElementById('navMenu').classList.remove('open');
  if (id === 'login') renderAuth();
}

// Ganti mode Login <-> Daftar
function toggleAuthMode() {
  isLoginMode = !isLoginMode;
  document.getElementById('loginForm').classList.toggle('hidden', !isLoginMode);
  document.getElementById('regForm').classList.toggle('hidden', isLoginMode);
  document.getElementById('authTitle').textContent = isLoginMode ? 'Login Klien' : 'Daftar Akun';
  document.getElementById('switchLabel').textContent = isLoginMode ? 'Belum punya akun?' : 'Sudah punya akun?';
  document.getElementById('switchLink').textContent = isLoginMode ? 'Daftar di sini' : 'Login di sini';
  document.getElementById('authMsg').textContent = '';
}

// Proses Login (cek ke array usersDB)
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('lEmail').value.trim().toLowerCase();
  const pass = document.getElementById('lPass').value;
  const user = usersDB.find(u => u.email === email && u.pass === pass);

  if (!user) {
    document.getElementById('authMsg').textContent = 'Email atau password salah!';
    return;
  }

  currentSession = { name: user.name, email: user.email };
  this.reset();
  document.getElementById('authMsg').textContent = '';
  updateNav();
  renderAuth();
});

// Proses Daftar (tambah ke array usersDB)
document.getElementById('regForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('rName').value.trim();
  const email = document.getElementById('rEmail').value.trim().toLowerCase();
  const pass = document.getElementById('rPass').value;

  if (usersDB.some(u => u.email === email)) {
    document.getElementById('authMsg').textContent = 'Email sudah terdaftar!';
    return;
  }

  usersDB.push({ name, email, pass });
  currentSession = { name, email };
  this.reset();
  document.getElementById('authMsg').textContent = '';
  updateNav();
  renderAuth();
});

// Logout
function logout() {
  currentSession = null;
  updateNav();
  renderAuth();
}

// Tampilkan status login
function renderAuth() {
  document.getElementById('authBox').classList.toggle('hidden', !!currentSession);
  document.getElementById('profileBox').classList.toggle('hidden', !currentSession);
  if (currentSession) {
    document.getElementById('welcomeText').textContent = `Halo, ${currentSession.name} (${currentSession.email})`;
  }
}

function updateNav() {
  document.getElementById('navAuth').textContent = currentSession ? currentSession.name.split(' ')[0] : 'Login';
}

// Form Kontak (simpan ke array ordersDB)
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  ordersDB.push({
    name: document.getElementById('cName').value.trim(),
    email: document.getElementById('cEmail').value.trim(),
    msg: document.getElementById('cMsg').value.trim()
  });
  document.getElementById('contactStatus').textContent = 'Pesan berhasil dikirim! Terima kasih.';
  this.reset();
});

updateNav();
