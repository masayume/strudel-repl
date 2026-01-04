// from: https://github.com/eefano/strudel-songs-collection/blob/main/acertainbuzz.js

setcps(175 / 60 / 4)

$: s("<[~@3 1] 0@4 [0 1] 0@5 [0@3 1]>/4"
  .pickRestart(["<bd ~ sd ~ ~ bd sd ~>*8", "<[sd bd]!2>*4"])).bank("tr909").gain(.4)