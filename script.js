const timer = document.getElementById("timer");

const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");

let time = 25*60;

let interval = null;

function updateTimer() {

  let minutes = Math.floor(time / 60);
  let seconds = time % 60;

  if (minutes < 10) {
    minutes = "0" + minutes;
  } else {
    minutes = minutes;
  }

  if (seconds < 10) {
    seconds = "0" + seconds;
  } else {
    seconds = seconds;
  }

  timer.innerText = `${minutes}:${seconds}`;
}

startBtn.addEventListener("click", function () {

  if(interval !== null) {
    return;
  }

  interval = setInterval(function () {

    time--;

    updateTimer();

    if (time <= 0) {

      clearInterval(interval);

      alert("Tempo finalizado.");

    }

  }, 1000);

});

resetBtn.addEventListener("click", function () {

  clearInterval(interval);
  interval = null;

  time = 25 * 60;

  updateTimer();

});

pauseBtn.addEventListener("click", function() {

  clearInterval(interval);
  interval = null;

});