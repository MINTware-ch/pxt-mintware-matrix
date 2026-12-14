# set-brightness

Sets the brightness from 0 to 255. The value is applied when you call **show matrix** (or any block that shows something).

```sig
mintwareMatrix.setBrightness(20)
```

## Details

Sets the brightness from 0 to 255. The value is applied when you call **show matrix** (or any block that shows something).

> A full white 8 x 8 panel needs almost 4 A, a 16 x 16 panel up to 15 A. Keep the brightness low (20 to 40) unless you have a strong power supply.

## Example

```blocks
mintwareMatrix.setBrightness(40)
mintwareMatrix.fill(neopixel.colors(NeoPixelColors.Blue))
mintwareMatrix.show()
```

## See also

**setup**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
