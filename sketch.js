let bgImg;
let flyGif;


let birdX = [];
let birdY = [];
let birdVx = [];
let birdVy = [];
let birdSize = [];
let spotX = [0.33, 0.65];
let spotY = [0.34, 0.27];

let imgW, imgH, imgLeft, imgTop;

function preload() {
  bgImg = loadImage("Image 19.JPG");
  flyGif = loadImage("fly.GIF");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  imageMode(CENTER);
  calcBgPos();
}

function draw() {
  background(20);

  calcBgPos();
  image(bgImg, width / 2, height / 2, imgW, imgH);

  updateBirds();
  drawBirds();
  removeOutsideImgBirds();
}

function mousePressed() {
  for (let i = 0; i < spotX.length; i++) {
    let bx = imgLeft + spotX[i] * imgW;
    let by = imgTop + spotY[i] * imgH;

    if (dist(mouseX, mouseY, bx, by) < 70) {
      spawnBird(bx, by);
      break;
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  calcBgPos();
}



function calcBgPos() {
  imgH = height * 0.85;
  imgW = imgH * (bgImg.width / bgImg.height);
  imgLeft = width / 2 - imgW / 2;
  imgTop = height / 2 - imgH / 2;
}

function spawnBird(x, y) {
  let speed = random(4, 7);
  let angle = random(0,360);

  
  birdX.push(x);
  birdY.push(y);
  birdVx.push(cos(angle) * speed);
  birdVy.push(sin(angle) * speed);
  birdSize.push(90);
}

function updateBirds() {
  for (let i = 0; i < birdX.length; i++) {
    birdX[i] += birdVx[i];
    birdY[i] += birdVy[i];
  }
}

function drawBirds() {
  for (let i = 0; i < birdX.length; i++) {
    push();
    translate(birdX[i], birdY[i]);
    if (birdVx[i] < 0) {
      scale(-1, 1);
    }
    image(flyGif, 0, 0, birdSize[i], birdSize[i]);
    pop();
  }
}



function removeOutsideImgBirds() {
  let imgRight = imgLeft + imgW;
  let imgBottom = imgTop + imgH;

  for (let i = birdX.length - 1; i >= 0; i--) {
    if (
      birdX[i] < imgLeft ||
      birdX[i] > imgRight ||
      birdY[i] < imgTop ||
      birdY[i] > imgBottom
    ) {
      birdX.splice(i, 1);
      birdY.splice(i, 1);
      birdVx.splice(i, 1);
      birdVy.splice(i, 1);
      birdSize.splice(i, 1);
    }
  }
}
