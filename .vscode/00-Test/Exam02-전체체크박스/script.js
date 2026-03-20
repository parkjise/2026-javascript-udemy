/*
  맨 위 체크박스를 클릭하면 모든 체크박스가 선택되어야 합니다.
  개별 체크박스를 해제하면 전체 선택도 해제되어야 합니다.

*/

const checkAll = document.getElementById("checkAll");
const userChecks = document.querySelectorAll(".user-check");

checkAll.addEventListener("change", () => {
  userChecks.forEach((check) => {
    check.checked = checkAll.checked;
  });
});

userChecks.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const allChecked = [...userChecks].every((item) => {
      return item.checked;
    });
    checkAll.checked = allChecked;
  });
});

/*
1. checkAll.checked 값은 true 또는 false입니다.

2. every()는 모든 요소가 조건을 만족하면 true를 반환합니다.
  모든 체크박스가 체크된 경우에만 true가 됩니다.
3.arr.map();
arr.filter();
arr.reduce();
arr.every();
arr.some();  
*/
