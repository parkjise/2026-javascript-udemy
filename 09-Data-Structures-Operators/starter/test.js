const emails = [
  'kim@gmail.com',
  'lee@naver.com',
  'park@gmail.com',
  'choi@daum.net',
  'han@naver.com',
];
const domain = emails.map(email => {
  return email.split('@').slice(1).join('');
});
console.log(domain);
console.log(
  '====================================================================================',
);

const myName = 'PARK JI SE';

const lowerCase = myName.toLocaleLowerCase().split(' ').join('-');

console.log(lowerCase);

console.log(
  '====================================================================================',
);

const comment = 'This movie is stupid and boring';
const bannedWords = ['stupid', 'idiot', 'trash'];

const blocked = bannedWords.some(word => comment.includes(word));
console.log(blocked ? '댓글 차단' : '댓글허용');

console.log(
  '====================================================================================',
);

const orderId = 25;
const start = orderId.toString().padStart(6, '0');
console.log(start);

console.log(
  '====================================================================================',
);

const products = [
  { name: 'iPhone', price: 1200 },
  { name: 'iPad', price: 800 },
  { name: 'MacBook', price: 2500 },
];

for (const product of products) {
  const list = product.name.padEnd(12) + product.price;
  console.log(list);
}

console.log(
  '====================================================================================',
);

const rating = 4;

console.log('★'.repeat(rating) + '☆'.repeat(5 - rating));

console.log(
  '====================================================================================',
);

const logs = [
  'ERROR: Disk full',
  'INFO: User login',
  'ERROR: Network timeout',
  'INFO: File uploaded',
];

const error = logs
  .filter(log => log.includes('ERROR'))
  .map(log => log.split(':')[1]);

console.log(error);
console.log(
  '====================================================================================',
);

const word = 'apple banana orange';

console.log(word.split(' '));

console.log(
  '====================================================================================',
);

const word2 = ['apple', 'banana', 'orange'];

console.log(word2.join());

console.log(
  '====================================================================================',
);

const hello = 'Hello World';
console.log(hello.toLowerCase());

console.log(
  '====================================================================================',
);
const javascript = 'javascript';
console.log(javascript.toUpperCase());

console.log(
  '====================================================================================',
);

const word3 = 'hello world';

console.log(word3.includes('world'));

console.log(
  '====================================================================================',
);

const number = '123';
console.log(number.padStart(5, '0'));

console.log(
  '====================================================================================',
);

const number2 = 'hi';
console.log(number2.padEnd(5, '!'));

console.log(
  '====================================================================================',
);

const star = '*';
console.log(star.repeat(10));

console.log(
  '====================================================================================',
);
const abcd = 'a-b-c-d';
console.log(abcd.split('-'));

const date = ['2026', '03', '09'];
console.log(date.join('-'));

console.log(
  '====================================================================================',
);

const email = '   TEST@NAVER.COM   ';

console.log(email.trim().toLowerCase());
console.log(
  '====================================================================================',
);

const skills = 'javascript,react,node,typescript';

console.log(skills.split(','));
console.log(
  '====================================================================================',
);

const file = 'profile.png';
console.log(file.endsWith('.png'));

console.log(
  '====================================================================================',
);

const neweProducts = ['MacBook Pro', 'iPhone 15', 'Galaxy S24', 'MacBook Air'];

const result = neweProducts.filter(text => text.toLowerCase().includes('mac'));
console.log(result);

console.log(
  '====================================================================================',
);
const phone = '01012345678';

const result02 = [
  phone.substring(0, 3),
  phone.substring(3, 7),
  phone.substring(7),
].join('-');
console.log(result02);

console.log(
  '====================================================================================',
);

const title = '  JavaScript Master Course  ';

const result03 = title.trim().toLowerCase().replaceAll(' ', '-');
console.log(result03);

console.log(
  '====================================================================================',
);

const url = 'http://example.com';

const result04 = url.startsWith('https');
console.log(result04);
console.log(
  '====================================================================================',
);

const title02 = '  JavaScript Master Course  ';
const result05 = title02.trim().toLowerCase().replaceAll(' ', '-');

console.log(result05);

console.log(
  '====================================================================================',
);

const email02 = 'parkjise@gmail.com';

const parts = email02.split('@');
console.log(parts);
const [name02, domain02] = parts;
const masking = name02.slice(0, 3).padEnd(8, '*');
console.log(masking + '@' + domain02);

console.log(
  '====================================================================================',
);
const year = '2026';
const month = '3';
const day = '7';

const result06 = [year, month.padStart(2, '0'), day.padStart(2, '0')].join('-');

console.log(result06);
