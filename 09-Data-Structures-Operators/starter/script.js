'use strict';

// Data needed for a later exercise
const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

// const italianFoods = new Set([
//   'pasta',
//   'gnocchi',
//   'tomatoes',
//   'olive oil',
//   'garlic',
//   'basil',
// ]);

// const mexicanFoods = new Set([
//   'tortillas',
//   'beans',
//   'rice',
//   'tomatoes',
//   'avocado',
//   'garlic',
// ]);

// Data needed for first part of the section
const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],
  openingHours: {
    thu: {
      open: 12,
      close: 22,
    },
    fri: {
      open: 11,
      close: 23,
    },
    sat: {
      open: 0, // Open 24 hours
      close: 24,
    },
  },

  order: function (starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },

  orderDelivery: function ({
    starterIndex = 1,
    mainIndex = 0,
    itme = '20:00',
    address,
  } = {}) {
    console.log(
      `Order received ! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to ${address} at ${itme}`,
    );
  },

  orderPasta: function (ing1, ing2, ing3) {
    console.log(`Here is your declicious pasta with ${ing1},${ing2},${ing3} `);
  },

  orderPizza: function (mainIngredient, ...otherIngredients) {
    console.log(mainIngredient);
    console.log(otherIngredients);
  },
};

restaurant.orderDelivery({
  time: '22:30',
  address: 'Via del Sole, v21',
  mainIndex: 2,
  startIndex: 2,
});

restaurant.orderDelivery({
  address: 'Via del Sole, v2',
  starterIndex: 1,
});

const arr = [2, 3, 4];
const a = arr[0];
const b = arr[1];
const c = arr[2];

const [x, y, z] = arr;

console.log(a, b, c);
console.log(x, y, z);
console.log(arr);

let [first, , second] = restaurant.categories;

console.log(first, second);

// const temp = first;
// first = second;
// second = temp;

[first, second] = [second, first];
console.log(first, second);

console.log(restaurant.order(2, 0));

const [starter, main] = restaurant.order(2, 0);
console.log(starter, main);

const nested = [2, 4, [5, 6]];
const [i, , j] = nested;
console.log(i, j);

const [aa, , [bb, cc]] = nested;
console.log(aa, bb, cc);

const [p = 1, q = 1, r = 1] = [8];
console.log(p, q, r);

const { name, openingHours, categories } = restaurant;

console.log(name, openingHours, categories);

const {
  name: restaurantName,
  openingHours: hours,
  categories: tags,
} = restaurant;

console.log(restaurantName, hours, tags);

const { menu = [], starterMenu: starters = [] } = restaurant;
console.log(menu, starters);

let a1 = 111;
let b1 = 999;
const obj = { a1: 23, b1: 7, c1: 14 };

({ a1, b1 } = obj);

console.log(a1, b1);

const {
  fri: { open, close },
} = openingHours;
console.log(open, close);

const arr1 = [7, 8, 9];
const badNewArr = [1, 2, arr1[0], arr1[1], arr1[2]];
console.log(badNewArr);

const newArr = [1, 2, ...arr1];
console.log(newArr);
console.log(...newArr);

const newMenu = [...restaurant.mainMenu, 'Gnocci'];
console.log(newMenu);

const mainMenuCopy = [...restaurant.mainMenu];
const menu1 = [...restaurant.starterMenu, ...restaurant.mainMenu];
console.log(menu1);

const str = 'Jonas';
const letters = [...str, ' ', 'S.'];
console.log(letters);
console.log(...letters);

// const ingredients = [
//   prompt("Let's make pasta ! Ingredient 1 ?"),
//   prompt('Ingredient 2 ?'),
//   prompt('Ingredient 3 ?'),
// ];

// console.log(ingredients);

// restaurant.orderPasta(ingredients[0], ingredients[1], ingredients[2]);
// restaurant.orderPasta(...ingredients);

const newRestaurant = { foundeIn: 1998, ...restaurant, founder: 'Guiseppe' };
console.log(newRestaurant);

const restaurantCopy = { ...restaurant };
restaurantCopy.name = 'Park jise';
console.log(restaurantCopy.name);
console.log(restaurant.name);

console.log('=========================================================');
const newArray = [1, 2, ...[3, 4]];
console.log(newArray);
console.log('=========================================================');
const [a11, b11, ...other] = [1, 2, 3, 4, 5];
console.log(a11, b11, ...other);
console.log('=========================================================');
const [pizza, risoto, ...otherFood] = [
  ...restaurant.mainMenu,
  ...restaurant.starterMenu,
];

