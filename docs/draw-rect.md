# draw-rect

Draws a rectangle, either only the outline or filled. Call **show matrix** to see the change.

```sig
mintwareMatrix.drawRect(0, 0, 4, 4, neopixel.colors(NeoPixelColors.Red), false)
```

## Details

Draws a rectangle, either only the outline or filled. Call **show matrix** to see the change.

## Example

```blocks
mintwareMatrix.clear()
mintwareMatrix.drawRect(0, 0, 8, 8, neopixel.colors(NeoPixelColors.Green), false)
mintwareMatrix.drawRect(2, 2, 4, 4, neopixel.colors(NeoPixelColors.Yellow), true)
mintwareMatrix.show()
```

## See also

**draw-line**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
