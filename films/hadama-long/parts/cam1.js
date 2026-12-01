
// cameras for every shot (hadama-long): [c0, c1, punchAt, transition-in]. Bigger figures than caravan-long: character shots s≈120–150 (ground just above the
// subtitle band: y·s ≤ ~380), wides s≈70–85 (host ≈ 240–290 px tall). Every shot moves (push / pan / pull) — no static frames.
const DEF = (x = 0, y = 3.8, s = 100, dx = .35, ds = 1.05, pz, tr = 'cut') => [CM(x, y, s), CM(x + dx, y, s * ds), pz, tr];
const PULL = (x, y, s, ds = .9, tr = 'cut') => [CM(x, y, s), CM(x, y + .3, s * ds), undefined, tr];
Object.assign(CAMS, {
  hook: DEF(2, 4.6, 72, 1.5, 1.08), wake: DEF(-.5, 2.8, 128, .3, 1.06, undefined, 'wipe'), roofRain: DEF(0, 2.4, 105, 1.2, 1.06, undefined, 'whip'), happy: DEF(0, 2.6, 135, .4, 1.06, undefined, 'wipe'),
  kidsSing: DEF(-1, 3.4, 100, 1.2, 1.04, undefined, 'wipe'), noStop: PULL(4, 4.6, 85, .88), roar: DEF(6, 4.4, 80, -1.5, 1.08, .5, 'whip'), drop: DEF(.6, 2.8, 190, 0, 1.12, 1.0, 'cut'),
  mistake: DEF(.8, 3.2, 115, .2, 1.1, 1.1, 'cut'), hadama: DEF(0, 4.2, 80, 0, 1.06, .5, 'cut'), promise: PULL(-1, 4.2, 95, .85, 'wipe'),
  ch2open: DEF(.2, 3, 125, .4, 1.08, 1.25, 'cut'), creak: DEF(0, 3.6, 170, .6, 1.08, .6, 'cut'), notCement: DEF(0, 3.6, 110, 0, 1.05, undefined, 'whip'), chandal: DEF(-1, 3.2, 48, 1.5, 1.04, undefined, 'wipe'),
  layers: DEF(0, 1.4, 105, 0, 1.04, undefined, 'wipe'), absorb: DEF(0, 1.4, 105, 0, 1.12), wall: DEF(0, 2.6, 100, 0, 1.08, undefined, 'cut'), grab: DEF(-.5, 2.9, 120, -1.2, 1.04, undefined, 'cut'),
  crash: DEF(1, 3.2, 95, .5, 1.04, 1.0, 'whip'),
  ch3open: DEF(-3, 3.2, 110, 1, 1.06, undefined, 'cut'), river: DEF(0, 4, 78, 2, 1.05, undefined, 'wipe'), merzam: DEF(4.6, 3.6, 120, .3, 1.08, undefined, 'wipe'), allPour: PULL(2, 4.8, 80, .82),
  hofra: DEF(0, 3, 105, .6, 1.06, 1.2, 'whip'), poem: DEF(-2, 4.4, 78, 2, 1.03, undefined, 'wipe'), abuSaleh: DEF(1, 3.2, 105, .6, 1.04, undefined, 'cut'), box: DEF(2.4, 2.9, 135, .3, 1.07), hold: DEF(1.2, 2.9, 130, 0, 1.08, .5, 'cut'),
  sea: DEF(0, 3, 115, -.8, 1.06, undefined, 'whip'), y1931: DEF(-2, 3.6, 62, 1.5, 1.04, undefined, 'wipe'), seaDanger: DEF(0, 3.6, 50, .8, 1.08, undefined, 'cut'), father: DEF(0, 0, 100, 0, 1, undefined, 'wipe'),
  decide: DEF(-1, 3.2, 105, 1, 1.05, undefined, 'wipe'), wade: DEF(-1, 3.4, 95, 2.6, 1.04, undefined, 'cut'),
  ch4open: PULL(0, 3.8, 115, .72, 'wipe'), families: DEF(-3, 2.9, 115, 2.4, 1.04, undefined, 'cut'), wring: DEF(0, 2.4, 145, .2, 1.06, undefined, 'cut'), oldMan: DEF(1.2, 2.4, 145, .2, 1.07),
  poem2: DEF(0, 3.2, 95, .8, 1.04, undefined, 'wipe'), fajr: DEF(0, 3.6, 85, 1, 1.03, undefined, 'wipe'), sisterQ: DEF(-.6, 2.2, 165, 0, 1.08, undefined, 'cut'), answer: DEF(.4, 2.3, 160, 0, 1.06, undefined, 'cut'),
  inside: DEF(.2, 2.6, 190, 0, 1.12, undefined, 'cut'), schools: DEF(0, 4, 80, 1.5, 1.04, undefined, 'wipe'), relatives: DEF(-1, 3.4, 95, 1, 1.05, undefined, 'whip'), n18000: DEF(0, 4.2, 70, 0, 1.06, undefined, 'wipe'),
  notStop: DEF(0, 3.4, 95, .8, 1.06, undefined, 'cut'),
  ch5open: DEF(-2, 4.4, 78, 2, 1.04, undefined, 'wipe'), threeDays: DEF(0, 4, 85, 1, 1.04, undefined, 'wipe'), yearRain: DEF(0, 2.2, 105, 0, 1.08, undefined, 'wipe'), tellMom: DEF(.5, 2.4, 145, .2, 1.06, undefined, 'wipe'),
  danger: DEF(0, 3.8, 95, 0, 1.1, undefined, 'wipe'), lookOnly: DEF(-1.5, 3, 120, .5, 1.05, undefined, 'cut'), abuIn: DEF(1, 3.4, 105, 1, 1.04, undefined, 'cut'), wallFall: DEF(1, 3.4, 100, 0, 1.06, .35, 'cut'),
  runOut: DEF(-1, 3.2, 105, -2, 1.04, undefined, 'cut'), boxBuried: DEF(1.5, 1.6, 170, .2, 1.08, undefined, 'wipe'), myRoom: DEF(0, 3.6, 95, .6, 1.07, undefined, 'cut'), awazem: PULL(0, 5, 70, .85, 'wipe'),
  borders: DEF(-1, 3.2, 105, 1.2, 1.04, undefined, 'cut'), jahra: DEF(-2, 4.2, 70, 3, 1.03, undefined, 'wipe'), n500: DEF(0, 0, 100, 0, 1, undefined, 'wipe'), health: DEF(0, 3.2, 110, .4, 1.05, undefined, 'wipe'),
  notOver: DEF(0, 3, 120, 0, 1.08, undefined, 'cut'),
  ch6open: DEF(0, 4.6, 75, 1, 1.05, undefined, 'wipe'), whoBuild: DEF(-1, 3.4, 100, 1, 1.04, undefined, 'cut'), noOil: DEF(0, 4, 80, 1.2, 1.04, undefined, 'wipe'), pearls: DEF(0, 2.6, 130, .4, 1.05, undefined, 'wipe'),
  council: DEF(-1, 3, 95, 2, 1.04, undefined, 'wipe'), sheikhGives: DEF(-1.5, 2.6, 135, .3, 1.06, 1.6, 'cut'), merchants: DEF(-3, 3.2, 100, 3, 1.03, undefined, 'cut'), total: DEF(0, 2.6, 110, 0, 1.08, undefined, 'cut'),
  committee: DEF(-4, 3.8, 85, 4, 1.02, undefined, 'wipe'), register: DEF(0, 2.2, 160, .3, 1.08, undefined, 'wipe'), crowd: DEF(0, 3.2, 105, .5, 1.05, .7, 'whip'), reveal: DEF(1.2, 2.8, 135, 0, 1.06, undefined, 'cut'),
  lesson: DEF(0, 3.4, 95, 0, 1.06, undefined, 'wipe'), openHomes: DEF(-1, 3.4, 100, 1.2, 1.05, undefined, 'cut'),
  ch7open: DEF(0, 2.4, 140, .2, 1.07, undefined, 'wipe'), realLetter: DEF(0, 0, 105, 0, 1.08, undefined, 'wipe'), charity: DEF(-1, 3, 110, 1.2, 1.04, undefined, 'cut'), twoWeeks: DEF(0, 2, 100, 0, 1.06, undefined, 'wipe'),
  oil: DEF(-1, 3.4, 100, 1.5, 1.04, 2.2, 'wipe'), notFast: PULL(0, 4.6, 80, .85, 'cut'), rebuild: DEF(-1, 3.2, 105, 1.2, 1.04, undefined, 'wipe'),
  ch8open: DEF(0, 4.2, 80, 1, 1.05, undefined, 'wipe'), second: DEF(0, 4.2, 85, 1, 1.05, undefined, 'cut'), n1000: PULL(0, 5, 72, .85, 'cut'), different: DEF(0, 3.4, 110, 0, 1.06, undefined, 'whip'),
  tents: DEF(-3, 4, 80, 3, 1.03, undefined, 'wipe'), compensate: DEF(0, 2.8, 125, .4, 1.05, undefined, 'cut'), cement: DEF(0, 3.8, 85, 0, 1.04, undefined, 'wipe'), song: DEF(-1, 3.2, 100, 1.2, 1.05, undefined, 'wipe'),
  bornYear: DEF(0, 2.6, 135, .2, 1.06, undefined, 'wipe'), notLuck: DEF(0, 4.4, 80, .5, 1.05, undefined, 'wipe'), decision: DEF(.5, 2.9, 120, -1.5, 1.05, undefined, 'cut'), neighbors: DEF(-1, 3.4, 95, 1.2, 1.04, undefined, 'cut'),
  listen: DEF(0, 3, 120, 0, 1.1, undefined, 'wipe'), loop: [CM(2, 4.6, 72), CM(2, 4.6, 72), undefined, 'cut'],
});
