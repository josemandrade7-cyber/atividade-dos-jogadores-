let teamA = '';
let teamB = '';
let scoreA = 0;
let scoreB = 0;
let history = [];

const form = document.getElementById('teamForm');
const nameA = document.getElementById('nameA');
const nameB = document.getElementById('nameB');
const scoreDisplayA = document.getElementById('scoreA');
const scoreDisplayB = document.getElementById('scoreB');
const historyList = document.getElementById('history');
const scoreboard = document.getElementById('scoreboard');
const historySection = document.getElementById('historySection');
const controls = document.getElementById('controls');
const resetButton = document.getElementById('reset');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  teamA = document.getElementById('teamA').value.trim();
  teamB = document.getElementById('teamB').value.trim();
  if (!teamA || !teamB) return alert("Preencha os nomes das equipes!");

  nameA.textContent = teamA;
  nameB.textContent = teamB;

  form.classList.add('hidden');
  scoreboard.classList.remove('hidden');
  historySection.classList.remove('hidden');
  controls.classList.remove('hidden');
});

function updateScore(team, value) {
  const now = new Date();
  const time = now.toLocaleTimeString('pt-BR', { hour12: false });

  if (team === 'A') {
    scoreA += value;
    if (scoreA < 0) scoreA = 0;
    scoreDisplayA.textContent = scoreA;
    addHistory(`${teamA} marcou ${value > 0 ? '+' + value : value} — Total: ${scoreA} (${time})`);
  } else {
    scoreB += value;
    if (scoreB < 0) scoreB = 0;
    scoreDisplayB.textContent = scoreB;
    addHistory(`${teamB} marcou ${value > 0 ? '+' + value : value} — Total: ${scoreB} (${time})`);
  }
}

function addHistory(eventText) {
  history.push(eventText);
  const li = document.createElement('li');
  li.textContent = eventText;
  historyList.prepend(li);
}

resetButton.addEventListener('click', () => {
  if (confirm("Deseja reiniciar o placar?")) {
    scoreA = 0;
    scoreB = 0;
    history = [];
    scoreDisplayA.textContent = 0;
    scoreDisplayB.textContent = 0;
    historyList.innerHTML = '';
  }
});
