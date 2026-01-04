/*
@title Theme From Ernest Borgnine
*/
// const melody = "<G#5 G5 F5 F4 G#5 D#4 _ D#4 D#5 _ F5 C#4 G#5 _ A#5 C4 C5 _ C#5 F4 _ G#5 G5 D#4 _ F5 D#5 C#4 C6 G#5 A#5 C7>"
const melody = "<[F#5 F#5 D5 B4] [~ B4 ~ E5] [~ E5 ~ E5] [G#5 G#5 A5 B5]>"

setcpm(165 / 4)
$:note(melody)
  .fast(2)
  .s("supersaw")
  .lpf(1800).lpa(.5).lpenv(-1).ftype(2)
  .decay(.7).sustain(.9).release(.1)
  .room(1).rfade(17)
  .orbit(2)
  .gain(.5)
._pianoroll()
$:note(melody)
  .fast(2)
  .s("sin")
  .transpose(-12)
  .attack(0).decay(.9).sustain(.9)
  .delay(.3).delayfeedback(.4)
  .gain(.4)
._scope()