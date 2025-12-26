const canvas = document.getElementById("graph");
const ctx = canvas.getContext("2d");

const amplitudeInput = document.getElementById("amplitude");
const frequencyInput = document.getElementById("frequency");
const speedInput = document.getElementById("speed");

let offset = 0;

// сетка
function drawGrid() {
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 1;

  for (let x = 0; x < canvas.width; x += 50) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  for (let y = 0; y < canvas.height; y += 50) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}

// оси
function drawAxes() {
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(0, canvas.height / 2);
  ctx.lineTo(canvas.width, canvas.height / 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height);
  ctx.stroke();
}

// график
function drawGraph() {
  const A = Number(amplitudeInput.value);
  const k = Number(frequencyInput.value);

  ctx.strokeStyle = "#4cafef";
  ctx.lineWidth = 2;
  ctx.beginPath();

  for (let x = 0; x < canvas.width; x++) {
    let yValue = Math.sin((x + offset) * k);
    let y = canvas.height / 2 - yValue * A;

    if (x === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }

  ctx.stroke();
}

// анимация
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawGrid();
  drawAxes();
  drawGraph();

  offset += Number(speedInput.value);
  requestAnimationFrame(animate);
}

animate();
