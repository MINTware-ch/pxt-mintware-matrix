# hsl

Mixes a color from hue, saturation and luminosity. Use it in every block that has a color.

```sig
mintwareMatrix.hsl(0, 99, 50)
```

## Details

* **hue**: color tone from 0 to 360. 0 is red, 120 is green, 240 is blue, then it goes back to red.
* **saturation**: color strength from 0 (gray) to 99 (full color).
* **luminosity**: lightness from 0 (dark) to 99 (bright). Keep it low to save power. 50 gives the purest color.

## Example

```blocks
for (let hue = 0; hue <= 360; hue += 30) {
    mintwareMatrix.fill(mintwareMatrix.hsl(hue, 99, 20))
    mintwareMatrix.show()
    basic.pause(200)
}
```

## See also

**rgb**, **fill**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
