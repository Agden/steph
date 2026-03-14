alert = ("Attention, contenu sensible");
document.addEventListener('DOMContentLoaded', function () {
  const toggleBtn = document.querySelector('.nav-h-btn-service');
  const menu = document.getElementById('menu-service');
  const body = document.body;

  if (!toggleBtn || !menu) return;

  // Toggle menu déroulant vers le bas
  toggleBtn.addEventListener('click', () => {
    menu.classList.toggle('is-open');
  });

  // Fermer le menu au clic sur un lien
  const links = menu.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('is-open');
    });
  });

  // Accessibilité : fermeture avec Échap
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      menu.classList.remove('is-open');
    }
  });
});