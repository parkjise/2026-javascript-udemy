/*
1. 이메일이 비어 있으면 에러 표시
2. 비밀번호가 8자 미만이면 에러 표시
3.모두 통과하면 성공 메시지 표시
*/

const emailEl = document.getElementById("email");
const emailError = document.getElementById("emailError");
const passwordEl = document.getElementById("password");
const passwordError = document.getElementById("passwordError");
const loginForm = document.getElementById("loginForm");
const submitBtn = document.querySelector("button");
const successMessage = document.getElementById("successMessage");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  emailError.textContent = "";
  passwordError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

  if (emailEl.value.trim() === "") {
    emailError.textContent = "이메일을 입력하세요";
    isValid = false;
  }

  if (passwordEl.value.trim().length < 8) {
    passwordError.textContent = "패스워드 입력하세요";
    isValid = false;
  }

  if (isValid) {
    successMessage.textContent = "로그인 되었습니다";
  }
});
