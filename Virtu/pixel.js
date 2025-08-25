class Pixel
{
  constructor(_x, _y, _size, _pColor, _pAlpha)
  {
    this.x = _x;
    this.y = _y;
    this.size = _size;
    this.pColor = _pColor;
    this.pAlpha = _pAlpha;
  }
  
  
  cursorBlink()
  {
    const cursorColor = color(this.pColor)
    cursorColor.setAlpha(128 + 128 * sin(millis() / blinkSpeed));
    fill(cursorColor);
    rect(this.x, this.y, this.size);
  }

}