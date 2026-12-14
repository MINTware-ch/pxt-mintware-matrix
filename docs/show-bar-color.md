# show-bar-color

Show a signal as a bar in one color you choose.

```sig
mintwareMatrix.showBarColor(512, 50, neopixel.colors(NeoPixelColors.Blue))
```

## Details

* **value**: signal from 0 to 1023.
* **speed**: pause in milliseconds per step, 0 jumps at once.
* **color**: color of the whole bar.

## Example

```blocks
basic.forever(function () {
    mintwareMatrix.showBarColor(input.soundLevel() * 4, 30, neopixel.colors(NeoPixelColors.Blue))
})
```

## See also

**show-bar**, **set-bar-direction**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
