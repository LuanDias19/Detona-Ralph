/* Classe tem que colocar o ponto
    Id tem que colocar o hashtag 
*/

const state = {
  view: {
    squares: document.querySelectorAll(".square"),
    enemy: document.querySelector(".enemy"),
    timeLeft: document.getElementById("time-left"),
    score: document.getElementById("score"),
    lives: document.querySelector(".menu-lives h2"),
  },

  values: {
    gameVelocity: 1000,
    hitPosition: 0,
    result: 0,
    currentTime: 60,
    lives: 3,
  },

  actions: {
    timerId: null,
    countDownTimerId: null,
  },
};

function playSound(audioName) {
  let audio = new Audio(`src/audios/${audioName}.m4a`);
  audio.volume = 0.2;
  audio.play().catch((err) => {
    console.warn("Erro ao tentar tocar áudio:", err);
  });
}
// ...existing code...

function countDown() {
  state.values.currentTime--;
  state.view.timeLeft.textContent = state.values.currentTime;

  if (state.values.currentTime <= 0) {
    clearInterval(state.actions.countDownTimerId);
    clearInterval(state.actions.timerId);
    endGame();
    alert("Fim de Game! Seu resultado final é: " + state.values.result);
  }

  if (state.values.currentTime === 1) {
    playSound("vitoria");
  }
}

function randomSquare() {
  state.view.squares.forEach((square) => {
    square.classList.remove("enemy");
  });

  let randomNumber = Math.floor(Math.random() * 9);
  let randomSquare = state.view.squares[randomNumber];
  randomSquare.classList.add("enemy");
  state.values.hitPosition = randomSquare.id;
}

function addListenerHitBox() {
  state.view.squares.forEach((square) => {
    square.addEventListener("mousedown", () => {
      if (square.id === state.values.hitPosition) {
        state.values.result++;
        state.view.score.textContent = state.values.result;
        state.values.hitPosition = null;
        playSound("hit");
      } else {
        state.values.lives--;
        state.view.lives.textContent = "X" + state.values.lives;
        playSound("error");

        if (state.values.lives == 0) {
          playSound("game-over");
          clearInterval(state.actions.countDownTimerId);
          clearInterval(state.actions.timerId);
          endGame();
          alert("Game Over! Seu resultado final é: " + state.values.result);
        }
      }
    });
  });
}

function startGame() {
  // evita iniciar mais de uma vez
  if (state.actions.timerId || state.actions.countDownTimerId) return;

  // inicia intervalos
  state.actions.timerId = setInterval(randomSquare, state.values.gameVelocity);
  state.actions.countDownTimerId = setInterval(countDown, 1000);

  // desativa o botão Start
  document.getElementById("start-btn").disabled = true;
}

function restartGame() {
  // limpa intervalos antigos
  clearInterval(state.actions.timerId);
  clearInterval(state.actions.countDownTimerId);
  state.actions.timerId = null;
  state.actions.countDownTimerId = null;

  // reseta valores
  state.values.result = 0;
  state.values.currentTime = 60;
  state.values.lives = 3;

  // atualiza interface
  state.view.score.textContent = state.values.result;
  state.view.timeLeft.textContent = state.values.currentTime;
  state.view.lives.textContent = "X" + state.values.lives;

  // limpa inimigos
  state.view.squares.forEach((sq) => sq.classList.remove("enemy"));
  state.values.hitPosition = null;

  // reabilita botão Start
  document.getElementById("start-btn").disabled = false;
  document.querySelector(".panel").classList.remove("disabled");
}

document.getElementById("start-btn").addEventListener("click", startGame);
document.getElementById("restart-btn").addEventListener("click", restartGame);

function endGame() {
  clearInterval(state.actions.countDownTimerId);
  clearInterval(state.actions.timerId);
  state.actions.countDownTimerId = null;
  state.actions.timerId = null;

  document.querySelector(".panel").classList.add("disabled"); // 👈 bloqueia cliques
}

function initialize() {
  state.view.lives.textContent = "X" + state.values.lives;
  addListenerHitBox();
}

initialize();
