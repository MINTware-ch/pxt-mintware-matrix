/**
 * MintWare Matrix pins. Only pins without conflicts are offered.
 */
enum MintMatrixPin {
    //% block="P0"
    P0,
    //% block="P1"
    P1,
    //% block="P2"
    P2,
    //% block="P8"
    P8,
    //% block="P12"
    P12,
    //% block="P13"
    P13,
    //% block="P14"
    P14,
    //% block="P15"
    P15,
    //% block="P16"
    P16
}

/**
 * Supported panel sizes (width x height in LEDs).
 */
enum MintMatrixSize {
    //% block="8x8"
    Size8x8,
    //% block="16x16"
    Size16x16,
    //% block="32x8"
    Size32x8
}

/**
 * How the LEDs of the panel are wired. Pixel 0 is always the top left corner.
 */
enum MintMatrixLayout {
    //% block="rows zigzag"
    RowsZigzag,
    //% block="rows straight"
    RowsStraight,
    //% block="columns zigzag"
    ColumnsZigzag,
    //% block="columns straight"
    ColumnsStraight
}

/**
 * Direction in which a bar grows.
 */
enum MintBarDirection {
    //% block="left to right"
    LeftToRight,
    //% block="bottom to top"
    BottomToTop
}

/**
 * Ready-made 8 x 8 pictures.
 */
enum MintMatrixPicture {
    //% block="heart"
    Heart,
    //% block="smiley"
    Smiley,
    //% block="sad face"
    Sad,
    //% block="star"
    Star,
    //% block="check mark"
    Check,
    //% block="cross"
    Cross,
    //% block="arrow up"
    ArrowUp,
    //% block="arrow down"
    ArrowDown,
    //% block="arrow left"
    ArrowLeft,
    //% block="arrow right"
    ArrowRight
}

/**
 * Show pictures, shapes and text on a WS2812B LED panel (8x8, 16x16, 8x32 ...).
 * Needs its own 5 V power supply. Connect the grounds of panel and micro:bit.
 */
