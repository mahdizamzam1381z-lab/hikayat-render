const DEF = (x = 0, y = 3.8, s = 100, dx = .35, ds = 1.05, pz, tr = 'cut') => [CM(x, y, s), CM(x + dx, y, s * ds), pz, tr];
const PULL = (x, y, s, ds = .9, tr = 'cut') => [CM(x, y, s), CM(x, y + .3, s * ds), undefined, tr];
