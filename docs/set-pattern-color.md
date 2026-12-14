# set-pattern-color

Set the color used by **show pattern**.

```sig
mintwareMatrix.setPatternColor(neopixel.colors(NeoPixelColors.Red))
```

## Details

The default color is red. The color stays until you set another one.

## Example

```blocks
mintwareMatrix.setPatternColor(neopixel.colors(NeoPixelColors.Green))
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

**show-pattern**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
