'use strict';

function calcAge(birthYear) {
  const age = 2026 - birthYear;
  function printAge() {
    const output = `${firstName}, you are ${age}, born in ${birthYear}`;
    console.log(output);
    if (birthYear >= 1981 && birthYear <= 1996) {
      const str = `Oh and you are a millenial,${firstName}`;
      console.log(str);

      function add(a, b) {
        return a + b;
      }

      const output = 'NEW OUTPUT';
      console.log(add(2, 5));
      console.log(output);
    }
  }
  printAge();
  return age;
}

const firstName = 'Jonas';
calcAge(1992);

var me = 'Jonas';
let job = 'teacher';
const year = 1991;

// console.log(addDecl(2, 3));
// console.log(addExpr(2, 3));
// console.log(addArrow(2, 3));

function addDecl(a, b) {
  return a + b;
}

const addExpr = function (a, b) {
  return a + b;
};

const addArrow = (a, b) => {
  a + b;
};

console.log(undefined);

let numProducts = 0;

if (!numProducts) {
  deleteCartList();
}

function deleteCartList() {
  console.log('Delete  df');
}

console.log(undefined);

console.log('=========================================');

const calcAgeOne = function (birthYear) {
  console.log(2037 - birthYear);
  console.log(this);
};

calcAgeOne(1991);

const calcAgeTwo = birthYear => {
  console.log(2037 - birthYear);
  console.log(this);
};

calcAgeTwo(1991);

console.log('=========================================');
const jonas = {
  year: 1991,
  calcAge: function () {
    console.log(this);
    console.log(2037 - this.year);
    const isMillenial = () => {
      console.log(this.year >= 1981 && this.year <= 1996);
    };
    isMillenial();
  },
  greet: () => {
    console.log(this);
    console.log(`Hey ${this.firstName}`);
  },
};

jonas.calcAge();

const matilda = {
  year: 2017,
};

matilda.calcAge = jonas.calcAge;
matilda.calcAge();

const f = { year: 2000 };

f.calcAge = jonas.calcAge;
f.calcAge();

console.log('=========================================');

jonas.greet();
jonas.calcAge();

console.log('=========================================');

const jessica1 = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
};

function marryPerson(originalPerson, newLastName) {
  originalPerson.lastName = newLastName;
  return originalPerson;
}

const marriedJessica = marryPerson(jessica1, 'Davis');

// const marriedJessica = jessica;
// marriedJessica.lastName = 'David';

console.log('Before', jessica1);
console.log('After', marriedJessica);

const jessica2 = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
  familly: ['Alice', 'Bob'],
};

// Shallow copy
const jessicaCopy = { ...jessica2 };
jessicaCopy.lastName = 'Davis';

console.log(jessica2, jessicaCopy);
jessicaCopy.familly.push('Mary');
jessicaCopy.familly.push('John');

console.log('Before', jessica2);
console.log('After', jessicaCopy);

// Deep copy
const jessicaClone = structuredClone(jessica2);
jessicaClone.familly.push('Mary');
jessicaClone.familly.push('John');

console.log('Original', jessica2);
console.log('Clone', jessicaClone);

console.log('=========================================');
const user1 = {
  name: 'Kim',
  address: { city: 'Seoul' }, // 중첩 객체
};

const user2 = { ...user1 }; // 얕은 복사
user2.name = 'Lee'; // 1단계 값은 분리됨
user2.address.city = 'Busan';

console.log(user1.name);
console.log(user1.address.city);
console.log('=========================================');

const arr1 = [{ id: 1 }, { id: 2 }];
const arr2 = arr1.slice(); // 얕은 복사

arr2[0].id = 999;

console.log(arr1[0].id); // 999 (중첩 객체는 공유)

console.log('=========================================');

const deep = {
  name: 'Kim',
  address: { city: 'Seoul' },
  hobbies: ['music', 'car'],
};

const deep2 = structuredClone(deep); // 깊은 복사

deep2.address.city = 'Busan';
deep2.hobbies.push('coding');

