mintwareMatrix.setup(MintMatrixPin.P0, MintMatrixSize.Size8x8, MintMatrixLayout.RowsZigzag)
mintwareMatrix.setup(MintMatrixPin.P1, MintMatrixSize.Size16x16, MintMatrixLayout.ColumnsZigzag)
mintwareMatrix.setup(MintMatrixPin.P2, MintMatrixSize.Size32x8, MintMatrixLayout.ColumnsStraight)
mintwareMatrix.setup(MintMatrixPin.P0, MintMatrixSize.Size8x8, MintMatrixLayout.RowsStraight)
mintwareMatrix.setBrightness(20)
mintwareMatrix.clear()
mintwareMatrix.fill(neopixel.colors(NeoPixelColors.Blue))
mintwareMatrix.plot(0, 0, neopixel.colors(NeoPixelColors.Red))
mintwareMatrix.drawLine(0, 0, 7, 7, mintwareMatrix.rgb(255, 0, 128))
mintwareMatrix.drawRect(1, 1, 4, 4, neopixel.colors(NeoPixelColors.Green), false)
mintwareMatrix.drawRect(2, 2, 2, 2, neopixel.colors(NeoPixelColors.Yellow), true)
mintwareMatrix.show()
mintwareMatrix.showPicture(MintMatrixPicture.Heart, neopixel.colors(NeoPixelColors.Red))
mintwareMatrix.showPicture(MintMatrixPicture.Smiley, neopixel.colors(NeoPixelColors.Yellow))
mintwareMatrix.showPicture(MintMatrixPicture.Sad, neopixel.colors(NeoPixelColors.Blue))
mintwareMatrix.showPicture(MintMatrixPicture.Star, neopixel.colors(NeoPixelColors.Orange))
mintwareMatrix.showPicture(MintMatrixPicture.Check, neopixel.colors(NeoPixelColors.Green))
mintwareMatrix.showPicture(MintMatrixPicture.Cross, neopixel.colors(NeoPixelColors.Red))
mintwareMatrix.showPicture(MintMatrixPicture.ArrowUp, neopixel.colors(NeoPixelColors.White))
mintwareMatrix.showPicture(MintMatrixPicture.ArrowDown, neopixel.colors(NeoPixelColors.White))
mintwareMatrix.showPicture(MintMatrixPicture.ArrowLeft, neopixel.colors(NeoPixelColors.White))
mintwareMatrix.showPicture(MintMatrixPicture.ArrowRight, neopixel.colors(NeoPixelColors.White))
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
mintwareMatrix.showChar("A", neopixel.colors(NeoPixelColors.Red))
mintwareMatrix.scrollText("Hallo 123", neopixel.colors(NeoPixelColors.Green), 80)
mintwareMatrix.showPattern16(`
# . . . . . . . . . . . . . . #
. # . . . . . . . . . . . . # .
. . # . . . . . . . . . . # . .
. . . # . . . . . . . . # . . .
. . . . # . . . . . . # . . . .
. . . . . # . . . . # . . . . .
. . . . . . # . . # . . . . . .
. . . . . . . # # . . . . . . .
. . . . . . . # # . . . . . . .
. . . . . . # . . # . . . . . .
. . . . . # . . . . # . . . . .
. . . . # . . . . . . # . . . .
. . . # . . . . . . . . # . . .
. . # . . . . . . . . . . # . .
. # . . . . . . . . . . . . # .
# . . . . . . . . . . . . . . #
`)
mintwareMatrix.showPattern32(`
# . . . . . . . # . . . . . . . # . . . . . . . # . . . . . . .
. # . . . . . . . # . . . . . . . # . . . . . . . # . . . . . .
. . # . . . . . . . # . . . . . . . # . . . . . . . # . . . . .
. . . # . . . . . . . # . . . . . . . # . . . . . . . # . . . .
. . . . # . . . . . . . # . . . . . . . # . . . . . . . # . . .
. . . . . # . . . . . . . # . . . . . . . # . . . . . . . # . .
. . . . . . # . . . . . . . # . . . . . . . # . . . . . . . # .
. . . . . . . # . . . . . . . # . . . . . . . # . . . . . . . #
`)
mintwareMatrix.fill(mintwareMatrix.hsl(120, 99, 20))
mintwareMatrix.show()
mintwareMatrix.showBar(0, 0)
mintwareMatrix.showBar(1023, 20)
mintwareMatrix.showBar(300, 20)
mintwareMatrix.showBarColor(700, 0, neopixel.colors(NeoPixelColors.Blue))
mintwareMatrix.setBarDirection(MintBarDirection.BottomToTop)
mintwareMatrix.showBar(900, 20)
