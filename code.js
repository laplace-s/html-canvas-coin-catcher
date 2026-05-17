// general use variables
let t, //stores timestamp of each frame
  fps = 0, //exactly what it says
  ctx, //context of canvas
  timediff, //stores difference between past timestamp and current one, often known as delta time
  canv; //canvas html element
// i forgot what are these
let percent = 2,
  mode;
let spd = 200;
// player 1 data
let x1 = 300,
  y1 = 450,
  dirX1 = 0,
  dirY1 = 0,
  score1 = 0;
// player 2 data
let x2 = 600,
  y2 = 450,
  dirX2 = 0,
  dirY2 = 0,
  score2 = 0;
let c;

//side of the game view
let height = 700,
  width = 950;

window.onload = () => {
  //setting up events
  window.onkeydown = onkey;
  window.onkeyup = keyup;

  canv = document.getElementById("canv");
  ctx = canv.getContext("2d");
  ctx.font = "24px Arial";
  t = Date.now();
  draw();
  setInterval(calcFPS, 500); // we calculate FPS only twice per seconde, otherwise it will be chaos
  genC();
};

function draw() {
  timediff = (Date.now() - t) / 1000; //time between frames
  t = Date.now();
  ctx.clearRect(0, 0, width, height);

  ctx.beginPath();
  ctx.rect(x1, y1, 100, 100);
  ctx.fillStyle = "#FF7700";
  x1 += (dirX1 && dirY1 ? 0.75 : 1) * dirX1 * (spd * timediff);
  y1 += (dirX1 && dirY1 ? 0.75 : 1) * dirY1 * (spd * timediff);
  if (x1 >= width + 50) x1 = -100;
  else if (x1 < -100) x1 = width + 50;
  if (y1 >= height + 50) y1 = -100;
  else if (y1 < -100) y1 = height - 50;
  ctx.fill();

  ctx.beginPath();
  ctx.rect(x2, y2, 100, 100);
  ctx.fillStyle = "#0077FF";
  x2 += (dirX2 && dirY2 ? 0.75 : 1) * dirX2 * (spd * timediff);
  y2 += (dirX2 && dirY2 ? 0.75 : 1) * dirY2 * (spd * timediff);
  if (x2 >= width) x2 = -100;
  else if (x2 < -100) x2 = width;
  if (y2 >= height) y2 = -100;
  else if (y2 < -100) y2 = height;
  ctx.fill();

  if (c) {
    ctx.beginPath();
    ctx.rect(c.x, c.y, 50, 50);
    ctx.fillStyle = "#EEEE00";
    ctx.fill();
    if (c.x - x1 < 100 && c.x - x1 > -50 && c.y - y1 < 100 && c.y - y1 > -50) {
      score1++;
      c = null;
      genC();
    }
    if (c.x - x2 < 100 && c.x - x2 > -50 && c.y - y2 < 100 && c.y - y2 > -50) {
      score2++;
      c = null;
      genC();
    }
  }

  ctx.beginPath();
  ctx.arc(width - 50, height - 50, 50, 0, percent * Math.PI);
  ctx.fillStyle = "#000000";
  if (!mode) percent -= 0.5 * timediff;
  else percent += 0.5 * timediff;
  if (percent < 0 || percent > 2) mode = !mode;
  ctx.stroke();

  showUI();

  window.requestAnimationFrame(draw);
}

function showUI() {
  ctx.beginPath();
  ctx.fillStyle = "black";
  ctx.fillText(`FPS: ${fps}`, 50, 50);

  ctx.beginPath();
  ctx.fillText(`Player 1: ${score1}`, 50, height - 50);

  ctx.beginPath();
  ctx.fillText(`Player 2: ${score2}`, width - 200, height - 50);
}

function calcFPS() {
  fps = 1 / timediff;
}

function onkey(e) {
  if (e.key == "ArrowUp") dirY1 = -1;
  else if (e.key == "ArrowDown") dirY1 = 1;

  if (e.key == "ArrowLeft") dirX1 = -1;
  else if (e.key == "ArrowRight") dirX1 = 1;

  if (["z", "w"].includes(e.key.toLowerCase())) dirY2 = -1;
  else if (e.key.toLowerCase() == "s") dirY2 = 1;

  if (["q", "a"].includes(e.key.toLowerCase())) dirX2 = -1;
  else if (e.key.toLowerCase() == "d") dirX2 = 1;
}

function keyup(e) {
  if (["ArrowUp", "ArrowDown"].includes(e.key)) dirY1 = 0;
  if (["ArrowLeft", "ArrowRight"].includes(e.key)) dirX1 = 0;
  if (["z", "w", "s"].includes(e.key.toLowerCase())) dirY2 = 0;
  if (["a", "q", "d"].includes(e.key.toLowerCase())) dirX2 = 0;
}

function genC() {
  if (c) return;
  c = { x: 0, y: 0 };
  c.x = Math.floor(Math.random() * width);
  c.y = Math.floor(Math.random() * height);
}
