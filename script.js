let startTime = 0;
let updatedTime = 0;
let difference = 0;
let timerInterval;
let running = false;

const display = document.querySelector('.display');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapList = document.getElementById('lap-list');

function timeToString(ms) {
  let hh = Math.floor(ms / 3600000);
  let mm = Math.floor((ms % 3600000) / 60000);
  let ss = Math.floor((ms % 60000) / 1000);
  let msStr = Math.floor((ms % 1000) / 10);

  return (
    `${hh.toString().padStart(2, '0')}:` +
    `${mm.toString().padStart(2, '0')}:` +
    `${ss.toString().padStart(2, '0')}.` +
    `${msStr.toString().padStart(2, '0')}`
  );
}

startBtn.onclick = () => {
  if (!running) {
    startTime = new Date().getTime() - difference;
    timerInterval = setInterval(() => {
      updatedTime = new Date().getTime() - startTime;
      display.innerHTML = timeToString(updatedTime);
    }, 10);
    running = true;
  }
};

pauseBtn.onclick = () => {
  if (running) {
    clearInterval(timerInterval);
    difference = updatedTime;
    running = false;
  }
};

resetBtn.onclick = () => {
  clearInterval(timerInterval);
  display.innerHTML = "00:00:00.00";
  difference = 0;
  running = false;
  lapList.innerHTML = "";
};

lapBtn.onclick = () => {
  if (running) {
    const lapTime = timeToString(updatedTime);
    const li = document.createElement("li");
    li.textContent = `Lap ${lapList.childElementCount + 1}: ${lapTime}`;
    lapList.appendChild(li);
  }
};
