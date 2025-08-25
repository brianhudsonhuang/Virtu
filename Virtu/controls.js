function keyPressed()
{
  
  if (key === 'a' || key === 'A')
  {
    if (measureIndexOne == 0 && cursorIndexOne == 0)
    {
      measureIndexOne = measure - 1;
      cursorIndexOne = beatCount - 1;
    }
    else if (measureIndexOne >= 0 && cursorIndexOne > 0)
    {
      cursorIndexOne--;
    }
    else if (measureIndexOne > 0 && cursorIndexOne == 0)
    {
      measureIndexOne--;
      cursorIndexOne = beatCount - 1;
    }  
  }
  
  if (key === 'd' || key === 'D')
  {
    if (measureIndexOne == (measure - 1) && cursorIndexOne == (beatCount - 1))
    {
      measureIndexOne = 0;
      cursorIndexOne = 0;
    }
    else if (measureIndexOne < measure && cursorIndexOne < (beatCount - 1))
    {
      cursorIndexOne++;
    }
    else if (measureIndexOne < measure && cursorIndexOne == (beatCount - 1))
    {
      measureIndexOne++;
      cursorIndexOne = 0;
    }
  }
  
  if (key === 'q' || key === 'Q')
  {
    if (measureIndexTwo == 0 && cursorIndexTwo == 0)
    {
      measureIndexTwo = measure - 1;
      cursorIndexTwo = beatCount - 1;
    }
    else if (measureIndexTwo >= 0 && cursorIndexTwo > 0)
    {
      cursorIndexTwo--;
    }
    else if (measureIndexTwo > 0 && cursorIndexTwo == 0)
    {
      measureIndexTwo--;
      cursorIndexTwo = beatCount - 1;
    }  
  }
  
  if (key === 'e' || key === 'E')
  {
    if (measureIndexTwo == (measure - 1) && cursorIndexTwo == (beatCount - 1))
    {
      measureIndexTwo = 0;
      cursorIndexTwo = 0;
    }
    else if (measureIndexTwo < measure && cursorIndexTwo < (beatCount - 1))
    {
      cursorIndexTwo++;
    }
    else if (measureIndexTwo < measure && cursorIndexTwo == (beatCount - 1))
    {
      measureIndexTwo++;
      cursorIndexTwo = 0;
    }
  }
  
  if (key === 'z' || key === 'Z')
  {
    if (measureIndexThree == 0 && cursorIndexThree == 0)
    {
      measureIndexThree = measure - 1;
      cursorIndexThree = beatCount - 1;
    }
    else if (measureIndexThree >= 0 && cursorIndexThree > 0)
    {
      cursorIndexThree--;
    }
    else if (measureIndexThree > 0 && cursorIndexThree == 0)
    {
      measureIndexThree--;
      cursorIndexThree = beatCount - 1;
    }  
  }
  
  if (key === 'c' || key === 'C')
  {
    if (measureIndexThree == (measure - 1) && cursorIndexThree == (beatCount - 1))
    {
      measureIndexThree = 0;
      cursorIndexThree = 0;
    }
    else if (measureIndexThree < measure && cursorIndexThree < (beatCount - 1))
    {
      cursorIndexThree++;
    }
    else if (measureIndexThree < measure && cursorIndexThree == (beatCount - 1))
    {
      measureIndexThree++;
      cursorIndexThree = 0;
    }
  }
  
  if (key === 's' || key === 'S')
  {
    if (trackOnePixels[measureIndexOne][cursorIndexOne].pAlpha == 0)
      {
        trackOnePixels[measureIndexOne][cursorIndexOne].pColor = cursorColorOne;
        trackOnePixels[measureIndexOne][cursorIndexOne].pAlpha = alphaValues[cursorIndexOne];

      }
    else
      {
        trackOnePixels[measureIndexOne][cursorIndexOne].pColor = squareColor;
        trackOnePixels[measureIndexOne][cursorIndexOne].pAlpha = 0;
      }

    baseSquareSwitch(measureIndexOne, cursorIndexOne);
    assignColorPat1();
  }
  
  if (key === 'w' || key === 'W')
  {
    if (trackTwoPixels[measureIndexTwo][cursorIndexTwo].pAlpha == 0)
      {
        trackTwoPixels[measureIndexTwo][cursorIndexTwo].pColor = cursorColorTwo;
        trackTwoPixels[measureIndexTwo][cursorIndexTwo].pAlpha = alphaValues[cursorIndexTwo];
      }
    else
      {
        trackTwoPixels[measureIndexTwo][cursorIndexTwo].pAlpha = 0;
        trackTwoPixels[measureIndexTwo][cursorIndexTwo].pColor = squareColor;
      }
    baseSquareSwitch(measureIndexTwo, cursorIndexTwo);
    assignColorPat2();
  }
  
  if (key === 'x' || key === 'X')
  {
    if (trackThreePixels[measureIndexThree][cursorIndexThree].pAlpha == 0)
      {
        trackThreePixels[measureIndexThree][cursorIndexThree].pColor = cursorColorThree;
        trackThreePixels[measureIndexThree][cursorIndexThree].pAlpha = alphaValues[cursorIndexThree];
      }
    else
      {
        trackThreePixels[measureIndexThree][cursorIndexThree].pAlpha = 0;
        trackThreePixels[measureIndexThree][cursorIndexThree].pColor = squareColor;
      }
    assignColorPat3();
    baseSquareSwitch(measureIndexThree, cursorIndexThree);
  }
  
  // if (keyCode === ENTER)
  //   {
  //     playTrack();
  //   }
  
  return false;
}

function moveCursor()
{
  pixelCursorOne.x = (trackOnePixels[measureIndexOne][cursorIndexOne].x);
  pixelCursorTwo.x = (trackTwoPixels[measureIndexTwo][cursorIndexTwo].x);  
  pixelCursorThree.x = (trackThreePixels[measureIndexThree][cursorIndexThree].x); 
}