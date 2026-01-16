setcpm(100/4)

$: chord("<Am11 Dm11>/4")
.anchor("<e4 g4 b4>")
.struct("x").voicing()
.vib("1:.1").s("sine").fm(.4).fmh(1.01).att(.1)
.orbit(3).room(.5)

$: s("crate_bd - - [- crate_bd*2]").duck(3)
.swingBy(.2, 4)
$: s("- crate_sd - crate_sd").early(.02)
$: s("crate_hh*8").n(1)
.speed(rand.range(1,.95)).room(.2)
.swingBy(.2, 4)

$: note("<a1 d1>").struct("x(3,8) -")
.s("saw").lpf(200).lpe(2).lpd(.2)
.dist(2).fm(2)

$: note("a6@3 <g6 [b6 c7] g7 [c7 bb6]>")
.vib("[4,3]:.2").s("sine").room(.6).gain(.3)
.fm(perlin.range(0,2)).rel(.4)
.swingBy(.2, 4)

$: s("crate_rd*4").gain(.2).n(irand(4)).clip(2)