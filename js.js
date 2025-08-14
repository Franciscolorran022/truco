const maxPoints = 12;
let scores = [0, 0, 0]; // índice 0 não usado
let trucoValue = 1;

// Atualiza o valor do truco
function setTrucoValue(val) {
    trucoValue = val;
    document.getElementById('truco-value-label').textContent = `(Valor atual: ${trucoValue})`;
}

// Atualiza os placares e nomes das equipes
function updateDisplay() {
    document.getElementById('score1').textContent = scores[1];
    document.getElementById('score2').textContent = scores[2];

    // Atualiza nomes das equipes com os jogadores
    let t1p1 = document.getElementById('team1player1').value.trim();
    let t1p2 = document.getElementById('team1player2').value.trim();
    let t2p1 = document.getElementById('team2player1').value.trim();
    let t2p2 = document.getElementById('team2player2').value.trim();

    let t1name = "Equipe 1";
    if (t1p1 || t1p2) t1name = [t1p1, t1p2].filter(Boolean).join(" & ");
    let t2name = "Equipe 2";
    if (t2p1 || t2p2) t2name = [t2p1, t2p2].filter(Boolean).join(" & ");

    document.getElementById('team1name').textContent = t1name;
    document.getElementById('team2name').textContent = t2name;
}

// Altera o placar da equipe
function changeScore(team, delta) {
    scores[team] += delta;
    if (scores[team] < 0) scores[team] = 0;
    if (scores[team] > maxPoints) scores[team] = maxPoints;
    updateDisplay();
    checkWinner();
}

// Reseta o placar da equipe
function resetScore(team) {
    scores[team] = 0;
    updateDisplay();
}

// Verifica se alguém venceu e alerta
function checkWinner() {
    if (scores[1] === maxPoints) {
        setTimeout(() => alert(`${document.getElementById('team1name').textContent} venceu!`), 10);
        scores[1] = 0;
        scores[2] = 0;
        updateDisplay();
    } else if (scores[2] === maxPoints) {
        setTimeout(() => alert(`${document.getElementById('team2name').textContent} venceu!`), 10);
        scores[1] = 0;
        scores[2] = 0;
        updateDisplay();
    }
}

// Atualiza os nomes ao digitar
document.getElementById('team1player1').addEventListener('input', updateDisplay);
document.getElementById('team1player2').addEventListener('input', updateDisplay);
document.getElementById('team2player1').addEventListener('input', updateDisplay);
document.getElementById('team2player2').addEventListener('input', updateDisplay);

updateDisplay();