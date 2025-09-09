const startingMinutes = 10;
let time = startingMinutes * 60;

const countdownEl = document.getElementById('countdown');

const intervalId = setInterval(updateCountdown, 1000);

function updateCountdown() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds;

  countdownEl.textContent = `${minutes}:${formattedSeconds}`;

  if (time <= 0) {
    clearInterval(intervalId);
    countdownEl.textContent = "Time's up!";
  } else {
    time--;
  }
}
