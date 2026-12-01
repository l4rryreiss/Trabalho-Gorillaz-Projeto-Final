const menuButton = document.getElementById('menu-button');
const atalhosHeader = document.getElementById('atalhos-header');
const dropdownIntegrantes = document.querySelector('.dropdown-integrantes');
const dropdownAtalho = document.querySelector('.dropdown-atalho-nome');

if (menuButton && atalhosHeader) {
  menuButton.addEventListener('click', () => {
    atalhosHeader.classList.toggle('ativo');
    menuButton.textContent = atalhosHeader.classList.contains('ativo') ? '✕' : '☰';
  });
}

if (dropdownAtalho && dropdownIntegrantes) {
  dropdownAtalho.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      dropdownIntegrantes.classList.toggle('aberto');
    }
  });
}