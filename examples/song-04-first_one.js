// @title The First One @by rFAXbc

const SCALE = "g:minor"

const mixer = (() => {
  
  const kalimba = ({ 
    ribStart = 4, 
    ribLen = 2, 
  } = {}) => s("gm_kalimba*4")
      .n(irand(12))
      .scale(SCALE)
      .rib(ribStart, ribLen)
      .room(0.3)
      .roomsize(.8)
  
  const busyKalimba = (...args) => kalimba(...args)
    .off(1/16, x => x.add(irand))
    .delay("0.65:0.25:0.9 0.65:0.125:0.7")
    .delayfb(rand.range(.2, .6))
  
  const strings = () => n("<[[1, 3, 5] [3, 5, 7]]@2 [2, 4, 6]@2>")
    .scale(SCALE)
    .s("gm_synth_strings_1")
    .clip(.7)
    .adsr(".9:1:1:.9")
    .lpf(600)
    .lpq(18)
    .lpa(2)
    .lpr(2)
    .room(0.5)
    .roomsize(8)
  
  const kick = () => s("bd:4").beat("0,7,10", 16).dist(.6)
  
  const snare = () => s("sd:6").beat(3, 4)
  
  const hats = () => s("hh*16")
    .velocity(rand)
    .decay(0.04)
    .room(.2)
    .roomsize(2)
  
  const bass = () => {
    const pattern = n("[0*2 <3 5 7>*4]*2")
      .scale(SCALE)
  
    return stack(
      pattern 
        .adsr(".0001:.1:.1:.1")
        .s(stack("triangle", "sawtooth*2"))
        .trans(-12)
        .phaser("0.65:0.25:0.9 0.65:0.125:0.7")
        .lpf(sine.range(500, 9000)),
        
      pattern
        .s(sine)
        .adsr(".0001:.1:.1:.1")
        .trans(-5)
      )
  }


  const x = slider(1, 0, 1, 1)
  return {
    kalimba: (opts) => kalimba(opts).postgain(true && slider(0.672)),
    busyKalimba: (opts) => busyKalimba(opts).postgain(true && slider(0.705)),
    bass: () => bass().postgain(true && slider(0.584)),
    strings: () => strings().postgain(true && slider(0.382)),
    kick: () => kick().postgain(true && slider(0.333)),
    snare: () => snare().postgain(true && slider(0.779)),
    hats: () => hats().postgain(true && slider(0.192)),
  }
})()

const {
  kalimba,
  busyKalimba,
  bass,
  strings,
} = mixer

  const drums = (configure = x => x) => {

    let sounds = Object.fromEntries(['kick', 'snare', 'hats'].map(d => {
      return [d, mixer[d]()]
    }))
  
    if(Array.isArray(configure)) {
      sounds = Object.keys(sounds)
        .filter(d => configure.includes(d))
        .map(d => sounds[d])
    } else {
      sounds = Object.values(configure(sounds))
    }
      
    return stack(...sounds).bank("rolandtr909").compressor("-15:10:15:.02:.002")
  }

const intro = stack(
  arrange(
    [20, kalimba()]
  ),
  arrange(
    [4, silence],
    [16, strings()],
  ),
  arrange(
    [12, silence],
    [4, drums(({ kick }) => ({
      kick: kick.mask("<1 [1 0 0 0]>")
    }))],
    [4, drums(({ kick, hats }) => ({
      hats,
      kick: kick.mask("<1 [1 0 0 0]>"),
    }))]
  )
)

const breakA = arrange(
  [2, stack(strings(), kalimba())],
  [2, kalimba({ ribStart: 17 })
    .phaser(2)
    .mask("<[1 0 0 0] [1]>")
    .delay("<1 [1 1 1 0]>")
    .delayfb(0.5)
   ] 
)

const partA = arrange(
  [4, stack(drums(['kick']), bass())],
  [4, stack(drums(), bass())],
  [8, stack(kalimba(), drums(), bass())],
)

const breakB = stack(
  arrange(
    [6, kalimba({ ribStart: 8, ribLen: 4 })],
    [2, kalimba({ ribStart: 8, ribLen: 4 }).gain("<0 [1 1 0]>")],
  ),
  arrange(
    [6, drums(['hats'])],
    [1, silence],
    [1, drums(['snare'])],
  ),
  arrange(
    [6, bass().lpf(1200).hpf(600)],
    [2, bass().lpf(20000).hpf(20).gain("<1 [0 0 1]>")],
  )
)

const partB = arrange(
  [16, stack(
    bass(), 
    strings(),
    busyKalimba({  ribStart: 8, ribLen: 4 }),
    drums((kit) => ({ ...kit, snare: kit.snare.delay("<0 0.4>")})),
  )]
)

const outro = stack(
  arrange(
    [12, kalimba({ ribStart: 8, ribLen: 4 })],
    [2, kalimba({ ribStart: 8 })],
    [2, kalimba({ ribStart: 8, ribLen: 1 })],
    [4, silence],
  ),
  arrange(
    [4, drums()],
    [8, drums(['kick', 'snare'])],
    [4, drums(['kick'])],
    [4, silence]
  ),
  arrange(
    [12, strings()],
    [8, silence],
  ),
)

$: arrange(
  [20, intro],
  [4, breakA],
  [16, partA],
  [8, breakB],
  [16, partB],
  [20, outro],
  [8, silence],
)