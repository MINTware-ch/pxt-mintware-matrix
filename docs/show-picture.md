# show-picture

Shows a ready-made 8 x 8 picture: heart, smiley, sad face, star, check mark, cross and four arrows. The panel is cleared first and updated at once. On a bigger panel the picture is enlarged by a whole factor (2x on 16 x 16) and centered.

```sig
mintwareMatrix.showPicture(MintMatrixPicture.Heart, neopixel.colors(NeoPixelColors.Red))
```

## Details

Shows a ready-made 8 x 8 picture: heart, smiley, sad face, star, check mark, cross and four arrows. The panel is cleared first and updated at once. On a bigger panel the picture is enlarged by a whole factor (2x on 16 x 16) and centered.

## Example

```blocks
mintwareMatrix.showPicture(MintMatrixPicture.Heart, neopixel.colors(NeoPixelColors.Red))
basic.pause(1000)
mintwareMatrix.showPicture(MintMatrixPicture.Smiley, neopixel.colors(NeoPixelColors.Yellow))
```

## See also

**show-pattern**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
