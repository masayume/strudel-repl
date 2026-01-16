// @title Billie Jean
// @by MJ
// @license cl
// arranged by sinus@sinpi.net

setcps(0.5)
// setcps(8) //FAST
// setcps(0.3) //SLOW
// map
const structure = `<intro@14 verse1@12 verse2@12 bridge@8 ref@12 verse3@12 verse4@12 bridge@8 ref@12 ref@12 solos@8>`

// BASS
const basspatt = structure.pickSqueeze({
    intro: `- - walk@4 walk@4 walk@4`,
    verse1:`walk@4  walkup walkdn walk@2  walkup walkdn walk@2`,
    verse2:`walk@4  walkup walkdn walk@2  walkup walkdn walk@2`,
    bridge:`bridga bridgb  bridga bridgb  bridga bridgb  bridge briddd`,
    ref:   `walk@4  walkup walkdn walk@2  walkup walkdn walk@2`,
    verse3:`walk@4  walkup walkdn walk@2  walkup walkdn walk@2`,
    verse4:`walk@4  walkup walkdn walk@2  walkup walkdn walk@2`, 
    solos: `walk@4  walk@4`
})
var BASS=note(basspatt.pick({
    walk:  "a1 e1 g1 a1 g1 e1 d1 e1",
    walkup:"d2 a1 c2 d2 -  a1 g1 a1",
    walkdn:"d2 a1 c2 d2 -  a1 g1 e1",
    bridga:"f1@4 - f1 - [g1 g#1]",   
    bridgb:"a1@4 a0@2 a1 a0",        
    bridge:"f1@4 - f1 - [g1 c1]",    
    briddd:"e1 e1 e1 e1 e1 e1 e1 e1",
  }))
.dec(basspatt.pick({
  walk:  "[.4 .2 .2 .4 .2!4]",        //0
  walkup:"[.4 .2 .2 .4 - .2 .3 .2]",  //1
  walkdn:"[.4 .2 .2 .4 - .2 .3 .2]",  //2
  bridga:"0",bridgb:"0",bridge:"0",                 //4,5,6
  briddd:".2",                        //3
}))
.sus(basspatt.pick({
  walk:".1",  walkup:".1",  walkdn:".1",  briddd:".1", //0,1,2,3
  bridga:".7",  bridgb:".7",  bridge:".7",        //4,5,6
}))
.s('supersaw').lp(1000).clip(.95).room(0.2,10)


// DRUMS
const drumpatt=structure.pickSqueeze({
  intro: `a!2 a!4 a!4 a!4`,
  verse1:`a!4 a!4 a!4`,
  verse2:`a!4 a!4 a!3 b`,
  bridge:`a!4 a!4`,
  ref:   `a!4 a!4 a!4`,
  verse3:`a!4 a!4 a!4`,
  verse4:`a!4 a!4 a!3 b`,
  solos: `a!4 a!4 a!4 a!3 b`})
var DRUMS=s(drumpatt.pick({
    a:"[bd sh sd sh bd sh sd sh]",
    b:"[bd sh sd sh bd sh sd [sd sd]]"
  }))
  .gain(drumpatt.pick({
    a:".5 .6 .2 .6 .5 .6 .2 .6",
    b:".5 .6 .2 .6 .5 .6 .2 [.2]",
  }))

// CHORDS
var CHORDS=note(structure.pickSqueeze({
  intro: `-!5 0 0`,
  verse1:`0 0     1 0     1 0`,
  verse2:`0 0     1 0     1 0`,
  bridge:`2 2     2 3        `,
  ref:   `0 0     1 0     1 0`,
  verse3:`0 0     1 0     1 0`,
  verse4:`0 0     1 0     1 0`,
  solos: `0 0 0 0`,
}).pickSqueeze([
    "[{e3,a3} -@2 {e3,b3} -@4 {e3,c4} -@2 {e3,b3} -@4]",
    "[{e3,a3} -@2 {e3,a3} -@4 {e3,a3} -@2 {e3,a3}@5]",
    "[{f3,a3,c4} @7 -  {e3,a3,c4} @7 -]",
    "[{f3,a3,c4} @7 -  {e3,g#3,b3} @7 -]"
  ]))
  .s("square").lp(2500).v("0:2").att(0.05).dec(0.1).sus(0.2).clip(.9).room(0.7,10).gain(0.3)

