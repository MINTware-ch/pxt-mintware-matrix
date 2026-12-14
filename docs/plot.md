# plot

Sets one LED. **x** counts columns from the left, **y** counts rows from the top, both start at 0. Points outside the panel are ignored. Call **show matrix** to see the change.

```sig
mintwareMatrix.plot(0, 0, neopixel.colors(NeoPixelColors.Red))
```

## Details

Sets one LED. **x** counts columns from the left, **y** counts rows from the top, both start at 0. Points outside the panel are ignored. Call **show matrix** to see the change.

## Example

```blocks
mintwareMatrix.clear()
mintwareMatrix.plot(0, 0, neopixel.colors(NeoPixelColors.Red))
mintwareMatrix.plot(7, 0, neopixel.colors(NeoPixelColors.Green))
mintwareMatrix.plot(0, 7, neopixel.colors(NeoPixelColors.Blue))
mintwareMatrix.show()
```

## See also

**show**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
