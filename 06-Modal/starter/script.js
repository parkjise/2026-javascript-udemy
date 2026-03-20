'use strict';
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnModal = document.querySelectorAll('.show-modal');
const closeBtn = document.querySelector('.close-modal');
// for (let i = 0; i < btnModal.length; i++) console.log(btnModal[i].textContent);

const openModal = () => {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = () => {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnModal.forEach(btn => {
  btn.addEventListener('click', openModal);
});

closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
