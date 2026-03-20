const output = document.getElementById("output");
const applyBtn = document.getElementById("applyBtn");
const callBtn = document.getElementById("callBtn");
const bindBtn = document.getElementById("bindBtn");
const eventBtn = document.getElementById("eventBtn");
const partialBtn = document.getElementById("partialBtn");

function print(message) {
  output.textContent += message + "\n";
}

function clearOutput() {
  output.textContent = "";
}

const user = {
  name: "Hong gil dong",
};

function introduce(city, hobby) {
  print(`이름: ${this.name},도시 : ${city}, 취미 : ${hobby}`);
}

callBtn.addEventListener("click", function () {
  clearOutput();
  print("[Call 예제]");
  introduce.call(user, "Seoul", "Soccer");
  print("설명:call은 this를 지정하고 즉시 실행합니다");
});

applyBtn.addEventListener("click", function () {
  clearOutput();
  print("[Apply 에제]");
  introduce.apply(user, ["부산", "볼링"]);
  print(
    "설명: apply는 this를 지정하고 즉시 실행하며, 인자는 배열로 전달합니다.",
  );
});

bindBtn.addEventListener("click", function () {
  clearOutput();
  print("[bind 예제]");
  const bind = introduce.bind(user, "뉴욕", "야구");
  user.name = "아이유";
  print("설명: bind는 바로 실행하지 않고 새 함수를 반환합니다.");
  bind();
});
