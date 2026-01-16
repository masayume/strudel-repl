setcpm(120/3)
const progression = `< 
Am C  D  F
Am C  E7 E7
Am C  D  F
Am E7 Am Am
Am C  D  F
Am C  E7 E7
Am C  D  F
Am E7 Am Am
C  D  F  Am
Em Am E7 E7
>`

$: chord(progression).voicing().arp("0 1 2 3 2 1").s("sine").dec(0.5)
$: chord(progression).voicing().arp("0 ~ ~ ~ ~ ~").s("supersaw").dec(0.1)
$: s("[ sd [ hh hh ] hh ] [ hh hh hh ]").gain(0.1)