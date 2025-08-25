function assignColorPat2()
{
  if (trackTwoPixels[measureIndexTwo][cursorIndexTwo].pAlpha == alphaValues[0])
  {
    sound2aPat[measureIndexTwo] = 1;
  }
  else if (trackTwoPixels[measureIndexTwo][cursorIndexTwo].pAlpha == alphaValues[1])
  {
    sound2bPat[measureIndexTwo] = 1;
  }
  else if (trackTwoPixels[measureIndexTwo][cursorIndexTwo].pAlpha == alphaValues[2])
  {
    sound2cPat[measureIndexTwo] = 1;
  }

  else if (trackTwoPixels[measureIndexTwo][cursorIndexTwo].pAlpha == alphaValues[3])
  {
    sound2dPat[measureIndexTwo] = 1;
  }
  else if (trackTwoPixels[measureIndexTwo][cursorIndexTwo].pColor == squareColor)
  {
    sound2aPat[measureIndexTwo] = 0;
    sound2bPat[measureIndexTwo] = 0;
    sound2cPat[measureIndexTwo] = 0;
    sound2dPat[measureIndexTwo] = 0;
  }
}