// VOCALS
var VOCALS = note(structure.pickSqueeze({
intro:`-`,
verse1:`
[- - e3 e3 e3 d3 c3 d3 c3 e3@2 [d3 c3] [d3 -] [c3 -] e3@2]
[- e3 e3 e3 e3 d3 c3 d3 c3 e3@2 d3@2 c3 b2 a2]
[- - - - [[- - [a2 b2] a2]!3]@12]
[-@8 - a2 c3 d3@2 c3 b2 a2]
[- - - - [[- - [a2 b2] a2]!3]@12]
[- - - - - - - - - - - - - - - -]
`,
verse2:`
[- - e3 e3 e3 d3 c3 d3 c3 e3@2 [d3 c3] [d3 -] [c3 -] e3@2]
[- e3 e3 e3 e3 d3 c3 d3 c3 e3@2 d3@2 c3 b2 a2]
[- - - - [[- - [a2 b2] a2]!3]@12]
[-@8 - a2 c3 d3@2 c3 b2 a2]
[- - - - [[- - [a2 b2] a2]!3]@12]
[- - - - - - - - - - - - - - - -]
`,
bridge:`
[a3 - a3 a3 - a3 - a3 - c4@3 - - a3 -    c4 - a3 a3 - g3 - a3 g3 e3@2  - - - a3 -]
[a3 - a3 a3 - a3 - a3 - c4@5 b3 a3       -@8 - - - - - - a3 -]
[[a3 g3 - a3 g3 -]@7 a3 - c4@3 - - a3 -  c4 - a3 a3 - g3 - a3 g3 e3@2  - - - a3 -]
[f3 - f3 f3 - g3 - a3@5 - - a3 -         g#3 - g#3 g#3 - [a3 - b3@2 - -]@7 - - - - ]
`,
ref:`
[- - a3 a3 [g3@3 -]@2 e3 -   [a3 -] [a3@3 -]@2 g3@2 e3 - - ]
[- [a3 -] [a3 -] [a3 -] g3@2 e3 -  [a3 -] c4 - d4@2 c4 b3 a3 ]
[- - - - - a3 - [a3 -]     e4@2 d4 - [a3 -] f3 - e3 ]
[-@8                   - [a3 -] [c4 -] d4@2 c4 b3 a3 ]
[- - - - - a3 - [a3 -]     e4@2 d4 - [a3 -] f3 - e3 ] 
[  -  ]
`,
verse3:`
[- e3 e3 e3 e3 d3 c3 d3 c3 e3@2 [d3 c3] [d3 -] [c3 -] e3@2]
[- e3 e3 e3 e3 d3 c3 d3 c3 e3@2 [d3 c3 b2]@5]
[b2 a2 - - [[- - [a2 b2] a2]!3]@12]
[-@8 - a2 c3 d3@2 [c3 b2]@3 ]
[a2@2 - - - - [a2 -] a2 [f3 e3 c3 b2 a2 f2]@8]
[e2@2 - - - - - - - - - - - - - -]
`,
verse4:`
[- e3 e3 e3 e3 d3 c3 d3 c3 e3@2 [d3 c3] [d3 -] [c3 -] e3@2]
[- e3 e3 e3 e3 d3 c3 d3 c3 e3@2 [d3 c3 b2]@5]
[b2 a2 - - [[- - [e3 d3] [d3 c3]]!2]@8 - - [e3 d3] [d3 c3]]
[a2 -@7 - a2 c3 [d3 c3 b2]@5 ]
[a2@2 - - - - [a2 -] a2 [f3 e3 c3 b2 a2 f2]@8]
[e2@2 - - - - - - - - - - - - - -]
`,
solos:`
- - - -
`
}))
.trans(12).s('sawtooth').clip(0.95).cut(1).att(.02).dec(0.15).sus(0.4).rel(.05).velocity(0.9).lp(3000).room('.6:5')

// CHOIR
$: note(structure.pickSqueeze({
intro:"-@7",
verse1:`
[ - ]
[ - ]
[- - - - [[- - [a2 b2] a2]!3]@12]
[ - ]
[- - - - [[- - [a2 b2] a2]!3]@12]
[ - ]
`,
verse2:`
[ - ]
[ - ]
[- - - - [[- - [a2 b2] a2]!3]@12]
[ - ]
[- - - - [[- - [a2 b2] a2]!3]@12]
[ - ]
`,
bridge:`
[ - ]
[ - - - [e3@2 d3 c3@2 -] ]
[ - ]
[ -@16         -@4 - [- - -@2 e3 -]@7 e4@2 - - ]
`,
ref:`
-@6
`,
verse3:`
[ - ]
[ - ]
[- - - - [[- - [a2 b2] a2]!3]@12]
[ - ]
[- - - - - - - a2 [f3 e3 c3 b2 a2 f2]@8]
[e2@2 - -  - [d3 c3 a2]@4 [d3 c3 a2]@4 - - -]
`,
verse4:`
[ - ]
[ - ]
[- - - - [[- - [e3 d3] [d3 c3]]!2]@8 - - [e3 d3] [d3 c3]]
[a2 -@7 - - - -@5 ]
[- - - - - - - a2 [f3 e3 c3 b2 a2 f2]@8]
[e2 - - - - - - - - - - - - - - -]
`,
solos:`
-@4
`
}))
  .delay(0.1)
  .trans(24).s('sawtooth').clip(0.9).cut(1).att(.02).dec(0.15).sus(0.4).rel(.05).velocity(0.5).lp(3000).room('.8:5')
