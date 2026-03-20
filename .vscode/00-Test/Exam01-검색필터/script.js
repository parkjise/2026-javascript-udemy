/*
  입력창에 글자를 입력하면 아래 리스트에서 해당 글자가 포함된 항목만 보이도록 만드세요.
예)

사과 입력 → 사과만 표시
바 입력 → 바나나 표시
아무 것도 입력하지 않으면 전체 표시

*/

const searchInput = document.getElementById("searchInput");
const itemList = document.querySelectorAll("#itemList li");
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  itemList.forEach((item) => {
    const text = item.textContent.toLowerCase();
    if (text.includes(keyword)) {
      item.classList.remove("hidden");
    } else {
      item.classList.add("hidden");
    }
  });
});
