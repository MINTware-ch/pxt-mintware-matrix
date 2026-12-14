# show-pattern

Shows a picture you draw yourself: click the dots in the editor. The panel is cleared first and updated at once. In JavaScript, `#` is an LED that is on and `.` is off, one row per line. On a bigger panel the picture is enlarged by a whole factor and centered.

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
`, neopixel.colors(NeoPixelColors.Red))
```

## Details

Shows a picture you draw yourself: click the dots in the editor. The panel is cleared first and updated at once. In JavaScript, `#` is an LED that is on and `.` is off, one row per line. On a bigger panel the picture is enlarged by a whole factor and centered.

## Example

```blocks
mintwareMatrix.showPattern(`
. . . . . . . .
. # . . . . # .
. # . . . . # .
. . . . . . . .
# . . . . . . #
. # . . . . # .
. . # # # # . .
. . . . . . . .
`, neopixel.colors(NeoPixelColors.Yellow))
```

## See also

**show-picture**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
