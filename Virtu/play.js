//track one
function playSnare(time, playbackRate)
{
  snare.rate(playbackRate);
  snare.play(time);
}

function playBass(time, playbackRate)
{
  bass.rate(playbackRate);
  bass.play(time);
}

function playOpen(time, playbackRate)
{
  open.rate(playbackRate);
  open.play(time);
}

function playClosed(time, playbackRate)
{
  closed.rate(playbackRate);
  closed.play(time);
}

//track two
function playSound2a(time, playbackRate)
{
  sound2a.rate(playbackRate);
  sound2a.play(time);
}

function playSound2b(time, playbackRate)
{
  sound2b.rate(playbackRate);
  sound2b.play(time);
}

function playSound2c(time, playbackRate)
{
  sound2c.rate(playbackRate);
  sound2c.play(time);
}

function playSound2d(time, playbackRate)
{
  sound2d.rate(playbackRate);
  sound2d.play(time);
}

//track three
function playSound3a(time, playbackRate)
{
  sound3a.rate(playbackRate);
  sound3a.play(time);
}

function playSound3b(time, playbackRate)
{
  sound3b.rate(playbackRate);
  sound3b.play(time);
}

function playSound3c(time, playbackRate)
{
  sound3c.rate(playbackRate);
  sound3c.play(time);
}

function playSound3d(time, playbackRate)
{
  sound3d.rate(playbackRate);
  sound3d.play(time);
}

function playTrack()
{
  userStartAudio();
  trackOne.start();
  trackTwo.start();
  trackThree.start();
}