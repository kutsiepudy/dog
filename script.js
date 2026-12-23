const dogGame = {
  score: 0,
  maxGood: 5,
  maxEvil: -5,
  isGameOver: false,

  getStage() {
    if (this.score >= this.maxGood) return "GOOD_ENDING";
    if (this.score <= this.maxEvil) return "BAD_ENDING";
    if (this.score >= 3) return "VERY_HAPPY";
    if (this.score > 0) return "HAPPY";
    if (this.score === 0) return "NEUTRAL";
    if (this.score >= -2) return "UNSETTLED";
    return "CORRUPTED";
  },

  praise() {
    if (this.isGameOver) return;
    this.score++;
    return this.checkState();
  },

  scold() {
    if (this.isGameOver) return;
    this.score--;
    return this.checkState();
  },

  checkState() {
    const stage = this.getStage();

    if (stage === "GOOD_ENDING" || stage === "BAD_ENDING") {
      this.isGameOver = true;
    }

    return {
      score: this.score,
      stage: stage,
      gameOver: this.isGameOver
    };
  },

  reset() {
    this.score = 0;
    this.isGameOver = false;
    return this.checkState();
  }
};

const dog = document.getElementById("sprite");
const buttons = document.getElementById("controls");
const praise = document.getElementById("praiseBtn");
const scold = document.getElementById("scoldBtn");

const sprites = {
  GOOD_ENDING: "/sprites/good_ending.png",
  VERY_HAPPY: "/sprites/very_good_boy.png",
  HAPPY: "/sprites/good_boy.png",
  NUETRAL: "/sprites/nuetral_boy.png",
  UNSETTLED: "/sprites/bad_boy.png",
  CORRUPTED: "/sprites/very_bad_boy.png",
  BAD_ENDING: "/sprites/bad_ending.png"
};

function render(state) {
  if (!state) return;

  sprite.src = sprites[state.stage];

  if (state.gameOver) {
    controls.innerHTML = '<button onclick="location.reload()">PLAY AGAIN</button>';
  };
};

praiseBtn.addEventListener("click", () => {
  const state = dogGame.praise();
  render(state);
});

scoldBtn.addEventListener("click", () => {
  const state = dogGame.scold();
  render(state);
});

render(dogGame.checkState());
