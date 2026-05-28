// ══════════════════════════════════════
//  gallery.js — Sonicius Gallery
// ══════════════════════════════════════

// ── DAFTAR LOGO ──────────────────────
// Tambah/hapus entry di sini sesuai file di folder logo-sonicius/
const logos = [
  { file: 'logo1.png', name: 'Logo 1' },
  { file: 'logo2.png', name: 'Logo 2' },
  { file: 'logo3.png', name: 'Logo 3' },
  { file: 'logo4.png', name: 'Logo 4' },
  { file: 'logo5.png', name: 'Logo 5' },
  { file: 'logo6.png', name: 'Logo 6' },
  { file: 'logo7.png', name: 'Logo 7' },
  { file: 'logo8.png', name: 'Logo 8' },
];

// ── RENDER ───────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const grid       = document.getElementById('grid');
  const emptyState = document.getElementById('emptyState');
  const navCount   = document.getElementById('navCount');

  if (logos.length === 0) {
    emptyState.style.display = 'flex';
    navCount.textContent = '0 LOGO';
    return;
  }

  navCount.textContent = `${logos.length} LOGO`;
  logos.forEach(logo => grid.appendChild(buildCard(logo)));
});

function getExt(filename) {
  return filename.split('.').pop().toUpperCase();
}

function buildCard(logo) {
  const src  = `logo-sonicius/${logo.file}`;
  const card = document.createElement('div');
  card.className = 'logo-card';
  card.innerHTML = `
    <div class="card-corner"></div>
    <div class="card-img-wrap">
      <img src="${src}" alt="${logo.name}" loading="lazy"
           onerror="this.style.opacity='0.2'"/>
    </div>
    <div class="card-info">
      <div class="card-name">${logo.name}</div>
      <div class="card-ext">.${getExt(logo.file)}</div>
      <div class="card-actions">
        <button class="btn-zoom" onclick="openLightbox('${src}','${logo.name}','${logo.file}')">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/>
          </svg>
          ZOOM
        </button>
        <a class="btn-download" href="${src}" download="${logo.file}">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
          </svg>
          UNDUH
        </a>
      </div>
    </div>`;
  return card;
}

// ── LIGHTBOX ─────────────────────────
function openLightbox(src, name, file) {
  document.getElementById('lightboxImg').src  = src;
  document.getElementById('lightboxName').textContent = name;
  const dl = document.getElementById('lightboxDl');
  dl.href     = src;
  dl.download = file;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

// Tutup lightbox klik di luar / ESC
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('lightbox').addEventListener('click', function(e) {
    if (e.target === this) closeLightbox();
  });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});