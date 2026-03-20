/*
 탭 버튼을 클릭하면 해당 내용만 보이도록 만드세요.

*/

/*
예)

소개 클릭 → 소개 내용 표시

리뷰 클릭 → 리뷰 내용 표시

문의 클릭 → 문의 내용 표시
*/

const tabBtns = document.querySelectorAll(".tab-button");
const tabContent = document.querySelectorAll(".tab-content");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    tabBtns.forEach((btn) => {
      btn.classList.remove("active");
    });
    tabContent.forEach((content) => {
      content.classList.remove("active");
    });

    btn.classList.add("active");
    document.getElementById(target).classList.add("active");
  });
});
