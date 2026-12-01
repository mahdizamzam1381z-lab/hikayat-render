// cameras for every shot (caravan-long): [c0, c1, punchAt, transition-in]; default = gentle push-in on the ground line (feet at y≈920, above the subtitle band)
const DEF = (x = 0, y = 3.8, s = 100, dx = .35, ds = 1.05, pz, tr = 'cut') => [CM(x, y, s), CM(x + dx, y, s * ds), pz, tr];
Object.assign(CAMS, {
  hook: DEF(0, 3.8, 95, 0, 1.0), ifYou: DEF(-2, 5, 60, 1.5, 1.03, undefined, 'wipe'), sham: DEF(-4, 4.6, 70, 1.2, 1.02, undefined, 'whip'), saying: DEF(0, 3.8, 105, 0, 1.06),
  gather: DEF(0, 3.2, 70, 1, 1.03, undefined, 'wipe'), counts: DEF(0, 3.6, 60, 1, 1.03), pay: DEF(0, 3.6, 105, .3, 1.05, undefined, 'whip'), register: DEF(0, 3.6, 110, 0, 1.06, undefined, 'wipe'), imam: DEF(0, 3.6, 100, 0, 1.06, 2.0),
  amir: DEF(0, 4.2, 85, .5, 1.04, 1.1, 'wipe'), noOne: DEF(0, 3.8, 90), lines: DEF(3, 4, 55, 1.5, 1.02, undefined, 'wipe'), dist: DEF(0, 0, 100, 0, 1, undefined, 'wipe'), days: DEF(-2, 4, 80, .5, 1.02, undefined, 'wipe'),
  stare: DEF(-1, 4.4, 95, 0, 1.08), whereWater: DEF(0, 3.6, 115, 0, 1.08, 1.0),
  ch2open: DEF(.5, 5.2, 85, 0, 1.06), noRiver: DEF(-1, 4, 65, 1.5, 1.02, undefined, 'wipe'), forts: DEF(0, 4.4, 75, 0, 1.03), fifteen: DEF(0, 0, 100, 0, 1, undefined, 'wipe'), birka: DEF(0, 4.2, 70, .5, 1.03, undefined, 'wipe'),
  garrison: DEF(0, 4.8, 80, 0, 1.04), fill: DEF(0, 3.8, 75, 0, 1.03, undefined, 'wipe'), drought: DEF(0, 4, 65, 1, 1.03, undefined, 'wipe'), rest: DEF(1, 3.4, 70, .5, 1.03, undefined, 'wipe'), danger: DEF(0, 3.6, 110, 0, 1.08, .8),
  flood: DEF(0, 3, 70, 0, 1.03, 1.0, 'whip'), storm: DEF(0, 4, 75, .5, 1.02, undefined, 'whip'), summer: DEF(-3, 4, 85, 1, 1.03), mirage: DEF(1, 3.4, 80, 1.5, 1.02), sunUp: DEF(0, 3.8, 110, 0, 1.07), mustNight: DEF(0, 4, 75, .5, 1.02, undefined, 'wipe'),
  ch3open: DEF(0, 3.8, 75, .5, 1.03), why: DEF(0, 3.8, 105, 0, 1.06, .6, 'cut'), sched1: DEF(0, 4, 65, 1, 1.02, undefined, 'wipe'), sched2: DEF(0, 3.6, 80, .5, 1.03, undefined, 'wipe'), sched3: DEF(0, 4, 65, 1, 1.02, undefined, 'wipe'),
  twelve: DEF(0, 4.2, 85, 0, 1.03), torches: DEF(2, 4, 75, 1, 1.03, undefined, 'wipe'), battuta: DEF(0, 3, 55, 1.5, 1.02), doze: DEF(0, 4.6, 95, 0, 1.06), awake: DEF(-1, 3.8, 95, .5, 1.05), staff: DEF(0, 3.8, 95, 0, 1.02, undefined, 'wipe'),
  guide: DEF(0, 3.8, 85, 1, 1.03), ruts: DEF(0, 2.2, 85, 1, 1.03), lost: DEF(-2, 3.8, 95, 0, 1.05, undefined, 'whip'), y1430: DEF(0, 3, 75, .5, 1.03, undefined, 'wipe'), riders: DEF(0, 4.4, 70, 1, 1.04, undefined, 'wipe'),
  ch4open: DEF(0, 4.4, 85, .4, 1.06), know: DEF(1, 4, 70, .5, 1.03), surra: DEF(0, 3.8, 95, 0, 1.05, undefined, 'wipe'), amin: DEF(0, 4.2, 80, .3, 1.03), deal: DEF(0, 4, 70, .5, 1.03), khawa: DEF(-1, 3.8, 95, 0, 1.06, .6, 'wipe'),
  weakStrong: DEF(0, 3.6, 80, .5, 1.03), late: DEF(0, 3.6, 105, 0, 1.06, 1.0), attack: DEF(0, 4, 70, 0, 1.06, .2, 'whip'), twoTribes: DEF(0, 0, 100, 0, 1, undefined, 'wipe'), y1757: DEF(0, 3.4, 75, .5, 1.03, undefined, 'wipe'),
  wali: DEF(0, 3.8, 100, 0, 1.06, 1.0, 'wipe'), war: DEF(0, 3.8, 80, .5, 1.03, undefined, 'wipe'), watch: DEF(0, 4.6, 95, 0, 1.06), fall: DEF(-1, 4.2, 85, 0, 1.05, .7),
  ch5open: DEF(0, 3.8, 85, .4, 1.05), y1865: DEF(0, 3.4, 85, .3, 1.04, undefined, 'wipe'), third: DEF(0, 3.6, 75, 0, 1.03), spread: DEF(0, 0, 100, 0, 1, undefined, 'wipe'), conf: DEF(0, 3.6, 95, 0, 1.04, undefined, 'wipe'),
  mahjar: DEF(0, 3.6, 95, .3, 1.05, undefined, 'wipe'), kamaran: DEF(0, 0, 100, 0, 1, undefined, 'wipe'), tor: DEF(0, 0, 100, 0, 1), seven: DEF(0, 3.6, 75, .5, 1.02, undefined, 'wipe'), disinfect: DEF(-2, 3.6, 95, .3, 1.04),
  railQ: DEF(0, 3.8, 65, 1, 1.02, undefined, 'wipe'), wait: DEF(0, 3, 105, 0, 1.06), y1918: DEF(0, 3.6, 95, 0, 1.04, undefined, 'wipe'), vaccine: DEF(0, 3.6, 100, 0, 1.04), change: DEF(0, 3.6, 105, 0, 1.06, undefined, 'wipe'), whistle: DEF(0, 3.8, 85, 1, 1.04),
  ch6open: DEF(0, 4.4, 75, 0, 1.04, 1.4), hijaz: DEF(-4, 4, 55, 2, 1.02, undefined, 'wipe'), y1900: DEF(0, 4.4, 90, 0, 1.04, undefined, 'wipe'), y1908: DEF(-2, 4, 65, .5, 1.03, 2.6, 'wipe'), fiveDays: DEF(0, 3, 75, 0, 1.03),
  noMakkah: DEF(0, 0, 100, 0, 1, undefined, 'wipe'), ww1: DEF(2, 3.4, 75, 0, 1.03, .5, 'wipe'), years: DEF(0, 4, 70, 1, 1.03, undefined, 'wipe'), y1924: DEF(0, 4.4, 90, 0, 1.04, undefined, 'wipe'), sheikhResp: DEF(0, 4, 70, .5, 1.03, undefined, 'wipe'),
  khawaEnd: DEF(0, 3.6, 95, 0, 1.05), car1927: DEF(0, 3.4, 85, 0, 1.04, undefined, 'wipe'), darah: DEF(0, 3.4, 75, 0, 1.03), fortyTo16: DEF(0, 3.6, 80, 0, 1.03), today: DEF(0, 5, 70, 0, 1.03, undefined, 'wipe'),
  y2025: DEF(0, -2, 80, 0, 1.06), planes: DEF(0, 4.2, 70, 0, 1.03), fortsNow: DEF(0, 4.4, 70, .6, 1.04, undefined, 'wipe'), door: DEF(0, 3.8, 95, 0, 1.0, undefined, 'wipe'), loop: [CM(0, 3.8, 95), CM(0, 3.8, 95), undefined, 'cut'],
});
