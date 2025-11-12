// ==========================================
// Simon Says Game - Pure JavaScript Logic
// ==========================================

// Select all game elements
const pads = document.querySelectorAll('.pad');
const startBtn = document.getElementById('start');
const resetBtn = document.getElementById('reset');
const levelDisplay = document.getElementById('level');
const bestDisplay = document.getElementById('best');
const modal = document.getElementById('modal');
const finalLevel = document.getElementById('finalLevel');
const playAgain = document.getElementById('playAgain');

// Game state variables
let sequence = [];
let userSequence = [];
let level = 0;
let best = localStorage.getItem('bestScore') || 0;
bestDisplay.textContent = best;

// Function: Generate random next color
function nextSequence() {
  const colors = ['red', 'green', 'blue', 'yellow'];
  const randomColor = colors[Math.floor(Math.random() * 4)];
  sequence.push(randomColor);
  level++;
  levelDisplay.textContent = level;
  playSequence();
}

// Function: Play current sequence visually
function playSequence() {
  let delay = 0;
  sequence.forEach(color => {
    setTimeout(() => flash(color), delay);
    delay += 600;
  });
  userSequence = [];
}

// Function: Flash a color pad
function flash(color) {
  const pad = document.getElementById(color);
  pad.classList.add('active');
  setTimeout(() => pad.classList.remove('active'), 300);
}

// Function: Check user clicks
function checkUserInput(color) {
  userSequence.push(color);
  const currentIndex = userSequence.length - 1;

  // Wrong input → reset game
  if (userSequence[currentIndex] !== sequence[currentIndex]) {
    alert('❌ Wrong move! Try again.');
    resetGame();
    return;
  }

  // If correct and complete → next level
  if (userSequence.length === sequence.length) {
    setTimeout(nextSequence, 800);
  }
}

// Function: Start game
function startGame() {
  sequence = [];
  userSequence = [];
  level = 0;
  nextSequence();
}

// Function: Reset game
function resetGame() {
  sequence = [];
  userSequence = [];
  level = 0;
  levelDisplay.textContent = 0;
}

// Function: Show win modal
function showWinModal() {
  modal.style.display = 'flex';
  finalLevel.textContent = level;

  if (level > best) {
    best = level;
    localStorage.setItem('bestScore', best);
  }
  bestDisplay.textContent = best;
}

// Event listeners
startBtn.addEventListener('click', startGame);
resetBtn.addEventListener('click', resetGame);

// Handle pad clicks
pads.forEach(pad => {
  pad.addEventListener('click', () => {
    const color = pad.id;
    flash(color);
    checkUserInput(color);

    // Winning condition
    if (level >= 10) showWinModal();
  });
});

// Play again button
playAgain.addEventListener('click', () => {
  modal.style.display = 'none';
  startGame();
});
