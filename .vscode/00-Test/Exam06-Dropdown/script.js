/*
버튼을 누르면 메뉴가 열리고, 다시 누르면 닫히게 하세요.
*/

const menuBtn = document.getElementById("menuBtn");
const menu = document.querySelector(".menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("show");
  if (menu.classList.contains("show")) {
    menuBtn.textContent = "메뉴닫기";
  } else {
    menuBtn.textContent = "메뉴열기";
  }
});
