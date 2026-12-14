# draw-line

Draws a straight line between two points. Call **show matrix** to see the change.

```sig
mintwareMatrix.drawLine(0, 0, 7, 7, neopixel.colors(NeoPixelColors.Red))
```

## Details

Draws a straight line between two points. Call **show matrix** to see the change.

## Example

```blocks
mintwareMatrix.clear()
mintwareMatrix.drawLine(0, 0, 7, 7, neopixel.colors(NeoPixelColors.Red))
mintwareMatrix.drawLine(7, 0, 0, 7, neopixel.colors(NeoPixelColors.Blue))
mintwareMatrix.show()
```

## See also

**draw-rect**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