//% color="#1A8A87" icon="" block="MintWare Matrix"
//% groups='["Setup", "Draw", "Pictures", "Bars", "Text"]'
namespace mintwareMatrix {
    const MAX_SIZE = 64
    const FONT_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ .-!?:,abcdefghijklmnopqrstuvwxyz"
    const FONT_DATA = [
        0x3E, 0x51, 0x49, 0x45, 0x3E, // 0
        0x00, 0x42, 0x7F, 0x40, 0x00, // 1
        0x42, 0x61, 0x51, 0x49, 0x46, // 2
        0x21, 0x41, 0x45, 0x4B, 0x31, // 3
        0x18, 0x14, 0x12, 0x7F, 0x10, // 4
        0x27, 0x45, 0x45, 0x45, 0x39, // 5
        0x3C, 0x4A, 0x49, 0x49, 0x30, // 6
        0x01, 0x71, 0x09, 0x05, 0x03, // 7
        0x36, 0x49, 0x49, 0x49, 0x36, // 8
        0x06, 0x49, 0x49, 0x29, 0x1E, // 9
        0x7E, 0x11, 0x11, 0x11, 0x7E, // A
        0x7F, 0x49, 0x49, 0x49, 0x36, // B
        0x3E, 0x41, 0x41, 0x41, 0x22, // C
        0x7F, 0x41, 0x41, 0x22, 0x1C, // D
        0x7F, 0x49, 0x49, 0x49, 0x41, // E
        0x7F, 0x09, 0x09, 0x09, 0x01, // F
        0x3E, 0x41, 0x49, 0x49, 0x7A, // G
        0x7F, 0x08, 0x08, 0x08, 0x7F, // H
        0x00, 0x41, 0x7F, 0x41, 0x00, // I
        0x20, 0x40, 0x41, 0x3F, 0x01, // J
        0x7F, 0x08, 0x14, 0x22, 0x41, // K
        0x7F, 0x40, 0x40, 0x40, 0x40, // L
        0x7F, 0x02, 0x0C, 0x02, 0x7F, // M
        0x7F, 0x04, 0x08, 0x10, 0x7F, // N
        0x3E, 0x41, 0x41, 0x41, 0x3E, // O
        0x7F, 0x09, 0x09, 0x09, 0x06, // P
        0x3E, 0x41, 0x51, 0x21, 0x5E, // Q
        0x7F, 0x09, 0x19, 0x29, 0x46, // R
        0x46, 0x49, 0x49, 0x49, 0x31, // S
        0x01, 0x01, 0x7F, 0x01, 0x01, // T
        0x3F, 0x40, 0x40, 0x40, 0x3F, // U
        0x1F, 0x20, 0x40, 0x20, 0x1F, // V
        0x3F, 0x40, 0x38, 0x40, 0x3F, // W
        0x63, 0x14, 0x08, 0x14, 0x63, // X
        0x07, 0x08, 0x70, 0x08, 0x07, // Y
        0x61, 0x51, 0x49, 0x45, 0x43, // Z
        0x00, 0x00, 0x00, 0x00, 0x00, // space
        0x00, 0x60, 0x60, 0x00, 0x00, // .
        0x08, 0x08, 0x08, 0x08, 0x08, // -
        0x00, 0x00, 0x5F, 0x00, 0x00, // !
        0x02, 0x01, 0x51, 0x09, 0x06, // ?
        0x00, 0x36, 0x36, 0x00, 0x00, // :
        0x00, 0x80, 0x60, 0x00, 0x00, // ,
        0x20, 0x54, 0x54, 0x54, 0x78, // a
        0x7F, 0x48, 0x44, 0x44, 0x38, // b
        0x38, 0x44, 0x44, 0x44, 0x20, // c
        0x38, 0x44, 0x44, 0x48, 0x7F, // d
        0x38, 0x54, 0x54, 0x54, 0x18, // e
        0x08, 0x7E, 0x09, 0x01, 0x02, // f
        0x18, 0xA4, 0xA4, 0xA4, 0x7C, // g
        0x7F, 0x08, 0x04, 0x04, 0x78, // h
        0x00, 0x44, 0x7D, 0x40, 0x00, // i
        0x40, 0x80, 0x84, 0x7D, 0x00, // j
        0x7F, 0x10, 0x28, 0x44, 0x00, // k
        0x00, 0x41, 0x7F, 0x40, 0x00, // l
        0x7C, 0x04, 0x18, 0x04, 0x78, // m
        0x7C, 0x08, 0x04, 0x04, 0x78, // n
        0x38, 0x44, 0x44, 0x44, 0x38, // o
        0xFC, 0x18, 0x24, 0x24, 0x18, // p
        0x18, 0x24, 0x24, 0x18, 0xFC, // q
        0x7C, 0x08, 0x04, 0x04, 0x08, // r
        0x48, 0x54, 0x54, 0x54, 0x20, // s
        0x04, 0x3F, 0x44, 0x40, 0x20, // t
        0x3C, 0x40, 0x40, 0x20, 0x7C, // u
        0x1C, 0x20, 0x40, 0x20, 0x1C, // v
        0x3C, 0x40, 0x30, 0x40, 0x3C, // w
        0x44, 0x28, 0x10, 0x28, 0x44, // x
        0x0C, 0x50, 0x50, 0x50, 0x3C, // y
        0x44, 0x64, 0x54, 0x4C, 0x44 // z
    ]

    let strip: neopixel.Strip = null
    let pixels: number[] = []
    let ready = false
    let pinSetting = MintMatrixPin.P0
    let gridWidth = 8
    let gridHeight = 8
    let layoutSetting = MintMatrixLayout.RowsZigzag
    let brightness = 20
    let patternColor = 0xFF0000
    let barDirection = MintBarDirection.LeftToRight
    let barLevel = 0

    function toPin(pin: MintMatrixPin): DigitalPin {
        switch (pin) {
            case MintMatrixPin.P0: return DigitalPin.P0
            case MintMatrixPin.P1: return DigitalPin.P1
            case MintMatrixPin.P2: return DigitalPin.P2
            case MintMatrixPin.P8: return DigitalPin.P8
            case MintMatrixPin.P12: return DigitalPin.P12
            case MintMatrixPin.P13: return DigitalPin.P13
            case MintMatrixPin.P14: return DigitalPin.P14
            case MintMatrixPin.P15: return DigitalPin.P15
            default: return DigitalPin.P16
        }
    }

