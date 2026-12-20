/* Открытие и закрытие модального окна «Сохранить на память» */
const saveButton = document.querySelector('.save-button');
const dialog = document.querySelector('.dialog');
const dialogCloseButton = document.querySelector('.dialog__close-button');

if (saveButton && dialog) {
  saveButton.addEventListener('click', () => dialog.showModal());
}

if (dialogCloseButton && dialog) {
  dialogCloseButton.addEventListener('click', () => dialog.close());
}
