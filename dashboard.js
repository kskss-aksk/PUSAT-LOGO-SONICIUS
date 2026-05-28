// ══════════════════════════════════════
//  dashboard.js — Sonicius Dashboard
// ══════════════════════════════════════

// Jumlah logo (update manual sesuai isi folder)
const TOTAL_LOGO = 8;

document.addEventListener('DOMContentLoaded', () => {
  const countEl = document.getElementById('logoCount');
  if (countEl) {
    // Animasi count up
    let i = 0;
    const interval = setInterval(() => {
      i++;
      countEl.textContent = i;
      if (i >= TOTAL_LOGO) clearInterval(interval);
    }, 80);
  }
});