    function rebuild(): void {
        const count = gridWidth * gridHeight
        strip = neopixel.create(toPin(pinSetting), count, NeoPixelMode.RGB)
        pixels = []
        for (let i = 0; i < count; i++) {
            pixels.push(0)
        }
        ready = true
    }

    function ensureReady(): void {
        if (!ready) {
            rebuild()
        }
    }

    // Position of the LED in the chain for the grid cell (x, y), or -1 outside the grid.
    function indexOf(x: number, y: number): number {
        if (x < 0 || y < 0 || x >= gridWidth || y >= gridHeight) {
            return -1
        }
        switch (layoutSetting) {
            case MintMatrixLayout.RowsStraight:
                return y * gridWidth + x
            case MintMatrixLayout.ColumnsZigzag:
                if (x % 2 == 0) {
                    return x * gridHeight + y
                }
                return x * gridHeight + (gridHeight - 1 - y)
            case MintMatrixLayout.ColumnsStraight:
                return x * gridHeight + y
            default:
                if (y % 2 == 0) {
                    return y * gridWidth + x
                }
                return y * gridWidth + (gridWidth - 1 - x)
        }
    }

    function putPixel(x: number, y: number, color: number): void {
        const i = indexOf(x, y)
        if (i >= 0) {
            pixels[i] = color
        }
    }

    function rotateCw(rows: string[]): string[] {
        const n = rows.length
        const out: string[] = []
        for (let r = 0; r < n; r++) {
            let line = ""
            for (let c = 0; c < n; c++) {
                line += rows[n - 1 - c].charAt(r)
            }
            out.push(line)
        }
        return out
    }

    function rotateCcw(rows: string[]): string[] {
        const n = rows.length
        const out: string[] = []
        for (let r = 0; r < n; r++) {
            let line = ""
            for (let c = 0; c < n; c++) {
                line += rows[c].charAt(n - 1 - r)
            }
            out.push(line)
        }
        return out
    }

    function flipRows(rows: string[]): string[] {
        const out: string[] = []
        for (let r = rows.length - 1; r >= 0; r--) {
            out.push(rows[r])
        }
        return out
    }

    function pictureRows(picture: MintMatrixPicture): string[] {
        const arrowUp = [
            "...##...",
            "..####..",
            ".######.",
            "########",
            "...##...",
            "...##...",
            "...##...",
            "...##..."
        ]
        switch (picture) {
            case MintMatrixPicture.Smiley:
                return [
                    "..####..",
                    ".#....#.",
                    "#.#..#.#",
                    "#......#",
                    "#.#..#.#",
                    "#..##..#",
                    ".#....#.",
                    "..####.."
                ]
            case MintMatrixPicture.Sad:
                return [
                    "..####..",
                    ".#....#.",
                    "#.#..#.#",
                    "#......#",
                    "#..##..#",
                    "#.#..#.#",
                    ".#....#.",
                    "..####.."
                ]
            case MintMatrixPicture.Star:
                return [
                    "...##...",
                    "...##...",
                    "########",
                    ".######.",
                    "..####..",
                    "..####..",
                    ".##..##.",
                    ".#....#."
                ]
            case MintMatrixPicture.Check:
                return [
                    "........",
                    ".......#",
                    "......##",
                    "#....##.",
                    "##..##..",
                    ".####...",
                    "..##....",
                    "........"
                ]
            case MintMatrixPicture.Cross:
                return [
                    "#......#",
                    "##....##",
                    ".##..##.",
                    "..####..",
                    "..####..",
                    ".##..##.",
                    "##....##",
                    "#......#"
                ]
            case MintMatrixPicture.ArrowUp:
                return arrowUp
            case MintMatrixPicture.ArrowDown:
                return flipRows(arrowUp)
            case MintMatrixPicture.ArrowLeft:
                return rotateCcw(arrowUp)
            case MintMatrixPicture.ArrowRight:
                return rotateCw(arrowUp)
            default:
                return [
                    ".##..##.",
                    "########",
                    "########",
                    "########",
                    ".######.",
                    "..####..",
                    "...##...",
                    "........"
                ]
        }
    }

