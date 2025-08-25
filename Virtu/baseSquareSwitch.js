function baseSquareSwitch(x, y)
{
  let trackOneAlpha = trackOnePixels[x][y].pAlpha;
  let trackTwoAlpha = trackTwoPixels[x][y].pAlpha;
  let trackThreeAlpha = trackThreePixels[x][y].pAlpha;
  if (trackOneAlpha == 0 && trackTwoAlpha == 0 && trackThreeAlpha == 0)
    {
      trackBasePixels[x][y].pAlpha = 255;
    }
  else
  {
      trackBasePixels[x][y].pAlpha = 0;
  }
}