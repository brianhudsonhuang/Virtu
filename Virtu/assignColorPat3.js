function assignColorPat3()
{
  if (trackThreePixels[measureIndexThree][cursorIndexThree].pAlpha == alphaValues[0])
  {
    sound3aPat[measureIndexThree] = 1;
  }
  else if (trackThreePixels[measureIndexThree][cursorIndexThree].pAlpha == alphaValues[1])
  {
    sound3bPat[measureIndexThree] = 1;
  }

  else if (trackThreePixels[measureIndexThree][cursorIndexThree].pAlpha == alphaValues[2])
  {
    sound3cPat[measureIndexThree] = 1;
  }
  else if (trackThreePixels[measureIndexThree][cursorIndexThree].pAlpha == alphaValues[3])
  {
    sound3dPat[measureIndexThree] = 1;
  }
  else if (trackThreePixels[measureIndexThree][cursorIndexThree].pColor == squareColor)
  {
    sound3aPat[measureIndexThree] = 0;
    sound3bPat[measureIndexThree] = 0;
    sound3cPat[measureIndexThree] = 0;
    sound3dPat[measureIndexThree] = 0;

  }
}