music.play(music.stringPlayable("C5 B A G F E D C ", 120), music.PlaybackMode.UntilDone)
basic.showLeds(`
    # . . . #
    # # . # #
    # . # . #
    # . . . #
    # . . . #
    `)
music.play(music.stringPlayable("F B C F E E A - ", 120), music.PlaybackMode.UntilDone)
basic.showLeds(`
    # # # # #
    . . . # .
    . # . . .
    # . . . .
    # # # # #
    `)
music.play(music.stringPlayable("A F E F D G E F ", 120), music.PlaybackMode.UntilDone)
basic.showIcon(IconNames.Heart)
basic.showString("Hello!")
basic.pause(2000)
music.play(music.stringPlayable("E B C5 A B G A F ", 120), music.PlaybackMode.UntilDone)
basic.showString("me and ma are maiking this")
music.play(music.stringPlayable("C D E F G A B C5 ", 120), music.PlaybackMode.UntilDone)
