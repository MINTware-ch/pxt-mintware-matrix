# show-pattern-16x16

Show a picture you draw yourself on a 16x16 panel.

```sig
mintwareMatrix.showPattern16(`
# . . . . # . . . . # . . . . #
. . . . # . . . . # . . . . # .
. . . # . . . . # . . . . # . .
. . # . . . . # . . . . # . . .
. # . . . . # . . . . # . . . .
# . . . . # . . . . # . . . . #
. . . . # . . . . # . . . . # .
. . . # . . . . # . . . . # . .
. . # . . . . # . . . . # . . .
. # . . . . # . . . . # . . . .
# . . . . # . . . . # . . . . #
. . . . # . . . . # . . . . # .
. . . # . . . . # . . . . # . .
. . # . . . . # . . . . # . . .
. # . . . . # . . . . # . . . .
# . . . . # . . . . # . . . . #
`)
```

## Details

Click the dots in the editor to draw your picture. The panel is cleared first and updated at once. The color comes from **set pattern color** (default red). In JavaScript, `#` is an LED that is on and `.` is off, one row per line.

## See also

**set-pattern-color**, **show-pattern**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
