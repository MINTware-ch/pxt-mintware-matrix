# show

Sends everything you have drawn to the panel. The blocks **plot**, **fill**, **clear**, **draw line** and **draw rectangle** only change the picture in memory, so you can draw many things and show them at once.

```sig
mintwareMatrix.show()
```

## Details

Sends everything you have drawn to the panel. The blocks **plot**, **fill**, **clear**, **draw line** and **draw rectangle** only change the picture in memory, so you can draw many things and show them at once.

The blocks **show picture**, **show pattern**, **show character** and **scroll text** call this for you.

## Example

```blocks
mintwareMatrix.clear()
mintwareMatrix.drawRect(0, 0, 8, 8, neopixel.colors(NeoPixelColors.Purple), false)
mintwareMatrix.show()
```

## See also

**plot**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
