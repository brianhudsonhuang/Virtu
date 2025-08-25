function assignColorPat1()
{
  if (trackOnePixels[measureIndexOne][cursorIndexOne].pAlpha == alphaValues[0])
  {
    snarePat1[measureIndexOne] = 1;
  }
  else if (trackOnePixels[measureIndexOne][cursorIndexOne].pAlpha == alphaValues[1])
  {
    bassPat1[measureIndexOne] = 1;
  }
  else if (trackOnePixels[measureIndexOne][cursorIndexOne].pAlpha == alphaValues[2])
  {
    openPat1[measureIndexOne] = 1;
  }
  else if (trackOnePixels[measureIndexOne].pAlpha == alphaValues[3])
  {
    closedPat1[measureIndexOne] = 1;
  }
    else if (trackOnePixels[measureIndexOne][cursorIndexOne].pColor == squareColor)
  {
    snarePat1[measureIndexOne] = 0;
    bassPat1[measureIndexOne] = 0;
    openPat1[measureIndexOne] = 0;
    closedPat1[measureIndexOne] = 0;
  }
}


