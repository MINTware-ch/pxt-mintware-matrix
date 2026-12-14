# set-bar-direction

Choose the direction in which bars grow.

```sig
mintwareMatrix.setBarDirection(MintBarDirection.BottomToTop)
```

## Details

* **left to right** (default): the bar fills the columns, each column is one segment.
* **bottom to top**: the bar fills the rows, each row is one segment.

## Example

```blocks
mintwareMatrix.setBarDirection(MintBarDirection.BottomToTop)
mintwareMatrix.showBar(800, 40)
```

## See also

**show-bar**, **show-bar-color**

```package
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