    // Draws a bitmap ('#' = on) centred, enlarged by a whole factor if the panel is bigger.
    function drawBitmap(rows: string[], color: number): void {
        const bh = rows.length
        let bw = 0
        for (let r = 0; r < bh; r++) {
            if (rows[r].length > bw) {
                bw = rows[r].length
            }
        }
        if (bw == 0 || bh == 0) {
            return
        }
        let scale = Math.min(Math.idiv(gridWidth, bw), Math.idiv(gridHeight, bh))
        if (scale < 1) {
            scale = 1
        }
        const offX = Math.idiv(gridWidth - bw * scale, 2)
        const offY = Math.idiv(gridHeight - bh * scale, 2)
        for (let r = 0; r < bh; r++) {
            for (let c = 0; c < rows[r].length; c++) {
                if (rows[r].charAt(c) == "#") {
                    for (let dy = 0; dy < scale; dy++) {
                        for (let dx = 0; dx < scale; dx++) {
                            putPixel(offX + c * scale + dx, offY + r * scale + dy, color)
                        }
                    }
                }
            }
        }
    }

    function glyph(ch: string): number[] {
        let index = FONT_CHARS.indexOf(ch)
        if (index < 0) {
            index = FONT_CHARS.indexOf(ch.toUpperCase())
        }
        if (index < 0) {
            index = FONT_CHARS.indexOf("?")
        }
        const out: number[] = []
        for (let i = 0; i < 5; i++) {
            out.push(FONT_DATA[index * 5 + i])
        }
        return out
    }

    // Umlauts have no dots in this 5 x 7 font, other non-ASCII characters are dropped.
    function simplify(text: string): string {
        let t = text
        t = t.split("ä").join("a").split("ö").join("o").split("ü").join("u")
        t = t.split("Ä").join("A").split("Ö").join("O").split("Ü").join("U")
        t = t.split("ß").join("ss")
        let out = ""
        for (let i = 0; i < t.length; i++) {
            if (t.charCodeAt(i) < 128) {
                out += t.charAt(i)
            }
        }
        return out
    }

    function textColumns(text: string): number[] {
        const cols: number[] = []
        const t = simplify(text)
        for (let i = 0; i < t.length; i++) {
            const g = glyph(t.charAt(i))
            for (let k = 0; k < 5; k++) {
                cols.push(g[k])
            }
            cols.push(0)
        }
        return cols
    }

    function drawColumns(cols: number[], offset: number, color: number): void {
        const top = Math.idiv(gridHeight - 8, 2)
        for (let i = 0; i < cols.length; i++) {
            const x = offset + i
            if (x >= 0 && x < gridWidth) {
                for (let bit = 0; bit < 8; bit++) {
                    if ((cols[i] >> bit) & 1) {
                        putPixel(x, top + bit, color)
                    }
                }
            }
        }
    }

    /**
     * Set up the LED panel: pin, size and wiring. If you skip this block, an 8x8 panel
     * on P0 with zigzag rows is used.
     * @param pin pin the panel data input (DIN) is connected to
     * @param size panel size: 8x8, 16x16 or 32x8 (32 columns wide, 8 rows high)
     * @param layout how the LED chain runs over the panel
     */
    //% blockId=mintwarematrix_setup
    //% block="set up matrix at pin %pin size %size layout %layout"
    //% pin.defl=MintMatrixPin.P0
    //% size.defl=MintMatrixSize.Size8x8
    //% layout.defl=MintMatrixLayout.RowsZigzag
    //% help=github:mintware-matrix/docs/setup
    //% group="Setup" weight=100
    export function setup(pin: MintMatrixPin, size: MintMatrixSize, layout: MintMatrixLayout): void {
        pinSetting = pin
        if (size == MintMatrixSize.Size16x16) {
            gridWidth = 16
            gridHeight = 16
        } else if (size == MintMatrixSize.Size32x8) {
            gridWidth = 32
            gridHeight = 8
        } else {
            gridWidth = 8
            gridHeight = 8
        }
        layoutSetting = layout
        barLevel = 0
        rebuild()
    }

    /**
     * Set the brightness of the whole panel. Keep it low: a full white 8 x 8 panel needs almost 4 A.
     * @param level brightness from 0 to 255, eg: 20
     */
    //% blockId=mintwarematrix_setbrightness
    //% block="set matrix brightness %level"
    //% level.min=0 level.max=255 level.defl=20
    //% help=github:mintware-matrix/docs/set-brightness
    //% group="Setup" weight=90
    export function setBrightness(level: number): void {
        brightness = Math.constrain(level, 0, 255)
    }

