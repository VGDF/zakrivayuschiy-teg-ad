// Модальное окно «Сохранить на память» на элементе dialog
const saveButton = document.querySelector('.save-button');
const modal = document.querySelector('.modal');

saveButton.addEventListener('click', () => {
  modal.showModal();
});

// Закрытие по клику на подложку
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.close();
  }
});
