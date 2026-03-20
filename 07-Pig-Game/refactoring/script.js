'use strict';
const players = [
  document.querySelector('.player--0'),
  document.querySelector('.player--1'),
];

const scoresEl = [
  document.getElementById('score--0'),
  document.getElementById('score--1'),
];

const currentEl = [
  document.getElementById('current--0'),
  document.getElementById('current--1'),
];

const diceEl = document.querySelector('.dice');
const btnNewEl = document.querySelector('.btn--new');
const btnRollEl = document.querySelector('.btn--roll');
const btnHoldEl = document.querySelector('.btn--hold');

// Game State
let scores;
let currentScore;
let activePlayer;
let playing;

// Function
const initGame = () => {
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  scoresEl.forEach(score => {
    score.textContent = 0;
  });

  currentEl.forEach(current => {
    current.textContent = 0;
  });

  diceEl.classList.add('hidden');
  players.forEach(player => {
    player.classList.remove('player--winner');
  });
  players[0].classList.add('player--active');
  players[1].classList.remove('player--active');
};

const switchPlayer = () => {
  currentEl[activePlayer].textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  players[0].classList.toggle('player--active');
  players[1].classList.toggle('player--active');
};

// EVENTS
btnRollEl.addEventListener('click', () => {
  if (!playing) return;

  const dice = Math.trunc(Math.random() * 6) + 1;
  diceEl.classList.remove('hidden');
  diceEl.src = `dice-${dice}.png`;

  if (dice !== 1) {
    currentScore += dice;
    currentEl[activePlayer].textContent = currentScore;
  } else {
    switchPlayer();
  }
});

btnHoldEl.addEventListener('click', () => {
  if (!playing) return;
  scores[activePlayer] += currentScore;
  scoresEl[activePlayer].textContent = scores[activePlayer];

  if (scores[activePlayer] >= 20) {
    playing = false;
    diceEl.classList.add('hidden');
    players[activePlayer].classList.add('player--winner');
    players[activePlayer].classList.add('player--active');
  } else {
    switchPlayer();
  }
});

btnNewEl.addEventListener('click', initGame);

initGame();
