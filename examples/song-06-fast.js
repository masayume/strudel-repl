
samples('github:tidalcycles/dirt-samples')

setcpm(175/4)

$melody: n(`{
 0 0 2 0 3 0 4 3
 2 2 4 2 6 2 4 2
 -1 -1 1 -1 2 -1 3 2
 -2 -2 0 -2 2 -2 2 1
}/4`)
.scale("<A:minor>")
.sound("juno")
.delay(.25)
.penv("{0!14 1!1}/4")
.postgain(1.25)
// ._pianoroll()

$:chord("<Am C G F>")
.struct("[x - x -]!3 [x - x x]")
.sound("saw")
.voicing()
.delay(.40)
.gain(0.75)
.mask("<[0 0 0 0]!8 [1 1 1 1]!12 [0 0 0 0]!4 [1 1 1 1]!16>")
// ._spectrum()

$:chord("<Am C G F>")
.sound("gm_distortion_guitar")
.voicing()
.transpose(-12)
.mask("<[0 0 0 0]!20 [1 1 1 1]!8 [0 0 0 0]!8 [1 1 1 1]!4>")
// ._spectrum()

$arpegios: n("0 - 0 0".add(sine.range(0, 7)))
  .fast(4)
.scale("<A:minor C:major G:major F:major>")
.transpose(24)
.sound("sine")
.delay(.5)
.postgain(2)
.mask("<[0 0 0 0]!12 [1 1 1 1]!8 [0 0 0 0]!20>")
// ._scope()

$arpegios: n(`{
 0 0 2 0 3 0 4 3
 2 2 4 2 6 2 4 2
 -1 -1 1 -1 2 -1 3 2
 -2 -2 0 -2 2 -2 2 1
}/4`)
.scale("<A:minor>")
.sound("gm_distortion_guitar")
.delay(.5)
.postgain(2)
.penv("{0!5 4!2 0!5 4!2}/4")
.mask("<[0 0 0 0]!28 [1 1 1 1]!12>")
// ._scope()

$bass: n(`{
 0 - 0 2 0 2 0 0
 2 - 2 4 2 4 2 0
 -1 - -1 -1 -1 - -1 -1 
 -2 - -2 - -2 - -2 -
}/4`)
.sound("gm_acoustic_bass").room(.5)
.scale("<A:minor>")
.postgain(5)
.transpose(-24)
.mask("<[0 0 0 0]!4 [1 1 1 1]!16 [0 0 0 0]!4 [1 1 1 1]!16>")
// ._pianoroll()

$:s(`
[bd - - -] [bd - - -] [bd - - -] [bd - - -],
[- - - -] [sd - - -] [- - - -] [sd - - -]
`)
.mask("<[0 0 0 0]!6 [1 1 1 1]!14 [0 0 0 0]!4 [1 1 1 1]!16>")
  // ._punchcard()