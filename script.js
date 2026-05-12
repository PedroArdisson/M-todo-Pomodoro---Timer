const timer = document.getElementById("timer");

const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const firstMinBtn = document.getElementById("25min");
const secondMinBtn = document.getElementById("50min");

let time = 25 * 60;

let standardTime = null;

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

firstMinBtn.addEventListener("click", function () {

  clearInterval(interval);
  interval = null;
  time = 25 * 60;
  standardTime = 25;
  updateTimer()

})

secondMinBtn.addEventListener("click", function () {
  clearInterval(interval);
  interval = null;
  time = 50 * 60;
  standardTime = 50;
  updateTimer()
})

startBtn.addEventListener("click", function () {

  if (interval !== null) {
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

  if (standardTime == 50) {
    time = 50 * 60
  }

  else {
    time = 25 * 60;
  };
  updateTimer();

});

pauseBtn.addEventListener("click", function () {

  clearInterval(interval);
  interval = null;

});