// === Navigasi Responsif ===
const toggle = document.getElementById('nav-toggle');
const nav = document.getElementById('main-nav');

toggle.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', !expanded);
  nav.hidden = expanded;
});

// === Tahun Otomatis di Footer ===
document.getElementById('year').textContent = new Date().getFullYear();

// === Galeri Lightbox ===
const galleryImages = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbClose = document.getElementById('lb-close');
const lbPrev = document.getElementById('lb-prev');
const lbNext = document.getElementById('lb-next');

let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  lbImg.src = galleryImages[index].dataset.full;
  lightbox.classList.add('active');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
}

function showPrev() {
  currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  lbImg.src = galleryImages[currentIndex].dataset.full;
}

function showNext() {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  lbImg.src = galleryImages[currentIndex].dataset.full;
}

galleryImages.forEach((img, i) => {
  img.addEventListener('click', () => openLightbox(i));
});

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', showPrev);
lbNext.addEventListener('click', showNext);

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

// === Validasi Formulir ===
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (name.length < 3) {
    msg.textContent = "Nama minimal 3 karakter.";
    msg.style.color = "red";
    return;
  }
  if (!email.includes('@')) {
    msg.textContent = "Masukkan email yang valid.";
    msg.style.color = "red";
    return;
  }
  if (message.length < 5) {
    msg.textContent = "Pesan terlalu pendek.";
    msg.style.color = "red";
    return;
  }

  msg.textContent = "Pesan berhasil dikirim! Terima kasih.";
  msg.style.color = "green";
  form.reset();
});
