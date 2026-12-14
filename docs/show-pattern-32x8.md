# show-pattern-32x8

Show a picture you draw yourself on an 8x32 panel (32 columns wide, 8 rows high).

```sig
mintwareMatrix.showPattern32(`
# . . . . # . . . . # . . . . # . . . . # . . . . # . . . . # .
. . . . # . . . . # . . . . # . . . . # . . . . # . . . . # . .
. . . # . . . . # . . . . # . . . . # . . . . # . . . . # . . .
. . # . . . . # . . . . # . . . . # . . . . # . . . . # . . . .
. # . . . . # . . . . # . . . . # . . . . # . . . . # . . . . #
# . . . . # . . . . # . . . . # . . . . # . . . . # . . . . # .
. . . . # . . . . # . . . . # . . . . # . . . . # . . . . # . .
. . . # . . . . # . . . . # . . . . # . . . . # . . . . # . . .
`)
```

## Details

Click the dots in the editor to draw your picture. The panel is cleared first and updated at once. The color comes from **set pattern color** (default red). In JavaScript, `#` is an LED that is on and `.` is off, one row per line.

## See also

**set-pattern-color**, **show-pattern**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
