# show-bar

Show a signal as a bar with traffic light colors.

```sig
mintwareMatrix.showBar(512, 50)
```

## Details

* **value**: signal from 0 to 1023. 0 is empty, 1023 is the full panel.
* **speed**: pause in milliseconds per step. The bar moves to the new value one segment at a time. 0 jumps at once.
* **colors**: up to 80% of the bar is green, 80 to 90% orange, above 90% red.

By default the bar grows from left to right across the whole panel (8, 16 or 32 segments). Use **set bar direction** to let it grow from bottom to top.

## Example

```blocks
basic.forever(function () {
    mintwareMatrix.showBar(pins.analogReadPin(AnalogPin.P1), 30)
})
```

## See also

**show-bar-color**, **set-bar-direction**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
