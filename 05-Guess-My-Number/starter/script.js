'use strict';

let initScore = 20;
let highScore = 0;
const number = document.querySelector('.number');
const score = document.querySelector('.score');
const guess = document.querySelector('.guess');
const message = document.querySelector('.message');
const againBtn = document.querySelector('.again');
let randomNumber = Math.trunc(Math.random() * 20 + 1);
console.log('정답은', randomNumber);
const highScoreEl = document.querySelector('.highscore');
const check = document.querySelector('.check');

// 메세지 함수
const displayMessage = msg => {
  message.textContent = msg;
};

check.addEventListener('click', () => {
  const guessNumber = Number(guess.value);

  if (!guessNumber) {
    message.textContent = 'No Number....';
  } else if (guessNumber === randomNumber) {
    // message.textContent = 'Correct Number';
    displayMessage('Correct Number');
    number.textContent = randomNumber;
    document.body.style.backgroundColor = '#60b347';
    number.style.width = '30rem';
    if (initScore > highScore) {
      highScore = initScore;
      highScoreEl.textContent = highScore;
    }
  } else if (guessNumber !== randomNumber) {
    if (initScore > 1) {
      message.textContent = guessNumber > randomNumber ? 'Too High' : 'Too Low';
      initScore--;
      score.textContent = initScore;
    } else {
      // message.textContent = 'You Lost the Game';
      displayMessage('You Lost the Game');
      score.textContent = 0;
    }
  }
  // else if (guessNumber > randomNumber) {
  //   if (initScore > 1) {
  //     message.textContent = 'Too High';
  //     initScore--;
  //     score.textContent = initScore;
  //   } else {
  //     message.textContent = 'You Lost the Game';
  //     score.textContent = 0;
  //   }
  // } else if (guessNumber < randomNumber) {
  //   if (initScore > 1) {
  //     message.textContent = 'Too Low';
  //     initScore--;
  //     score.textContent = initScore;
  //   } else {
  //     message.textContent = 'You Lost the Game';
  //     score.textContent = 0;
  //   }
  // }
});

againBtn.addEventListener('click', () => {
  initScore = 20;
  randomNumber = Math.trunc(Math.random() * 20 + 1);
  // message.textContent = 'Start guessing...';
  displayMessage('Start guessing...');
  score.textContent = initScore;
  number.textContent = '?';
  guess.value = '';
  document.body.style.backgroundColor = '#222';
  number.style.width = '15rem';
});
