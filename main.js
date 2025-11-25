function alternarSubmenu(item, mostrar) {
  const submenu = item.querySelector('.submenu');

  if (submenu) {
    submenu.style.display = mostrar ? 'block' : 'none';

    const menuItem = item.querySelector('.cabecalho__lista-item a');
    menuItem.setAttribute('aria-expanded', mostrar);

    const DropdownExpandedIcon = item.querySelector(
      '.material-symbols-outlined.icone'
    );
    DropdownExpandedIcon.classList.toggle('active', mostrar);
  }
}

function alternarModal(modalId, abrir) {
  const modal = document.querySelector(`#${modalId}`);

  modal.style.display = abrir ? 'block' : 'none';

  if (abrir) {
    gerenciarFocoModal(modalId);
  }

  document.body.style.overflow = abrir ? 'hidden' : 'auto';
}

function gerenciarFocoModal(modalId) {
  const modal = document.querySelector(`#${modalId}`);
  const elementosModal = modal.querySelectorAll(
    'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );

  const primeiroElemento = elementosModal[0];

  primeiroElemento.focus();
}

//selecionar todos os cabecalho__lista-item
document.querySelectorAll('.cabecalho__lista-item').forEach((item) => {
  //adicionar um ouvinte mouseover
  item.addEventListener('mouseover', () => alternarSubmenu(item, true));

  //adicionar um ouvinte mouseout
  item.addEventListener('mouseout', () => alternarSubmenu(item, false));

  //adicionar um ouvinte click
  item.addEventListener('click', () => {
    const submenu = item.querySelector('.submenu');

    const isDisplayed = submenu.style.display === 'block';

    alternarSubmenu(item, !isDisplayed);
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    alternarModal('ver-modal-inscrito', false);
    alternarModal('ver-modal-contato', false);
    alternarModal('ver-modal-enviado', false);
    document.querySelectorAll('.cabecalho__lista-item').forEach((item) => {
      alternarSubmenu(item, false);
    });
  }
});