    /**
     * Switch all LEDs off in memory. Use "show matrix" to see the change.
     */
    //% blockId=mintwarematrix_clear
    //% block="clear matrix"
    //% help=github:mintware-matrix/docs/clear
    //% group="Draw" weight=100
    export function clear(): void {
        ensureReady()
        for (let i = 0; i < pixels.length; i++) {
            pixels[i] = 0
        }
    }

    /**
     * Fill the whole panel with one color. Use "show matrix" to see the change.
     * @param color color of all LEDs
     */
    //% blockId=mintwarematrix_fill
    //% block="fill matrix with %color"
    //% color.shadow=neopixel_colors
    //% help=github:mintware-matrix/docs/fill
    //% group="Draw" weight=95
    export function fill(color: number): void {
        ensureReady()
        for (let i = 0; i < pixels.length; i++) {
            pixels[i] = color
        }
    }

    /**
     * Set one LED. x counts from the left, y from the top, both start at 0.
     * Use "show matrix" to see the change.
     * @param x column from the left, eg: 0
     * @param y row from the top, eg: 0
     * @param color color of the LED
     */
    //% blockId=mintwarematrix_plot
    //% block="plot x %x y %y color %color"
    //% x.min=0 x.max=63 x.defl=0
    //% y.min=0 y.max=63 y.defl=0
    //% color.shadow=neopixel_colors
    //% help=github:mintware-matrix/docs/plot
    //% group="Draw" weight=90
    export function plot(x: number, y: number, color: number): void {
        ensureReady()
        putPixel(x, y, color)
    }

    /**
     * Draw a straight line. Use "show matrix" to see the change.
     * @param x1 start column, eg: 0
     * @param y1 start row, eg: 0
     * @param x2 end column, eg: 7
     * @param y2 end row, eg: 7
     * @param color color of the line
     */
    //% blockId=mintwarematrix_drawline
    //% block="draw line from x %x1 y %y1 to x %x2 y %y2 color %color"
    //% x1.min=0 x1.max=63 x1.defl=0
    //% y1.min=0 y1.max=63 y1.defl=0
    //% x2.min=0 x2.max=63 x2.defl=7
    //% y2.min=0 y2.max=63 y2.defl=7
    //% color.shadow=neopixel_colors
    //% help=github:mintware-matrix/docs/draw-line
    //% group="Draw" weight=80
    export function drawLine(x1: number, y1: number, x2: number, y2: number, color: number): void {
        ensureReady()
        let x = Math.constrain(x1, -1000, 1000)
        let y = Math.constrain(y1, -1000, 1000)
        const xe = Math.constrain(x2, -1000, 1000)
        const ye = Math.constrain(y2, -1000, 1000)
        const dx = Math.abs(xe - x)
        const dy = Math.abs(ye - y)
        let sx = -1
        if (x < xe) {
            sx = 1
        }
        let sy = -1
        if (y < ye) {
            sy = 1
        }
        let err = dx - dy
        while (true) {
            putPixel(x, y, color)
            if (x == xe && y == ye) {
                break
            }
            const e2 = 2 * err
            if (e2 > -dy) {
                err -= dy
                x += sx
            }
            if (e2 < dx) {
                err += dx
                y += sy
            }
        }
    }

    /**
     * Draw a rectangle, as outline or filled. Use "show matrix" to see the change.
     * @param x left column, eg: 0
     * @param y top row, eg: 0
     * @param width width in LEDs, eg: 4
     * @param height height in LEDs, eg: 4
     * @param color color of the rectangle
     * @param filled true fills the rectangle, false draws only the outline
     */
    //% blockId=mintwarematrix_drawrect
    //% block="draw rectangle x %x y %y width %width height %height color %color filled %filled"
    //% x.min=0 x.max=63 x.defl=0
    //% y.min=0 y.max=63 y.defl=0
    //% width.min=1 width.max=64 width.defl=4
    //% height.min=1 height.max=64 height.defl=4
    //% color.shadow=neopixel_colors
    //% filled.defl=false
    //% help=github:mintware-matrix/docs/draw-rect
    //% group="Draw" weight=70
    export function drawRect(x: number, y: number, width: number, height: number, color: number, filled: boolean): void {
        ensureReady()
        const w = Math.constrain(width, 0, MAX_SIZE)
        const h = Math.constrain(height, 0, MAX_SIZE)
        for (let j = 0; j < h; j++) {
            for (let i = 0; i < w; i++) {
                if (filled || i == 0 || j == 0 || i == w - 1 || j == h - 1) {
                    putPixel(x + i, y + j, color)
                }
            }
        }
    }