console.log(deep.address.city); // "Seoul" (안 바뀜)
console.log(deep.hobbies); // ["music", "car"] (안 바뀜)

console.log('=========================================');
// ===============================
// 얕은복사 vs 반쯤복사 vs 깊은복사 테스트
// ===============================

const 원본학생들 = [
  { 이름: '민수', 필통: { 연필: 1 } },
  { 이름: '영희', 필통: { 연필: 2 } },
];

function 제목(text) {
  console.log('\n==============================');
  console.log(text);
  console.log('==============================');
}

function 상태찍기(label, arr) {
  console.log(label, JSON.stringify(arr, null, 2));
}

// 원본 보호를 위해 매번 새 원본 만들기
function 새원본() {
  return [
    { 이름: '민수', 필통: { 연필: 1 } },
    { 이름: '영희', 필통: { 연필: 2 } },
  ];
}

// 1) 얕은 복사: 배열 껍데기만 새로
제목('1) 얕은 복사: const 복사 = [...원본]');
{
  const 학생들1 = 새원본();
  const 학생들2 = [...학생들1];

  상태찍기('변경 전 (원본)', 학생들1);
  상태찍기('변경 전 (복사)', 학생들2);

  // 복사본에서 수정
  학생들2[0].이름 = '철수';
  학생들2[0].필통.연필 = 999;

  console.log(
    "\n복사본 수정: 학생들2[0].이름='철수', 학생들2[0].필통.연필=999",
  );
  상태찍기('변경 후 (원본)', 학생들1);
  상태찍기('변경 후 (복사)', 학생들2);

  console.log('결과: 원본도 같이 바뀜 (안의 객체/필통을 공유해서)');
}

// 2) 반쯤 복사: 학생 객체는 새로, 필통은 공유
제목('2) 반쯤 복사: const 복사 = 원본.map(s => ({...s}))');
{
  const 학생들1 = 새원본();
  const 학생들2 = 학생들1.map(s => ({ ...s }));

  상태찍기('변경 전 (원본)', 학생들1);
  상태찍기('변경 전 (복사)', 학생들2);

  // 복사본에서 수정
  학생들2[0].이름 = '철수';
  학생들2[0].필통.연필 = 999;

  console.log(
    "\n복사본 수정: 학생들2[0].이름='철수', 학생들2[0].필통.연필=999",
  );
  상태찍기('변경 후 (원본)', 학생들1);
  상태찍기('변경 후 (복사)', 학생들2);

  console.log('결과: 이름은 분리(안 바뀜), 필통은 공유(원본도 바뀜)');
}

// 3) 깊은 복사: structuredClone
제목('3) 깊은 복사: const 복사 = structuredClone(원본)');
{
  const 학생들1 = 새원본();

  // structuredClone 지원 여부 체크
  if (typeof structuredClone !== 'function') {
    console.log('이 환경은 structuredClone을 지원하지 않아요.');
    console.log('대신 JSON 방식(제한 있음)을 아래처럼 쓸 수 있어요:');
    console.log('const 학생들2 = JSON.parse(JSON.stringify(학생들1));');
  } else {
    const 학생들2 = structuredClone(학생들1);

    상태찍기('변경 전 (원본)', 학생들1);
    상태찍기('변경 전 (복사)', 학생들2);

    // 복사본에서 수정
    학생들2[0].이름 = '철수';
    학생들2[0].필통.연필 = 999;

    console.log(
      "\n복사본 수정: 학생들2[0].이름='철수', 학생들2[0].필통.연필=999",
    );
    상태찍기('변경 후 (원본)', 학생들1);
    상태찍기('변경 후 (복사)', 학생들2);

    console.log('결과: 원본은 전혀 안 바뀜 (완전 분리)');
  }
}

제목('끝! 핵심 요약');
console.log('- [...원본]            : 배열만 새로, 안의 객체는 공유');
console.log('- map(s => ({...s}))    : 객체 1단계만 새로, 중첩(필통)은 공유');
console.log('- structuredClone(원본) : 안쪽까지 전부 새로 (진짜 깊은 복사)');