.echo(4,0.2,0.3)

const guitpatt = `<
    - -
    -@4
    -@4 -@4
    
    -@12
    -@12
    
    -@8

    -@4 0@2 1 - 0@2 1 -
    
    -@12
    -@12

    -@8
    
    3 3 3 2 0@2 1 - 0@2 1 -
    3 3 3 2 0@2 1 - 0@2 1 -

    2@2 3 2  2@2 3 2
  >`
  // GUITAR SOLO
$: note(guitpatt.pick([
    "[[a3@3 -]@2 [a3 -@7] [a3 -@7]]*4",
    "a3 -@7",
    "[e4 e4 - d4 - c4 e4@4 - - - - - -]",
    "[[e4 e4 - d4 - c4 - - ]*2]@2"
  ])
  .sub(12))
  .velocity(guitpatt.pick([
    "[0.4 - 0.2 0.3]*4",
    "0.6",
    "0.4"]))
  .dec(guitpatt.pick([
    "[.3 - .2 .2]*4",
    ".3",
    ".3"
  ]))
  .gain(0.9)
  .s('saw').adsr(".0:.2:.2:0.03").distort("3.4:0.17").lpf(1200).lpq(11)

// WHISPER
const whispatt = `<
1 1  1 1 1  0@2 1 1 1 - - - -  
-@12 -@12  -@8  -@12   -@12 -@12  -@8  -@12 -@12  -@8>`
$: note(whispatt.pick(["[- [-@7  [c1 c1]] [c1@4 -@4] -]/4","0"]))
   .pan(whispatt.pick(["[0 [0@7  [1    -1]]   [1@4  0@4] 0]/4","0"]))
   .lp(whispatt.pick(["[0 [999@7 [5000 4000]] 8000 0]/4","0"]))
  .s('white').echo(7,0.15,0.4).att(0.1).dec(0.6).velocity(0.3)


// SYNTH
const syntpatt = `<
    - -@4 -@2

    -@6
    -@6
    
    [  [f3@5 [g3 f3]@3] [e3@3 [a4 -] [c4@2 a4 - g5@2 e5@2]@4]  ]
    -
    [  [f3@5 [g3 f3]@3] [e3@3 [a4 -] [c4@2 a4 - g5@2 e5@2]@4]  ]
    -

    -@6

    [e3@6 f#3 d3]
    [e3@6 d3 c3]
    a2
    - - -
    
    [e3@6 f#3 d3]
    [e3@6 d3 c3]
    a2
    - - -
   
    [  [f3@5 [g3 f3]@3] [e3@3 [a4 -] [c4@2 a4 - g5@2 e5@2]@4]  ]
    -
    [  [f3@5 [g3 f3]@3] [e3@3 [a4 -] [c4@2 a4 - g5@2 e5@2]@4]  ]
    -

    -@6
    
    -@5
    [[- e4 e5 e4 [e5 c5] [b4 a4] e4 -]@4 - - - -]

    -@4
  >`
$: note(syntpatt.slow(2))
// $: note("a3 c4 e4 c4".slow(2))
   .s('triangle').v('0:2').dec(2).sus(0.0).rel(0.3).clip(0.95).diode("2.8:0.5").hp(500).postgain(0.10)


// HEE AAH
$: note(`
    -@7

    -@6
    -@6

    -@4
    
    - - [d5 e5@4 d5 c5 a4@2 -@24] [-@2 - [e5@2 d5 c5 a4@2 - -] -@2 -@2 -@8] - -
    
    -@6
    -@6

    -@4
    
    -@6
    -@6

    -@4
  `.pace(0.5))
  .s('triangle').cut(1).att(0).dec(0.25).sus(0.4).rel(.05).velocity(0.5).lp(3000).room('.8:15')

$: stack(
 BASS._scope(),DRUMS._scope(),CHORDS._scope(),VOCALS._scope()
)