# scroll-text

Scrolls a text over the panel from right to left. The program waits until the text has gone by. **speed** is the pause between two steps in milliseconds (10 to 500). The font has A–Z, a–z, 0–9, space and . , - ! ? :. Umlauts are shown without dots.

```sig
mintwareMatrix.scrollText("HALLO", neopixel.colors(NeoPixelColors.Green), 80)
```

## Details

Scrolls a text over the panel from right to left. The program waits until the text has gone by. **speed** is the pause between two steps in milliseconds (10 to 500). The font has A–Z, a–z, 0–9, space and . , - ! ? :. Umlauts are shown without dots.

## Example

```blocks
mintwareMatrix.scrollText("Hallo MINTware", neopixel.colors(NeoPixelColors.Green), 80)
```

## See also

**show-char**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
