# MintWare Matrix for micro:bit

Show pictures, shapes and scrolling text on a WS2812B LED panel (8x8, 16x16, 8x32 and similar) with the micro:bit. Built on the `neopixel` extension, which is loaded automatically.

* Coordinates start at the **top left**: `x` counts to the right, `y` counts down, both from 0.
* Drawing blocks (`plot`, `fill`, `clear`, `draw line`, `draw rectangle`) change the picture in memory. **`show matrix`** sends it to the panel.
* `show picture`, `show pattern` (8x8, 16x16 or 32x8), `show character` and `scroll text` show their result at once.

## Wiring

| Panel | micro:bit |
|---|---|
| DIN (data in) | P0 (or P1, P2, P8, P12–P16), ideally through a resistor of about 330 Ω |
| GND | GND |
| 5V | **external 5 V power supply**, not the micro:bit 3V pin |

> Connect the ground of the power supply, the panel and the micro:bit together. A full white 8 x 8 panel needs almost 4 A, so keep the brightness low (default 20).
>
> The micro:bit gives 3.3 V signals, the panel is specified for 5 V logic. It often works anyway. If the panel flickers, add a level shifter (for example 74HCT125).

## Set up

```blocks
mintwareMatrix.setup(MintMatrixPin.P0, MintMatrixSize.Size8x8, MintMatrixLayout.RowsZigzag)
mintwareMatrix.setBrightness(20)
```

Skip this block and you get an 8 x 8 panel on P0 with zigzag rows. The **layout** tells how the LED chain runs. Pixel 0 is the top left corner. If a picture looks scrambled, try another layout: *rows zigzag*, *rows straight*, *columns zigzag*, *columns straight*.

## Pictures

```blocks
mintwareMatrix.showPicture(MintMatrixPicture.Heart, neopixel.colors(NeoPixelColors.Red))
```

Ready-made pictures: heart, smiley, sad face, star, check mark, cross, four arrows. On bigger panels they are enlarged by a whole factor and centered.

Draw your own with **show pattern**. The color comes from **set pattern color** (default red):

```blocks
mintwareMatrix.setPatternColor(neopixel.colors(NeoPixelColors.Purple))
mintwareMatrix.showPattern(`
. . . # # . . .
. . # . . # . .
. # . . . . # .
# . . . . . . #
# . . . . . . #
. # . . . . # .
. . # . . # . .
. . . # # . . .
`)
```

## Drawing

```blocks
mintwareMatrix.clear()
mintwareMatrix.drawRect(0, 0, 8, 8, neopixel.colors(NeoPixelColors.Green), false)
mintwareMatrix.drawLine(0, 0, 7, 7, mintwareMatrix.rgb(255, 0, 128))
mintwareMatrix.plot(3, 3, neopixel.colors(NeoPixelColors.Yellow))
mintwareMatrix.show()
```

## Text

```blocks
mintwareMatrix.showChar("A", neopixel.colors(NeoPixelColors.Red))
mintwareMatrix.scrollText("HALLO", neopixel.colors(NeoPixelColors.Green), 80)
```

The 5 x 7 font has A–Z, 0–9, space and `. - ! ? :`. Lower case letters are shown as capitals, umlauts without dots.

## Use as Extension

This repository can be added as an **extension** in MakeCode.

* open [https://makecode.microbit.org/](https://makecode.microbit.org/)
* click on **New Project**
* click on **Extensions** under the gearwheel menu
* search for **https://github.com/MINTware-ch/pxt-mintware-matrix** and import

## Metadata (used for search, rendering)

* for PXT/microbit

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