    /**
     * Send everything drawn so far to the panel.
     */
    //% blockId=mintwarematrix_show
    //% block="show matrix"
    //% help=github:mintware-matrix/docs/show
    //% group="Draw" weight=60
    export function show(): void {
        ensureReady()
        strip.setBrightness(brightness)
        for (let i = 0; i < pixels.length; i++) {
            strip.setPixelColor(i, pixels[i])
        }
        strip.show()
    }

    /**
     * Show a ready-made picture. The panel is cleared first and updated at once.
     * On bigger panels the picture is enlarged and centered.
     * @param picture the picture to show
     * @param color color of the picture
     */
    //% blockId=mintwarematrix_showpicture
    //% block="show picture %picture color %color"
    //% picture.defl=MintMatrixPicture.Heart
    //% color.shadow=neopixel_colors
    //% help=github:mintware-matrix/docs/show-picture
    //% group="Pictures" weight=100
    export function showPicture(picture: MintMatrixPicture, color: number): void {
        clear()
        drawBitmap(pictureRows(picture), color)
        show()
    }

    /**
     * Set the color used by "show pattern". Default is red.
     * @param color color of the pattern
     */
    //% blockId=mintwarematrix_setpatterncolor
    //% block="set pattern color %color"
    //% color.shadow=neopixel_colors
    //% help=github:mintware-matrix/docs/set-pattern-color
    //% group="Pictures" weight=95
    export function setPatternColor(color: number): void {
        patternColor = color
    }

    function showPatternText(pattern: string): void {
        const rows: string[] = []
        let line = ""
        for (let i = 0; i < pattern.length; i++) {
            const ch = pattern.charAt(i)
            if (ch == "\n") {
                if (line.length > 0) {
                    rows.push(line)
                }
                line = ""
            } else if (ch == "#" || ch == ".") {
                line += ch
            }
        }
        if (line.length > 0) {
            rows.push(line)
        }
        clear()
        drawBitmap(rows, patternColor)
        show()
    }

    /**
     * Show your own 8x8 picture. Click the dots to draw it. The panel is cleared first and updated at once.
     * The color comes from "set pattern color". On bigger panels the picture is enlarged and centered.
     * @param pattern the picture drawn in the editor
     */
    //% blockId=mintwarematrix_showpattern
    //% block="show pattern 8x8"
    //% imageLiteral=1 imageLiteralColumns=8 imageLiteralRows=8
    //% help=github:mintware-matrix/docs/show-pattern
    //% group="Pictures" weight=90
    export function showPattern(pattern: string): void {
        showPatternText(pattern)
    }

    /**
     * Show your own 16x16 picture for a 16x16 panel. Click the dots to draw it.
     * The panel is cleared first and updated at once. The color comes from "set pattern color".
     * @param pattern the picture drawn in the editor
     */
    //% blockId=mintwarematrix_showpattern16
    //% block="show pattern 16x16"
    //% imageLiteral=1 imageLiteralColumns=16 imageLiteralRows=16
    //% help=github:mintware-matrix/docs/show-pattern-16x16
    //% group="Pictures" weight=89
    export function showPattern16(pattern: string): void {
        showPatternText(pattern)
    }

    /**
     * Show your own picture for an 8x32 panel (32 columns wide, 8 rows high). Click the dots to draw it.
     * The panel is cleared first and updated at once. The color comes from "set pattern color".
     * @param pattern the picture drawn in the editor
     */
    //% blockId=mintwarematrix_showpattern32
    //% block="show pattern 32x8"
    //% imageLiteral=1 imageLiteralColumns=32 imageLiteralRows=8
    //% help=github:mintware-matrix/docs/show-pattern-32x8
    //% group="Pictures" weight=88
    export function showPattern32(pattern: string): void {
        showPatternText(pattern)
    }

