//settings
let squareCount = 32;
let BPM = 40;
let measure;
let soundSamples = 5;
let beatCount = 4;
let backgroundColor = "white";
let squareColor = "black";
let cursorColorOne = "blue";
let cursorColorTwo = "red";
let cursorColorThree = "yellow";
// let alphaValue = 88;
let alphaValues = [88, 89, 90,91];
let blinkSpeed = 200;

// helper variables
var trackBasePixels = [];
var trackOnePixels = [];
var trackTwoPixels = [];
var trackThreePixels = [];
let cursorIndexOne = 0;
let measureIndexOne = 0;
let cursorIndexTwo = 0;
let measureIndexTwo = 0;
let cursorIndexThree = 0;
let measureIndexThree = 0;
let cursorFade = 0;

//audio variables
//track one
let snare;
let bass;
let open;
let closed;
let snarePat1 = [];
let bassPat1 = [];
let openPat1 = [];
let closedPat1 = [];

//track two
let sound2a;
let sound2b;
let sound2c;
let sound2d;
let sound2aPat = [];
let sound2bPat = [];
let sound2cPat = [];
let sound2dPat = [];

//track three
let sound3a;
let sound3b;
let sound3c;
let sound3d;
let sound3aPat = [];
let sound3bPat = [];
let sound3cPat = [];
let sound3dPat = [];





function preload()
{
  
  //track one audio
  snare = loadSound('assets/snaredrum.mp3');
  bass = loadSound('assets/bassdrum.mp3');
  open = loadSound('assets/openhihat.mp3');
  closed = loadSound('assets/closedhihat.mp3');
  
  //track two audio
  sound2a = loadSound('assets/sound2a.mp3');
  sound2b = loadSound('assets/sound2b.mp3');
  sound2c = loadSound('assets/sound2c.mp3');
  sound2d = loadSound('assets/sound2d.mp3');
  
  //track three audio
  sound3a = loadSound('assets/sound3a.mp3');
  sound3b = loadSound('assets/sound3b.mp3');
  sound3c = loadSound('assets/sound3c.mp3');
  sound3d = loadSound('assets/sound3d.mp3');
}


