# show-pattern

Show a picture you draw yourself.

```sig
mintwareMatrix.showPattern(`
. # # . . # # .
# # # # # # # #
# # # # # # # #
# # # # # # # #
. # # # # # # .
. . # # # # . .
. . . # # . . .
. . . . . . . .
`)
```

## Details

Click the dots in the editor to draw your picture. The panel is cleared first and updated at once. The color comes from **set pattern color** (default red). In JavaScript, `#` is an LED that is on and `.` is off, one row per line. On a bigger panel the picture is enlarged by a whole factor and centered.

## Example

```blocks
mintwareMatrix.setPatternColor(neopixel.colors(NeoPixelColors.Yellow))
mintwareMatrix.showPattern(`
. . . . . . . .
. # . . . . # .
. # . . . . # .
. . . . . . . .
# . . . . . . #
. # . . . . # .
. . # # # # . .
. . . . . . . .
`)
```

## See also

**set-pattern-color**, **show-picture**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
