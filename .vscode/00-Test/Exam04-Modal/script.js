/*
 버튼을 클릭하면 모달이 열리고, 닫기 버튼을 누르면 닫히게 만드세요.

*/

const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");
const modalOverlay = document.getElementById("modalOverlay");

openBtn.addEventListener("click", () => {
  modalOverlay.classList.add("show");
});
closeBtn.addEventListener("click", () => {
  modalOverlay.classList.remove("show");
});

// modalOverlay.addEventListener("click", () => {
//   modalOverlay.classList.remove("show");
// });

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove("show");
  }
});
