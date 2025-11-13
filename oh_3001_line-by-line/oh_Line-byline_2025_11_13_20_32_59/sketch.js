// "My Body Chart"
// Created a Collage from different graph images

let img;
let altImg;
let tileSize = 300;
let gap = 3;

let tileCountX = 4;
let tileCountY = 4;
let selectMode = true;
let clickedSlice = null;
let timerActive = false;

function preload() {
  img = loadImage("line-by-line-pic.JPG");
}

function setup() {
  createCanvas(1800, 2100);
  noLoop();
  stroke(255);
  cursor(ARROW);
}

function draw() {
  background(250);

  // Text top
  textFont("Sans Serif");
  fill(50, 100, 200);
  textAlign(CENTER, CENTER);
  textSize(30);
  text("head, torso, and pelvis", width/2 +150, 200);

  textFont("Sans Serif");
  fill(50, 100, 200);
  textAlign(CENTER, CENTER);
  textSize(20);
  text("what does each body part means to you-- its functions, visuals, sensories, or time. This is the body chart that shows different parts of the body in a mathemetical/graphic style. ", width / 2, 250);
  
  textFont("Sans Serif");
  fill(50, 100, 200);
  textAlign(CENTER, CENTER);
  textSize(20);
  text("This chart is a collage of images from the work of different artists and authors.", width/2, 300);

  textSize(50);
  textAlign(LEFT, TOP);
  text("My Body Chart", width / 2, 100);

  // for the grid, I frist tried slicing, but ended up drawing a grid on top so that each rectangle can be connected to mouse clicks.
  
  if (selectMode) {
    let cols = floor(img.width / tileSize);
    let rows = floor(img.height / tileSize);

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let sx = x * tileSize + 10;
        let sy = y * tileSize + 10;
        let slice = img.get(sx, sy, tileSize, tileSize);

        let dx = x * (tileSize + gap + 10);
        let dy = y * (tileSize + gap + 10);

        image(slice, dx, dy, tileSize, tileSize);

        if (
          mouseX > dx &&
          mouseX < dx + tileSize &&
          mouseY > dy &&
          mouseY < dy + tileSize
        ) {
          noFill();
          stroke(255, 0, 0);
          strokeWeight(4);
          rect(dx, dy, tileSize - 5, tileSize - 5);
        }
      }
    }
  } else {
    for (let y = 0; y < tileCountY; y++) {
      for (let x = 0; x < tileCountX; x++) {
        let dx = x * (tileSize + gap);
        let dy = y * (tileSize + gap);
        image(clickedSlice, dx, dy, tileSize, tileSize);
      }
    }

    // Text bottom right
    textFont("Sans Serif");
    fill(50, 100, 200);
    textAlign(RIGHT, BOTTOM);
    textSize(30);
    text("what body part is this? What are their functions?", width - 10, height - 10);

    // Text bottom left
    textFont("Sans Serif");
    fill(50, 100, 200);
    textAlign(LEFT, BOTTOM);
    textSize(30);
    text("what body part is this? Pelvis --Feet", width - 10, height - 10);

    // Text Center left
    textFont("Sans Serif");
    fill(50, 100, 200);
    textAlign(LEFT, CENTER);
    textSize(30);
    text("what body part is this? Pelvis --Feet", width - 5, height - 5);
  }
}

function mouseReleased() {
  let cols = floor(img.width / tileSize);
  let rows = floor(img.height / tileSize);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let dx = x * (tileSize + gap + 10);
      let dy = y * (tileSize + gap + 10);

      if (
        mouseX > dx &&
        mouseX < dx + tileSize &&
        mouseY > dy &&
        mouseY < dy + tileSize
      ) {
        if ((x === 0 && y === 0) || (x === cols - 1 && y === 0)) {
          clickedSlice = altImg; // Use alternate image
        } else {
          let sx = x * tileSize;
          let sy = y * tileSize;
          clickedSlice = img.get(sx, sy, tileSize, tileSize);
        }

        selectMode = false;
        redraw();

        if (!timerActive) {
          timerActive = true;
          setTimeout(() => {
            selectMode = true;
            timerActive = false;
            redraw();
          }, 3500);
        
        }
        return;
      }
    }
  }
}
  
function keyReleased() {
  if (key === "s" || key === "S")  redraw();
  saveCanvas("clicked_collage", "png");
}

