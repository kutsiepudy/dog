import { DIALOGUE_POOL } from "./dialogue.js";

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
const dialogueBox = document.getElementById("dialogue");
const buttons = document.getElementById("controls");
const praise = document.getElementById("praiseBtn");
const scold = document.getElementById("scoldBtn");

const sprites = {
  GOOD_ENDING: "sprites/good_ending.png",
  VERY_HAPPY:  "sprites/very_good_boy.png",
  HAPPY:       "sprites/good_boy.png",
  NEUTRAL:     "sprites/nuetral_boy.png",
  UNSETTLED:   "sprites/bad_boy.png",
  CORRUPTED:   "sprites/very_bad_boy.png",
  BAD_ENDING:  "sprites/bad_ending.png"
};

let lastLine = "";

function getRandomDialogue(stage, action) {
  const stageData = DIALOGUE_POOL[stage];
  if (!stageData) return "";

  const lines = stageData[action] || [];
  if (lines.length === 0) return "";
  if (lines.length === 1) return lines[0];

  let chosen;
  do {
    chosen = lines[Math.floor(Math.random() * lines.length)];
  } while (chosen === lastLine);

  lastLine = chosen;
  return chosen;
}

function render(state, action) {
  if (!state) return;

  dog.src = sprites[state.stage];

  const lineType = state.gameOver ? "ending" : action;
  dialogueBox.textContent = getRandomDialogue(state.stage, lineType);

  if (state.gameOver) {
    buttons.innerHTML = '<button onclick="location.reload()">PLAY AGAIN</button>';
  }
}
praise.addEventListener("click", () => {
  const state = dogGame.praise();
  render(state, "praise");
});

scold.addEventListener("click", () => {
  const state = dogGame.scold();
  render(state, "scold");
});

render(dogGame.checkState(), "start");

