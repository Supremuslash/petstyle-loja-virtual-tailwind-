// menu.js - toggle para o menu mobile
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('mainNav');

  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    // alterna visibilidade do nav
    const nowVisible = !nav.classList.toggle('hidden');
    // alterna a classe para animar o ícone
    btn.classList.toggle('menu-open', nowVisible);
    btn.setAttribute('aria-expanded', String(nowVisible));
  });
});