function setup() 
{
  //initialize canvas
  measure = squareCount/beatCount;
  let canvasWidth = windowWidth;
  let canvasHeight = windowWidth/(squareCount + (measure + 1));
  rectMode(CENTER);
  createCanvas(canvasWidth, canvasHeight);
  let xCursor = canvasHeight + (canvasHeight/2);

  //initialize pixels
  pixelCursorOne = new Pixel(xCursor, canvasHeight/2, canvasHeight, cursorColorOne);
  pixelCursorTwo = new Pixel(xCursor, canvasHeight/2, canvasHeight, cursorColorTwo);
  pixelCursorThree = new Pixel(xCursor, canvasHeight/2, canvasHeight, cursorColorThree);
  for (let i = 0; i < measure; i++, xCursor += canvasHeight)
    {
      trackBasePixels[i] = [];
      trackOnePixels[i] = [];
      trackTwoPixels[i] = [];
      trackThreePixels[i] = [];
      for (let j = 0; j < squareCount/measure; j++, xCursor += canvasHeight)
        {
          trackBasePixels[i][j] = new Pixel(xCursor, canvasHeight/2, canvasHeight, squareColor, 255);
          trackOnePixels[i][j] = new Pixel(xCursor, canvasHeight/2, canvasHeight, squareColor, 0);
          trackTwoPixels[i][j] = new Pixel(xCursor, canvasHeight/2, canvasHeight, squareColor, 0);
          trackThreePixels[i][j] = new Pixel(xCursor, canvasHeight/2, canvasHeight, squareColor, 0);
        }
    }  

  
  // initialize audio player
  for (let i = 0; i < measure; i++)
  {
    
    //initialize track one pattern
    snarePat1[i] = 0;
    bassPat1[i] = 0;
    openPat1[i] = 0;
    closedPat1[i] = 0;
    
    //initialize track two pattern
    sound2aPat[i] = 0;
    sound2bPat[i] = 0;
    sound2cPat[i] = 0;
    sound2dPat[i] = 0;
    
    //initialize track three pattern
    sound3aPat[i] = 0;
    sound3bPat[i] = 0;
    sound3cPat[i] = 0;
    sound3dPat[i] = 0;
  } 
  
  //track one phrase
  let snarePhrase1 = new p5.Phrase('snare', playSnare, snarePat1);
  let bassPhrase1 = new p5.Phrase('bass', playBass, bassPat1);
  let openPhrase1 = new p5.Phrase('open', playOpen, openPat1);
  let closedPhrase1 = new p5.Phrase('closed', playClosed, closedPat1);
  
  
  trackOne = new p5.Part();
  
  trackOne.addPhrase(snarePhrase1);
  trackOne.addPhrase(bassPhrase1);
  trackOne.addPhrase(openPhrase1);
  trackOne.addPhrase(closedPhrase1);

  trackOne.setBPM(BPM);

  //track two phrase
  let sound2aPhrase = new p5.Phrase('sound2a', playSound2a, sound2aPat);
  let sound2bPhrase = new p5.Phrase('sound2b', playSound2b, sound2bPat);
  let sound2cPhrase = new p5.Phrase('sound2c', playSound2c, sound2cPat);
  let sound2dPhrase = new p5.Phrase('sound2d', playSound2d, sound2dPat);
  
  
  trackTwo = new p5.Part();
  
  trackTwo.addPhrase(sound2aPhrase);
  trackTwo.addPhrase(sound2bPhrase);
  trackTwo.addPhrase(sound2cPhrase);
  trackTwo.addPhrase(sound2dPhrase);

  trackTwo.setBPM(BPM);
  
  //track three phrase
  let sound3aPhrase = new p5.Phrase('sound3a', playSound3a, sound3aPat);
  let sound3bPhrase = new p5.Phrase('sound3b', playSound3b, sound3bPat);
  let sound3cPhrase = new p5.Phrase('sound3c', playSound3c, sound3cPat);
  let sound3dPhrase = new p5.Phrase('sound3d', playSound3d, sound3dPat);
  
  
  trackThree = new p5.Part();
  
  trackThree.addPhrase(sound3aPhrase);
  trackThree.addPhrase(sound3bPhrase);
  trackThree.addPhrase(sound3cPhrase);
  trackThree.addPhrase(sound3dPhrase);

  trackThree.setBPM(BPM);
}

function draw() 
{
  background(backgroundColor);
    for (let i = 0; i < measure; i++)
    {
      for (let j = 0; j < squareCount/measure; j++)
      {
        const beatColorBase = color(trackBasePixels[i][j].pColor);
        beatColorBase.setAlpha(trackBasePixels[i][j].pAlpha);
        fill(beatColorBase);
        stroke(100);
        rect(trackBasePixels[i][j].x, trackBasePixels[i][j].y, trackBasePixels[i][j].size);
      
        const beatColorOne = color(trackOnePixels[i][j].pColor);
        beatColorOne.setAlpha(trackOnePixels[i][j].pAlpha);
        fill(beatColorOne);
        stroke(100);
        rect(trackOnePixels[i][j].x, trackOnePixels[i][j].y, trackOnePixels[i][j].size);
        
        const beatColorTwo = color(trackTwoPixels[i][j].pColor);
        beatColorTwo.setAlpha(trackTwoPixels[i][j].pAlpha);
        fill(beatColorTwo);
        stroke(100);
        rect(trackTwoPixels[i][j].x, trackTwoPixels[i][j].y, trackTwoPixels[i][j].size);
    
        const beatColorThree = color(trackThreePixels[i][j].pColor);
        beatColorThree.setAlpha(trackThreePixels[i][j].pAlpha);
        fill(beatColorThree);
        stroke(100);
        rect(trackThreePixels[i][j].x, trackThreePixels[i][j].y, trackThreePixels[i][j].size);
      }
  
    }
  pixelCursorOne.cursorBlink();
  pixelCursorTwo.cursorBlink();
  pixelCursorThree.cursorBlink();
  moveCursor();
  playTrack();
}