console.log(pizza, risoto, otherFood);

console.log('=========================================================');

const { sat, ...weekdays } = restaurant.openingHours;
console.log(weekdays);
console.log('=========================================================');

const add = function (...numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) sum += numbers[i];
  console.log(sum);
};

add(2, 3);
add(5, 3, 7, 2);
add(8, 2, 5, 3, 2, 1, 4);

console.log('=========================================================');
const x1 = [5, 10, 7];
add(...x1);

console.log('=========================================================');

restaurant.orderPizza('mushrooms', 'onion', 'olives', 'spinach');
console.log('=========================================================');
restaurant.orderPizza('mushrooms');

console.log('=========================================================');

const rest1 = {
  name: '미각',
  numGuests: 0,
};

const rest2 = {
  name: '한갑루',
  owner: '백형길',
};

// rest1.numGuests = rest1.numGuests || 10;
// rest2.numGuests = rest2.numGuests || 20;

rest1.numGuests ??= 10;
rest2.numGuests ??= 20;

rest1.owner &&= 'ANONYMOUS';
rest2.owner &&= 'ANONYMOUS';

console.log(rest1);
console.log(rest2);

console.log(
  '=========================2026-02-11================================',
);

const myMenu = [...restaurant.starterMenu, ...restaurant.mainMenu];

for (const item of myMenu) {
  console.log(item);
}
console.log(
  '=========================2026-02-11================================',
);
for (const [i, el] of myMenu.entries()) {
  console.log(`${i + 1}  : ${el}`);
}

const days = ['mon', '', '', '', '', '', '', ''];

const users = [
  {
    name: 'Jonas',
    email: 'hello@jonas.io',
  },
];
const users1 = [];

console.log(users[0]?.name ?? 'user Array empty');

if (users1.length > 0) {
  console.log(users[0].name);
} else {
  console.log('user Array empty');
}

const orderSet = new Set([
  'Pasta',
  'Pizza',
  'Pizza',
  'Risotto',
  'Pasta',
  'Pizza',
]);

console.log(orderSet);
console.log(orderSet.size);
console.log(orderSet.has('Pizza'));
console.log(orderSet.has('Bread'));
orderSet.add('Garli Bread');
orderSet.add('Garli Bread');
// orderSet.delete('Risotto');
// orderSet.clear();
console.log(orderSet);
for (const order of orderSet) console.log(order);
console.log(new Set('Parkjise'));

console.log(
  '====================================================================================',
);

const staff = ['Waiter', 'Chef', 'Waiter', 'Manager', 'Chef', 'Waiter'];
const staffUnique01 = new Set(staff);
const staffUnique02 = [...new Set(staff)];
console.log(staffUnique01);

const italianFoods = new Set([
  'pasta',
  'gnocchi',
  'tomatoes',
  'olive oil',
  'garlic',
  'basil',
]);

const mexicanFoods = new Set([
  'tortillas',
  'beans',
  'rice',
  'tomatoes',
  'avocado',
  'garlic',
]);

const commonFoods = italianFoods.intersection(mexicanFoods);

console.log('intersection : ', commonFoods);
console.log([...commonFoods]);
console.log(
  '====================================================================================',
);
const italianMexicanFusion = italianFoods.union(mexicanFoods);
console.log('Union : ', italianMexicanFusion);
console.log(
  '====================================================================================',
);
console.log([...italianMexicanFusion]);
console.log([new Set([...italianFoods, ...mexicanFoods])]);

const uniqueItalianFoods = italianFoods.difference(mexicanFoods);
console.log('Difference italian: ', uniqueItalianFoods);

console.log(
  '====================================================================================',
);

const uniqueMexicanFoods = mexicanFoods.difference(italianFoods);
console.log('Difference Mexican: ', uniqueMexicanFoods);

console.log(
  '====================================================================================',
);

const rest = new Map();
rest.set('name', 'Classico Italiano');
rest.set(1, 'Firenze,Italy');
console.log(rest.set(2, 'Lisbon,Portugal'));

console.log(
  '====================================================================================',
);