    /**
     * Show one letter, digit or sign. Only the first character of the text is used.
     * Capital and small letters are shown.
     * @param text the character to show, eg: "A"
     * @param color color of the character
     */
    //% blockId=mintwarematrix_showchar
    //% block="show character %text color %color"
    //% text.defl="A"
    //% color.shadow=neopixel_colors
    //% help=github:mintware-matrix/docs/show-char
    //% group="Text" weight=100
    export function showChar(text: string, color: number): void {
        clear()
        const t = simplify(text)
        if (t.length > 0) {
            drawColumns(glyph(t.charAt(0)), Math.idiv(gridWidth - 5, 2), color)
        }
        show()
    }

    /**
     * Scroll a text over the panel from right to left. The program waits until the text is gone.
     * Capital and small letters are shown, umlauts without dots.
     * @param text the text to scroll, eg: "HALLO"
     * @param color color of the text
     * @param speed pause between two steps in milliseconds, eg: 80
     */
    //% blockId=mintwarematrix_scrolltext
    //% block="scroll text %text color %color speed %speed ms"
    //% text.defl="HALLO"
    //% color.shadow=neopixel_colors
    //% speed.min=10 speed.max=500 speed.defl=80
    //% help=github:mintware-matrix/docs/scroll-text
    //% group="Text" weight=90
    export function scrollText(text: string, color: number, speed: number): void {
        const cols = textColumns(text)
        const pause = Math.constrain(speed, 10, 500)
        for (let offset = gridWidth; offset > -cols.length; offset--) {
            clear()
            drawColumns(cols, offset, color)
            show()
            basic.pause(pause)
        }
    }

    /**
     * Mix a color from red, green and blue.
     * @param red amount of red from 0 to 255, eg: 255
     * @param green amount of green from 0 to 255, eg: 0
     * @param blue amount of blue from 0 to 255, eg: 128
     */
    //% blockId=mintwarematrix_rgb
    //% block="red %red green %green blue %blue"
    //% red.min=0 red.max=255 red.defl=255
    //% green.min=0 green.max=255 green.defl=0
    //% blue.min=0 blue.max=255 blue.defl=128
    //% help=github:mintware-matrix/docs/rgb
    //% group="Draw" weight=50
    export function rgb(red: number, green: number, blue: number): number {
        return neopixel.rgb(Math.constrain(red, 0, 255), Math.constrain(green, 0, 255), Math.constrain(blue, 0, 255))
    }

    /**
     * Mix a color from hue, saturation and luminosity. Hue 0 is red, 120 green, 240 blue.
     * @param hue color tone from 0 to 360, eg: 0
     * @param saturation color strength from 0 to 99, eg: 99
     * @param luminosity lightness from 0 to 99, eg: 50
     */
    //% blockId=mintwarematrix_hsl
    //% block="hue %hue saturation %saturation luminosity %luminosity"
    //% hue.min=0 hue.max=360 hue.defl=0
    //% saturation.min=0 saturation.max=99 saturation.defl=99
    //% luminosity.min=0 luminosity.max=99 luminosity.defl=50
    //% help=github:mintware-matrix/docs/hsl
    //% group="Draw" weight=45
    export function hsl(hue: number, saturation: number, luminosity: number): number {
        let h = Math.constrain(Math.round(hue), 0, 360) % 360
        const s = Math.constrain(saturation, 0, 99)
        const l = Math.constrain(luminosity, 0, 99)
        // chroma, largest color part (0 to 255)
        const c = Math.idiv(((100 - Math.abs(2 * l - 100)) * s * 256), 10000)
        const sector = Math.idiv(h, 60)
        const rest = Math.idiv((h - sector * 60) * 256, 60)
        const temp = Math.abs((((sector % 2) * 256) + rest) % 512 - 256)
        const x = Math.idiv(c * (256 - temp), 256)
        let r1 = 0
        let g1 = 0
        let b1 = 0
        if (sector == 0) {
            r1 = c
            g1 = x
        } else if (sector == 1) {
            r1 = x
            g1 = c
        } else if (sector == 2) {
            g1 = c
            b1 = x
        } else if (sector == 3) {
            g1 = x
            b1 = c
        } else if (sector == 4) {
            r1 = x
            b1 = c
        } else {
            r1 = c
            b1 = x
        }
        const m = Math.idiv(Math.idiv(l * 2 * 256, 100) - c, 2)
        return rgb(r1 + m, g1 + m, b1 + m)
    }

