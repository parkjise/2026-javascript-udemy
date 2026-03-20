const name = '   Park Jise   ';

console.log(name.trim());

console.log(
  '====================================================================================',
);

const email = 'test@gmail.com';
console.log(email.endsWith('gmail.com'));
console.log(
  '====================================================================================',
);
const url = 'https://google.com';
console.log(url.startsWith('https'));

console.log(
  '====================================================================================',
);

const tags = 'javascript,react,node,typescript';
console.log(tags.split(','));

console.log(
  '====================================================================================',
);

const year = '2026';
const month = '03';
const day = '10';

const date = [year, month, day].join('-');
console.log(date);

console.log(
  '====================================================================================',
);

console.log('*'.repeat(5));

console.log(
  '====================================================================================',
);
const order = '15';
console.log(order.padStart(5, '0'));

console.log(
  '====================================================================================',
);

const users = ['Park Jise', 'Kim Minsoo', 'Lee Jieun', 'Park Minji'];

const result07 = users.filter(user => user.toLowerCase().includes('park'));
console.log(result07);

console.log(
  '====================================================================================',
);
const phone = '01012345678';

const result = [phone.slice(0, 3), phone.slice(3, 7), phone.slice(7)].join('-');
console.log(result);

console.log(
  '====================================================================================',
);

const text = 'Hello    World';

console.log(text.replaceAll(' ', ''));

console.log(
  '====================================================================================',
);

const email05 = 'parkjise@gmail.com';

console.log(email05.split('@')[1]);

console.log(
  '====================================================================================',
);

const file = 'profile.image.png';
const result10 = file.split('.').pop();
console.log(result10);
console.log(
  '====================================================================================',
);

const categories = ['javascript', 'react', 'node'];
console.log(categories.join().replaceAll(',', '|'));
console.log(
  '====================================================================================',
);

const phone02 = '01012345678';
const first = phone02.slice(0, 3);
const middle = phone02.slice(3, 7);
const last = phone02.slice(7);
console.log(first + '*'.repeat(4) + last);

console.log(
  '====================================================================================',
);

const title03 = 'JavaScript Master Course';
console.log(title03.toLowerCase().replaceAll(' ', '-'));

console.log(
  '====================================================================================',
);

const query = 'page=1&size=20&sort=desc';

const result08 = query.split('&').reduce((acc, cur) => {
  const [key, value] = cur.split('=');
  acc[key] = value;
  return acc;
}, {});
console.log(result08);

// [page=1,size=20,sort=desc]
// [page,1],[size,20],[sort,desc]

const email02 = 'parkjise@gmail.com';
const result09 = email02.split('@');
const [emailId, domaiAdress] = result09;

console.log(emailId.slice(0, 3) + '*'.repeat(5) + '@' + domaiAdress);

console.log(
  '====================================================================================',
);

const text02 = 'javascript';
console.log(text02.split('').reverse().join(''));
