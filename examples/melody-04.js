setcpm(55/4)

// warm pad - flowing, nostalgic phrases
$: note("[g4 ~ bb4 c5] [d5 ~ c5 bb4] [g4 ~ bb4 c5] [d5 c5 bb4 a4] [c5 ~ bb4 a4] [g4 ~ f4 ~] [bb4 ~ a4 g4] [g4 ~ ~ ~]")
  .s("triangle").lpf(1800).gain(0.6).room(0.25)

// solo jazz guitar, cold and nasal
$: note("g1 d1 g1 d1 g1 d1 f1 g1").s("gm_electric_guitar_jazz").clip(.5)

// unimportant noise
$: s("- pink").fast(8).dec(.05).ply("1!7 2")