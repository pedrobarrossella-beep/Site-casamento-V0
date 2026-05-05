/* ================================================================
   script.js — comportamentos compartilhados entre todas as páginas
   ================================================================ */

// ----------------------------------------------------------------
// COUNTDOWN — data do casamento
// Troque a string abaixo pela data real: 'YYYY-MM-DDTHH:MM:SS'
// ----------------------------------------------------------------
const WEDDING_DATE = '2027-06-26T17:00:00';

function updateCountdown() {
  const target  = new Date(WEDDING_DATE).getTime();
  const now     = Date.now();
  const diff    = target - now;

  if (diff <= 0) {
    document.getElementById('countdown')?.remove();
    return;
  }

  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val).padStart(2, '0');
  };

  set('cd-days',    days);
  set('cd-hours',   hours);
  set('cd-minutes', minutes);
  set('cd-seconds', seconds);
}

if (document.getElementById('countdown')) {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ----------------------------------------------------------------
// MENU MOBILE — hamburguer toggle
// ----------------------------------------------------------------
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  });

  // Fecha ao clicar em um link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Fecha ao clicar fora
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// ----------------------------------------------------------------
// SCROLL SUAVE para links âncora internos
// ----------------------------------------------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
