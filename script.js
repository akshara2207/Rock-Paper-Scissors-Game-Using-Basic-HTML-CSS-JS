const buttons = document.querySelectorAll('.buttons button');
const resultDiv = document.getElementById('result');
const scoreDiv = document.getElementById('score');
const resetBtn = document.getElementById('resetBtn');

let wins = 0;
let losses = 0;
let ties = 0;

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const playerMove = button.dataset.move;
    const computerMove = getComputerMove();
    const result = getResult(playerMove, computerMove);

    updateScore(result);
    resultDiv.textContent = `You picked ${playerMove}. Computer picked ${computerMove}. ${result}`;
  });
});

resetBtn.addEventListener('click', () => {
  wins = 0;
  losses = 0;
  ties = 0;
  updateScoreDisplay();
  resultDiv.textContent = 'Make your move!';
});

function getComputerMove() {
  const moves = ['Rock', 'Paper', 'Scissors'];
  return moves[Math.floor(Math.random() * moves.length)];
}

function getResult(player, computer) {
  if (player === computer) return 'Tie';
  if (
    (player === 'Rock' && computer === 'Scissors') ||
    (player === 'Paper' && computer === 'Rock') ||
    (player === 'Scissors' && computer === 'Paper')
  ) return 'You Win';
  return 'You Lose';
}

function updateScore(result) {
  if (result === 'You Win') wins++;
  else if (result === 'You Lose') losses++;
  else ties++;

  updateScoreDisplay();
}

function updateScoreDisplay() {
  scoreDiv.textContent = `Wins: ${wins} | Losses: ${losses} | Ties: ${ties}`;
}
