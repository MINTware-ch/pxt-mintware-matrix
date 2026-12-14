# setup

Tell the extension which pin the panel is connected to, how big it is and how the LED chain runs.

```sig
mintwareMatrix.setup(MintMatrixPin.P0, 8, 8, MintMatrixLayout.RowsZigzag)
```

## Details

Tell the extension which pin the panel is connected to, how big it is and how the LED chain runs.

* **pin**: P0, P1, P2, P8, P12–P16
* **width / height**: number of LEDs, for example 8 x 8, 16 x 16 or 32 x 8
* **layout**: pixel 0 is the top left corner. *rows zigzag* means row 0 runs left to right, row 1 right to left, and so on. If a picture looks scrambled, try another layout.

If you skip this block, an 8 x 8 panel on P0 with zigzag rows is used.

## Example

```blocks
mintwareMatrix.setup(MintMatrixPin.P0, 16, 16, MintMatrixLayout.RowsZigzag)
mintwareMatrix.setBrightness(20)
mintwareMatrix.showPicture(MintMatrixPicture.Heart, mintwareMatrix.rgb(255, 0, 0))
```

## See also

**set-brightness**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