rest
  .set('categories', ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'])
  .set('open', 11)
  .set('close', 23)
  .set(true, 'We are open : D')
  .set(false, 'We are closed :(');

console.log(rest.get('name'));
console.log(rest.get(true));
console.log(rest.get(1));
console.log(
  '====================================================================================',
);

const time = 21;

console.log(rest.get(time > rest.get('open') && time < rest.get('close')));
console.log(
  '====================================================================================',
);

console.log(rest.get('categories'));
rest.delete(2);
// rest.clear();
const arr_test = [1, 2];
rest.set(arr_test, 'Test');
rest.set(document.querySelector('h1'), 'Heading');
rest.set([1, 2], 'Test');
console.log(rest);
console.log(rest.size);
console.log(
  '====================================================================================',
);

console.log(rest.get(arr_test));

console.log(
  '====================================================================================',
);

const question = new Map([
  ['question', 'What is the best programming language in the world?'],
  [1, 'C'],
  [2, 'Java'],
  [3, 'JavaScript'],
  ['correct', 3],
  [true, 'Correct '],
  [false, 'Try again!'],
]);

console.log(question);
console.log(Object.entries(openingHours));

const hourMap = new Map(Object.entries(openingHours));

console.log(hourMap);

console.log(question.get('question'));
for (const [key, value] of question) {
  if (typeof key === 'number') {
    console.log(`answer ${key} : ${value}`);
  }
}

// const answer = Number(prompt('Your answer'));
const answer = 3;
console.log(answer);

console.log(question.get(question.get('correct') === answer));

console.log([...question]);
console.log(...question);
console.log([...question.entries()]);
// console.log([...question.key()]);
console.log([...question.values()]);
console.log(
  '====================================================================================',
);
// Coding Challenge #3

/* 
Let's continue with our football betting app! This time, we have a map with a log of the events that happened during the game. The values are the events themselves, and the keys are the minutes in which each event happened (a football game has 90 minutes plus some extra time).

1. Create an array 'events' of the different game events that happened (no duplicates)
2. After the game has finished, is was found that the yellow card from minute 64 was unfair. So remove this event from the game events log.
3. Print the following string to the console: "An event happened, on average, every 9 minutes" (keep in mind that a game has 90 minutes)
4. Loop over the events and log them to the console, marking whether it's in the first half or second half (after 45 min) of the game, like this:
      [FIRST HALF] 17: ⚽️ GOAL

GOOD LUCK 😀
*/

const gameEvents = new Map([
  [17, '⚽️ GOAL'],
  [36, '🔁 Substitution'],
  [47, '⚽️ GOAL'],
  [61, '🔁 Substitution'],
  [64, '🔶 Yellow card'],
  [69, '🔴 Red card'],
  [70, '🔁 Substitution'],
  [72, '🔁 Substitution'],
  [76, '⚽️ GOAL'],
  [80, '⚽️ GOAL'],
  [92, '🔶 Yellow card'],
]);

const events = [...new Set(gameEvents.values())];
gameEvents.delete(64);
console.log(
  `An event happened, on average, every ${90 / gameEvents.size} minutes`,
);

const newTime = [...gameEvents.keys()].pop();
console.log(
  `An event happened, on average, every ${newTime / gameEvents.size} minutes`,
);

for (const [min, event] of gameEvents) {
  const half = min <= 45 ? 'FIRST' : 'SECOND';
  console.log(`[${half} HALF] ${min} : ${event}`);
}

console.log(
  '====================================================================================',
);

const airline = 'TAP air Portugal';
const plane = 'A320';
console.log(plane[0]);
console.log(airline.length);
console.log(airline.indexOf('r'));
console.log(airline.lastIndexOf('r'));
console.log(airline.indexOf('Portugal'));
console.log(airline.slice(4));
console.log(airline.slice(6, 12));
console.log(airline.slice(0, airline.indexOf(' ')));
console.log(airline.slice(airline.lastIndexOf(' ') + 1));
console.log(airline.slice(-2));
console.log(airline.slice(1, -1));

const checkMiddleSeat = function (seat) {
  // B and E are middle seats
  const s = seat.slice(-1);
  if (s === 'B' || s === 'E') console.log('You got the middle seat');
  else console.log('You got lucky');
};

checkMiddleSeat('11B');
checkMiddleSeat('23C');
checkMiddleSeat('3E');

console.log(new String('jonas'));
console.log(typeof new String('jonas'));
console.log(typeof new String('jonas').slice(2));
console.log(
  '====================================================================================',
);
console.log(airline.toLowerCase());
console.log(airline.toUpperCase());

console.log(
  '====================================================================================',
);

const passenger = 'pArKJisE';
const passengerLower = passenger.toLowerCase();
const passengerCorrect = passenger[0].toUpperCase() + passengerLower.slice(1);
console.log(passengerCorrect);

console.log(
  '====================================================================================',
);

const email = 'monories@naver.com';
const loginEamil = '  Monories@naver.com \n';

const lowerEmail = loginEamil.toLowerCase();
const trimmedEmail = lowerEmail.trim();
console.log(trimmedEmail);

const normalizeEmail = loginEamil.toLowerCase().trim();
console.log(normalizeEmail);

console.log(email === normalizeEmail);

console.log(
  '====================================================================================',
);

const priceGB = '288,97 E';
const priceUS = priceGB.replace('E,', '$').replace(',', '.');
console.log(priceUS);

const announcement =
  'All passengers come to boarding door 23. Boarding door 23!';
console.log(announcement.replace('door', 'gate'));
console.log(announcement.replace(/door/g, 'gate'));
console.log(announcement.replaceAll('door', 'gate'));

console.log(
  '====================================================================================',
);

const incheonPlane = 'Airbus A320neo';
console.log(incheonPlane.includes('A320'));
console.log(incheonPlane.includes('Boeing'));
console.log(incheonPlane.startsWith('Air'));

if (incheonPlane.startsWith('Airbus') && incheonPlane.endsWith('neo')) {
  console.log('Part of the NEW Airbus family');
}

const checkBaggage = function (items) {
  // baggage
  // 인자들을 다 소문자로 변경
  // knife 혹은 gun이 포함되었으면
  // You are NOT allowed on board
  // 아무것도 포함되어있지 않다면 'Welcome aboard!

  const baggage = items.toLowerCase();
  if (baggage.includes('knife') || baggage.includes('gun')) {
    console.log('You are NOT allowed on board');
  } else {
    console.log('Welcome aboard!');
  }
};

checkBaggage('I have a laptop,some Food and a pocket Knife');
checkBaggage('Socks and camera');
checkBaggage('Got some snacks and a gun for protection');

console.log(
  '====================================================================================',
);

console.log('a+very+nice+string'.split('+'));
console.log('Jonas Schmedtmann'.split(' '));

const [firstName, lastName] = 'Jonas Schmedtmann'.split(' ');
console.log(firstName);

console.log(
  '====================================================================================',
);

const newName = ['Mr.', firstName, lastName.toUpperCase()].join(' ');
console.log(newName);

console.log(
  '====================================================================================',
);

const capitalizeName = function (name) {
  const names = name.split(' ');
  const namesUpper = [];
  for (const n of names) {
    // namesUpper.push(n[0].toUpperCase() + n.slice(1));
    namesUpper.push(n.replace(n[0], n[0].toUpperCase()));
  }
  console.log(namesUpper.join(' '));
};

capitalizeName('jessica ann smith davis');
capitalizeName('jonas Schmedtmann');

const message = 'Go to gate 23!';
console.log(message.padStart(25, '+').padEnd(30, '+'));
console.log('Jonas'.padStart(25, '+').padEnd(30, '+'));

const maskCreditCard = function (number) {
  const str = number + '';
  const last = str.slice(-4);
  return last.padStart(str.length, '*');
};

console.log(maskCreditCard(646587896));
console.log(maskCreditCard(43374844884444444774));
console.log(maskCreditCard('365948484455558844'));

const message2 = 'Bad waether... All Departues Delayed...';

console.log(message2.repeat(5));

const planesInLine = function (n) {
  console.log(`There are ${n} planes in line ${'1'.repeat(n)}`);
};

planesInLine(5);
planesInLine(3);
planesInLine(12);

console.log(
  '====================================================================================',
);

const newFlights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

// 🔴 Delayed Departure from FAO to TXL (11h25)
//              Arrival from BRU to FAO (11h45)
//   🔴 Delayed Arrival from HEL to FAO (12h05)
//            Departure from FAO to LIS (12h30)

console.log(newFlights.split('+'));
console.log(
  '====================================================================================',
);

const getCode = str => {
  str.slice(0, 3).toUpperCase();
};

for (const flight of newFlights.split('+')) {
  const [type, from, to, time] = flight.split(';');
  const output =
    `${type.startsWith('Delayed') ? '🔴' : ''} ${type.replaceAll('_', ' ')} ${getCode(from)}  ${getCode(to)} (${time.replace(':', 'h')})`.padStart(
      36,
    );
  console.log(output);
}
console.log(
  '====================================================================================',
);