    // Number of bar segments: one per column (left to right) or one per row (bottom to top).
    function barSegments(): number {
        if (barDirection == MintBarDirection.LeftToRight) {
            return gridWidth
        }
        return gridHeight
    }

    // Traffic light colors by position: up to 80% green, up to 90% orange, above red.
    function barSegmentColor(index: number, segments: number): number {
        const percent = Math.idiv((index + 1) * 100, segments)
        if (percent <= 80) {
            return 0x00FF00
        }
        if (percent <= 90) {
            return 0xFF8000
        }
        return 0xFF0000
    }

    function drawBar(level: number, traffic: boolean, color: number): void {
        const segments = barSegments()
        clear()
        for (let i = 0; i < level; i++) {
            let c = color
            if (traffic) {
                c = barSegmentColor(i, segments)
            }
            if (barDirection == MintBarDirection.LeftToRight) {
                for (let y = 0; y < gridHeight; y++) {
                    putPixel(i, y, c)
                }
            } else {
                for (let x = 0; x < gridWidth; x++) {
                    putPixel(x, gridHeight - 1 - i, c)
                }
            }
        }
        show()
    }

    function runBar(value: number, speed: number, traffic: boolean, color: number): void {
        ensureReady()
        const segments = barSegments()
        const v = Math.constrain(value, 0, 1023)
        const target = Math.constrain(Math.idiv(v * segments * 2 + 1023, 2046), 0, segments)
        const pause = Math.constrain(speed, 0, 2000)
        if (barLevel > segments) {
            barLevel = segments
        }
        if (pause == 0 || barLevel == target) {
            barLevel = target
            drawBar(barLevel, traffic, color)
            return
        }
        while (barLevel != target) {
            if (barLevel < target) {
                barLevel += 1
            } else {
                barLevel -= 1
            }
            drawBar(barLevel, traffic, color)
            if (barLevel != target) {
                basic.pause(pause)
            }
        }
    }

    /**
     * Choose the direction in which bars grow. Default is left to right.
     * @param direction direction of the bar
     */
    //% blockId=mintwarematrix_setbardirection
    //% block="set bar direction %direction"
    //% direction.defl=MintBarDirection.LeftToRight
    //% help=github:mintware-matrix/docs/set-bar-direction
    //% group="Bars" weight=100
    export function setBarDirection(direction: MintBarDirection): void {
        barDirection = direction
        barLevel = 0
    }

    /**
     * Show a signal as a bar with traffic light colors: up to 80% green, 80 to 90% orange, above 90% red.
     * The bar fills the whole panel across its length. It moves to the new value one step at a time.
     * @param value signal value from 0 to 1023, eg: 512
     * @param speed pause in milliseconds per step, 0 jumps at once, eg: 50
     */
    //% blockId=mintwarematrix_showbar
    //% block="show traffic light bar value %value speed %speed ms"
    //% value.min=0 value.max=1023 value.defl=512
    //% speed.min=0 speed.max=2000 speed.defl=50
    //% help=github:mintware-matrix/docs/show-bar
    //% group="Bars" weight=90
    export function showBar(value: number, speed: number): void {
        runBar(value, speed, true, 0)
    }

    /**
     * Show a signal as a bar in one color you choose.
     * The bar fills the whole panel across its length. It moves to the new value one step at a time.
     * @param value signal value from 0 to 1023, eg: 512
     * @param speed pause in milliseconds per step, 0 jumps at once, eg: 50
     * @param color color of the bar
     */
    //% blockId=mintwarematrix_showbarcolor
    //% block="show bar value %value speed %speed ms color %color"
    //% value.min=0 value.max=1023 value.defl=512
    //% speed.min=0 speed.max=2000 speed.defl=50
    //% color.shadow=neopixel_colors
    //% help=github:mintware-matrix/docs/show-bar-color
    //% group="Bars" weight=80
    export function showBarColor(value: number, speed: number, color: number): void {
        runBar(value, speed, false, color)
    }
}
