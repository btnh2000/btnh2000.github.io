// Accessible mobile menu and client-side project filtering.
const menu = document.querySelector('.mobile-menu');
const nav = document.querySelector('#nav-links');
if (menu && nav) {
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
}
const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-status]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  projects.forEach(project => {
    project.hidden = button.dataset.filter !== 'all' && project.dataset.status !== button.dataset.filter;
  });
}));
const printButton = document.querySelector('#print-resume');
if (printButton) printButton.addEventListener('click', () => window.print());
