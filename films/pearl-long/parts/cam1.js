const HOOK0 = FH(760, 170, 330, 1.6, WY);
Object.assign(CAMS, {
  hook: [HOOK0, FH(760, 185, 330, 1.6, WY), 1.5, 'cut'],
  yank: [FH(820, 150, 380, 1.6, WY), FH(820, 165, 380, 1.6, WY), undefined, 'match'],
  sink1: [CM(0, 6.5, 50), CM(0, 4.6, 58), 1.62, 'cut'],
  winter: [FH(820, 125, 340, -1.2, 0), FH(860, 132, 340, 1.0, 0), undefined, 'whip'],
  empty: [FH(760, 135, 340, -1.2, 0), FH(760, 142, 340, -1.2, 0), .5, 'cut'],
  toNakh: [CM(-1.6, 3.6, 105), CM(-.4, 3.6, 112), undefined, 'whip'],
  taqsam: [CM(-.3, 3.4, 190), CM(-.3, 3.4, 205), undefined, 'match'],
  salaf: [CM(1, 3.4, 120), CM(1.3, 3.4, 125), 1.3, 'wipe'],
  debt: [CM(1.0, 2.6, 210), CM(1.0, 2.3, 240), 1.5, 'cut'],
  seabedDebt: [CM(0, 9, 70), CM(0, 4, 70), undefined, 'match'],
  nakhTawash: [CM(-.8, 3.6, 105), CM(.4, 3.6, 112), 2.1, 'whip'],
  strings: [CM(.6, 4.6, 82), CM(.6, 4.6, 86), undefined, 'cut'],
  oysterShut: [CM(0, 7.8, 118), CM(0, 8.1, 132), 1.1, 'match'],
  rakba: [CM(0, 4.6, 42), CM(3, 4.6, 46), undefined, 'wipe'],
  farewell: [CM(3.4, 3.2, 88), CM(4.4, 3.2, 94), undefined, 'cut'],
  sailOut: [CM(-2, 4.8, 46), CM(3, 4.8, 48), undefined, 'wipe'],
  unesco: [FH(860, 110, 360, -5, 0), FH(860, 110, 360, .8, 0), undefined, 'whip'],
  away4: [CM(.5, 3.6, 92), CM(.8, 3.6, 96), undefined, 'cut'],
  womenTown: [CM(-1.4, 3.3, 96), CM(-.6, 3.3, 101), undefined, 'cut'],
  lookBack: [FH(1180, 150, 330, -1.2, DK), FH(1180, 160, 330, -1.2, DK), undefined, 'wipe'],
  doubt: [FH(700, 230, 400, -1.2, DK), FH(700, 248, 400, -1.2, DK), 1.3, 'cut'],
});
Object.assign(CAMK, {
  salaf: [[0, CM(1, 3.4, 120)], [2.48, CM(1.3, 3.4, 125)], [2.5, CM(-.6, 2.7, 125)], [4.3, CM(-.6, 2.7, 133)]],
  seabedDebt: [[0, CM(0, SURF + .5, 105)], [1.5, CM(0, 4.5, 72)], [2.7, CM(0, 3.8, 76)]],
});
