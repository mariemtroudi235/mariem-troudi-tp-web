const choices = ["Rock", "Paper", "Scissors"];
// Each move beats one other move
const beats = { Rock: "Scissors", Paper: "Rock", Scissors: "Paper" };

// Returns "win", "lose" or "draw" for the player
function getResult(player, computer) {
  if (player === computer) return "draw";
  return beats[player] === computer ? "win" : "lose";
}

// Everything below works with the page
if (typeof document !== "undefined") {
  const buttons = document.querySelectorAll(".choice");
  const modeBox = document.getElementById("first-to-five");
  const message = document.getElementById("message");
  const moves = document.getElementById("moves");
  const historyList = document.getElementById("history-list");

  let playerScore = 0;
  let computerScore = 0;
  let round = 0;

  function showScores() {
    document.getElementById("player-score").textContent = playerScore;
    document.getElementById("computer-score").textContent = computerScore;
  }

  function showMessage(text, style) {
    message.textContent = text;
    message.className = style;
    void message.offsetWidth; // restarts the animation
    message.classList.add("pop");
  }

  function play(player) {
    const computer = choices[Math.floor(Math.random() * 3)];
    const result = getResult(player, computer);
    const texts = { win: "You Win", lose: "You Lose", draw: "Draw" };

    if (result === "win") playerScore++;
    if (result === "lose") computerScore++;
    round++;

    showScores();
    moves.textContent = "You: " + player + " | Computer: " + computer;
    showMessage(texts[result], result);

    // Add the newest round at the top of the history
    const item = document.createElement("li");
    item.className = result;
    item.textContent = "Round " + round + ": " + player + " vs " + computer + " (" + texts[result] + ")";
    historyList.prepend(item);

    // First to 5: stop the game when someone reaches 5
    if (modeBox.checked && (playerScore === 5 || computerScore === 5)) {
      const playerWon = playerScore === 5;
      showMessage(playerWon ? "You Win the match! 🏆" : "You Lose the match!", playerWon ? "win" : "lose");
      buttons.forEach(function (b) { b.disabled = true; });
    }
  }

  function reset() {
    playerScore = 0;
    computerScore = 0;
    round = 0;
    showScores();
    historyList.innerHTML = "";
    moves.textContent = "";
    showMessage("Pick your move!", "");
    buttons.forEach(function (b) { b.disabled = false; });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () { play(button.dataset.choice); });
  });
  document.getElementById("reset").addEventListener("click", reset);
  modeBox.addEventListener("change", reset); // changing mode starts a new game
}

// Lets us test the rules with Node.js (ignored by the browser)
if (typeof module !== "undefined") module.exports = { getResult };
