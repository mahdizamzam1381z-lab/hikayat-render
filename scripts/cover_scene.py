#!/usr/bin/env python3
"""Code-drawn YouTube cover (1280x720) — docs/THUMBNAILS.md checklist built in.
No AI imagery, no photos: everything is drawn with Pillow shapes in the channel's host style
(helpers.js person({head:'arab'}): skin #D9A16B, black beard, white ghutra, red band #C8433A, white thobe).

usage:
  python3 scripts/cover_scene.py OUT.jpg --scene collapse|flood|ruins --l1 "سطر أبيض" [--l2 "سطر أصفر"]
         [--side right|left]  (host side; text goes to the other side)
         [--emotion fear|shock|sad] [--arrow x,y,angle] [--circle x,y,r] [--prop lantern|none]
  python3 scripts/cover_scene.py OUT.jpg --preset hadama_a|hadama_b|hadama_c
Coordinates for --arrow/--circle are in 1280x720 units. Also writes OUT_320.jpg + OUT_160.jpg for the legibility test.
Add a new scene = one function draw_<name>(img, host_side) below that paints the background + story object.
"""
import sys, math, random, argparse, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops, ImageEnhance

S = 2                      # supersample
W, H = 1280 * S, 720 * S
OL = (34, 24, 24, 255)     # outline colour (host style)
SKIN, BEARD, ROBE, BAND = (217, 161, 107, 255), (26, 22, 22, 255), (244, 241, 232, 255), (200, 67, 58, 255)
FONT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'fonts', 'Tajawal-ExtraBold.ttf')
def s(v): return int(round(v * S))

# ---------------- primitives ----------------
def capsule(d, p1, p2, w, fill, ol=OL, olw=None):
    olw = olw if olw is not None else max(2, int(w * .12))
    for col, ww in ((ol, w + 2 * olw), (fill, w)):
        if col is None: continue
        d.line([p1, p2], fill=col, width=int(ww))
        for p in (p1, p2): d.ellipse([p[0] - ww / 2, p[1] - ww / 2, p[0] + ww / 2, p[1] + ww / 2], fill=col)

def vgrad(size, top, bot):
    g = Image.new('RGBA', size)
    d = ImageDraw.Draw(g)
    for y in range(size[1]):
        t = y / max(1, size[1] - 1)
        d.line([(0, y), (size[0], y)], fill=tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(3)) + (255,))
    return g

def radial_glow(img, cx, cy, r, col, alpha=200):
    lay = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col + (alpha,))
    lay = lay.filter(ImageFilter.GaussianBlur(r * .45))
    img.alpha_composite(lay)

def rain(img, n=420, seed=3, alpha=70, length=60):
    rnd = random.Random(seed); lay = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    for _ in range(n):
        x, y = rnd.uniform(0, W), rnd.uniform(-50, H); L = s(rnd.uniform(.6, 1.2) * length)
        d.line([(x, y), (x - L * .28, y + L)], fill=(200, 225, 255, rnd.randint(alpha // 2, alpha)), width=s(1.6))
    img.alpha_composite(lay)

def lightning(img, x0, seed=5):
    rnd = random.Random(seed); pts = [(x0, 0)]; x, y = x0, 0
    while y < H * .45: x += rnd.uniform(-60, 60) * S; y += rnd.uniform(40, 80) * S; pts.append((x, y))
    lay = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    d.line(pts, fill=(170, 210, 255, 255), width=s(14)); lay = lay.filter(ImageFilter.GaussianBlur(s(12)))
    img.alpha_composite(lay); d = ImageDraw.Draw(img); d.line(pts, fill=(245, 250, 255, 255), width=s(4))

def night_sky(img, top=(6, 12, 34), bot=(24, 52, 104)):
    img.alpha_composite(vgrad(img.size, top, bot))

# ---------------- host bust (big face) ----------------
def host(img, cx, cy, R, f=-1, emotion='fear', hands='up', prop=None, rim=(255, 150, 40)):
    """cx,cy = face centre (supersampled px), R = head radius, f = facing (-1 looks left)."""
    lay = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay); ow = max(3, int(R * .045))
    # thobe shoulders
    d.ellipse([cx - 2.0 * R, cy + .95 * R, cx + 2.0 * R, cy + 4.2 * R], fill=ROBE, outline=OL, width=ow)
    d.line([(cx, cy + 1.25 * R), (cx, cy + 2.6 * R)], fill=(214, 208, 196, 255), width=int(R * .05))
    # ghutra back drapes
    for sd in (-1, 1):
        d.polygon([(cx + sd * .55 * R, cy - .95 * R), (cx + sd * 1.12 * R, cy - .62 * R), (cx + sd * 1.38 * R, cy + 1.55 * R),
                   (cx + sd * .9 * R, cy + 1.25 * R), (cx + sd * .7 * R, cy + .2 * R)], fill=(236, 231, 220, 255), outline=OL)
    # arms (sleeves) + hands
    def hand(hx, hy, ang, side):
        # palm + 4 fingers + thumb, fingers spread (fear)
        pr = R * .26
        for k, da in enumerate((-.55, -.18, .18, .52)):
            a = ang + da; L = R * (.42 if k in (1, 2) else .36)
            capsule(d, (hx, hy), (hx + math.cos(a) * L, hy + math.sin(a) * L), R * .12, SKIN, olw=ow * .8)
        a = ang + side * 1.25; capsule(d, (hx, hy), (hx + math.cos(a) * R * .3, hy + math.sin(a) * R * .3), R * .13, SKIN, olw=ow * .8)
        d.ellipse([hx - pr, hy - pr, hx + pr, hy + pr], fill=SKIN, outline=OL, width=ow)
    if hands == 'up':
        for sd in (-1, 1):
            sh = (cx + sd * 1.45 * R, cy + 1.6 * R); hd = (cx + sd * 1.55 * R, cy + .05 * R)
            capsule(d, sh, hd, R * .5, ROBE, olw=ow)
            hand(hd[0], hd[1] - R * .12, -math.pi / 2 + sd * .35, sd)
    elif hands == 'lantern':
        sh = (cx - f * 1.3 * R, cy + 1.8 * R); hd = (cx - f * 1.5 * R, cy + .75 * R)
        capsule(d, sh, hd, R * .5, ROBE, olw=ow)
    # head
    d.ellipse([cx - R, cy - 1.02 * R, cx + R, cy + 1.02 * R], fill=SKIN, outline=OL, width=ow)
    ex = cx + f * .06 * R
    # beard (lower face) + moustache
    d.chord([cx - .99 * R, cy - .78 * R, cx + .99 * R, cy + 1.02 * R], 8, 172, fill=BEARD)
    d.rounded_rectangle([ex - .42 * R, cy + .2 * R, ex + .42 * R, cy + .34 * R], radius=int(R * .07), fill=BEARD)
    # nose
    d.ellipse([ex + f * .02 * R - .12 * R, cy + .02 * R, ex + f * .02 * R + .12 * R, cy + .22 * R], fill=(190, 128, 82, 255))
    # mouth
    if emotion in ('fear', 'shock'):
        mw, mh = (.26, .3) if emotion == 'fear' else (.22, .34)
        d.ellipse([ex - mw * R, cy + .38 * R, ex + mw * R, cy + (.38 + 2 * mh) * R], fill=(120, 30, 34, 255), outline=OL, width=ow)
        d.chord([ex - mw * .8 * R, cy + .4 * R, ex + mw * .8 * R, cy + .58 * R], 180, 360, fill=(250, 250, 245, 255))
        d.chord([ex - mw * .7 * R, cy + (.38 + 2 * mh - .22) * R, ex + mw * .7 * R, cy + (.38 + 2 * mh + .02) * R], 180, 360, fill=(222, 90, 96, 255))
    else:  # sad: wobbly open frown
        d.chord([ex - .24 * R, cy + .42 * R, ex + .24 * R, cy + .78 * R], 180, 360, fill=(120, 30, 34, 255), outline=OL, width=ow)
    # eyes: huge whites, tiny pupils (fear) looking toward f
    for sd in (-1, 1):
        ecx, ecy = ex + sd * .37 * R, cy - .1 * R
        rx, ry = .27 * R, (.33 if emotion != 'sad' else .27) * R
        d.ellipse([ecx - rx, ecy - ry, ecx + rx, ecy + ry], fill=(255, 255, 255, 255), outline=OL, width=ow)
        pr = (.07 if emotion != 'sad' else .11) * R; px, py = ecx + f * .1 * R, ecy - (.0 if emotion != 'sad' else -.06) * R
        d.ellipse([px - pr, py - pr, px + pr, py + pr], fill=(20, 16, 16, 255))
        d.ellipse([px - pr * .35 + pr * .3, py - pr * .7, px + pr * .35 + pr * .3, py], fill=(255, 255, 255, 255))
        # worried brows (inner end up)
        inner, outer = (ecx - sd * .2 * R, ecy - .47 * R), (ecx + sd * .28 * R, ecy - .34 * R)
        capsule(d, inner, outer, R * .1, BEARD, ol=None)
    if emotion == 'sad':  # tears
        for sd in (-1, 1):
            tx, ty = ex + sd * .45 * R, cy + .28 * R
            d.ellipse([tx - .06 * R, ty - .05 * R, tx + .06 * R, ty + .14 * R], fill=(143, 211, 244, 255), outline=OL, width=max(2, ow // 2))
    # ghutra dome + red band
    d.pieslice([cx - 1.08 * R, cy - 1.72 * R, cx + 1.08 * R, cy + .36 * R], 180, 360, fill=ROBE, outline=OL, width=ow)
    d.rounded_rectangle([cx - 1.1 * R, cy - .76 * R, cx + 1.1 * R, cy - .6 * R], radius=int(R * .05), fill=BAND, outline=OL, width=ow)
    # sweat drops
    for (dx, dy, k) in ((1.05, -.35, 1), (-1.08, -.1, .8)):
        tx, ty, rr = cx + dx * R, cy + dy * R, .08 * R * k
        d.polygon([(tx, ty - rr * 2.2), (tx - rr, ty), (tx + rr, ty)], fill=(160, 220, 250, 255))
        d.ellipse([tx - rr, ty - rr, tx + rr, ty + rr], fill=(160, 220, 250, 255), outline=OL, width=max(2, ow // 2))
    # glow behind + rim light on the edge facing away from f (light comes from behind)
    a = lay.split()[3]
    glow = Image.new('RGBA', img.size, rim + (0,)); glow.putalpha(a.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(R * .35)).point(lambda v: min(255, int(v * 1.1))))
    img.alpha_composite(glow)
    img.alpha_composite(lay)
    sh = ImageChops.offset(a, int(f * R * .06), int(R * .03))
    edge = ImageChops.subtract(a, sh).filter(ImageFilter.GaussianBlur(2))
    rl = Image.new('RGBA', img.size, rim + (0,)); rl.putalpha(edge.point(lambda v: int(v * .85)))
    img.alpha_composite(rl)
    return lay

def lantern(img, x, y, R):
    radial_glow(img, x, y, R * 2.6, (255, 170, 50), 210)
    d = ImageDraw.Draw(img); ow = max(3, int(R * .045))
    d.line([(x, y - 1.05 * R), (x, y - .6 * R)], fill=OL, width=ow)
    d.rounded_rectangle([x - .42 * R, y - .62 * R, x + .42 * R, y + .62 * R], radius=int(R * .12), fill=(255, 214, 110, 255), outline=OL, width=ow)
    d.ellipse([x - .18 * R, y - .3 * R, x + .18 * R, y + .2 * R], fill=(255, 250, 220, 255))
    d.rectangle([x - .5 * R, y + .55 * R, x + .5 * R, y + .72 * R], fill=(70, 50, 40, 255), outline=OL, width=ow)
    d.ellipse([x - .55 * R, y - 1.15 * R, x + .55 * R, y - .55 * R], outline=OL, width=ow)

# ---------------- story objects / scenes ----------------
MUD, MUD_D, MUD_L = (196, 136, 78, 255), (140, 92, 52, 255), (226, 170, 104, 255)

def mud_house(d, x0, y0, x1, y1, collapse=0., seed=1, lit=True):
    """Mud house front wall with flat roof; collapse 0..1 sags and breaks the roof centre."""
    rnd = random.Random(seed); ow = s(4)
    mid = (x0 + x1) / 2; sag = (y1 - y0) * .32 * collapse
    top = [(x0, y0), (mid - (x1 - x0) * .12, y0 + sag * .7), (mid, y0 + sag), (mid + (x1 - x0) * .1, y0 + sag * .55), (x1, y0)]
    d.polygon(top + [(x1, y1), (x0, y1)], fill=MUD, outline=OL, width=ow)
    # chandal pole ends under the parapet
    for i in range(7):
        t = (i + .5) / 7; px = x0 + (x1 - x0) * t
        py = y0 + s(26) + (sag * (1 - abs(t - .5) * 2) if collapse else 0)
        d.ellipse([px - s(9), py - s(9), px + s(9), py + s(9)], fill=(92, 60, 40, 255), outline=OL, width=s(2))
    # door + window
    dw = (x1 - x0) * .2
    d.rounded_rectangle([mid - dw / 2 - (x1 - x0) * .22, y1 - (y1 - y0) * .5, mid + dw / 2 - (x1 - x0) * .22, y1], radius=s(10), fill=(84, 52, 34, 255), outline=OL, width=ow)
    if lit:
        wx = mid + (x1 - x0) * .2; wy = y0 + (y1 - y0) * .5
        d.rectangle([wx - s(34), wy - s(42), wx + s(34), wy + s(42)], fill=(255, 196, 80, 255), outline=OL, width=ow)
        for k in (-1, 0, 1): d.line([(wx + k * s(17), wy - s(42)), (wx + k * s(17), wy + s(42))], fill=(92, 60, 40, 255), width=s(4))
    return top

def crack(d, pts, w):
    d.line(pts, fill=(30, 18, 14, 255), width=w, joint='curve')
    for i in range(1, len(pts) - 1, 2):
        p = pts[i]; d.line([p, (p[0] + s(30) * (1 if i % 4 == 1 else -1), p[1] + s(22))], fill=(30, 18, 14, 255), width=max(2, w // 2))

def chunks(d, cx, cy, n, size, seed=2, col=MUD_D):
    rnd = random.Random(seed)
    for _ in range(n):
        x, y = cx + rnd.uniform(-1, 1) * size * 2.2, cy + rnd.uniform(0, 1) * size * 3; r = size * rnd.uniform(.35, .9); a = rnd.uniform(0, 6.3)
        pts = [(x + math.cos(a + k * 2.1) * r * rnd.uniform(.7, 1.2), y + math.sin(a + k * 2.1) * r * rnd.uniform(.7, 1.2)) for k in range(4)]
        d.polygon(pts, fill=col, outline=OL, width=s(3))

def water_stream(d, x, y0, y1, w):
    d.line([(x, y0), (x + s(6), y1)], fill=(150, 205, 240, 230), width=w)
    d.line([(x - w * .2, y0), (x - w * .2 + s(6), y1)], fill=(230, 245, 255, 255), width=max(2, w // 4))

def draw_collapse(img, side):
    night_sky(img); lightning(img, W * (.78 if side == 'left' else .22) if False else (W * .12 if side == 'right' else W * .88))
    hx0, hx1 = (s(-10), s(700)) if side == 'right' else (s(580), s(1290))
    radial_glow(img, (hx0 + hx1) / 2, s(470), s(360), (255, 130, 40), 130)
    d = ImageDraw.Draw(img)
    d.rectangle([0, s(660), W, H], fill=(28, 40, 64, 255))
    top = mud_house(d, hx0, s(330), hx1, s(690), collapse=1., seed=4)
    dust = Image.new('RGBA', img.size, (0, 0, 0, 0)); dd = ImageDraw.Draw(dust)
    for k in range(6): dd.ellipse([(hx0 + hx1) / 2 - s(150) + k * s(55), s(340) - (k % 2) * s(30), (hx0 + hx1) / 2 - s(40) + k * s(55), s(420)], fill=(210, 170, 120, 150))
    img.alpha_composite(dust.filter(ImageFilter.GaussianBlur(s(8)))); d = ImageDraw.Draw(img)
    mid = (hx0 + hx1) / 2
    # broken roof slab tipping down + poles snapping
    d.polygon([(mid - s(120), s(330) + s(70)), (mid + s(100), s(330) + s(30)), (mid + s(60), s(330) + s(190)), (mid - s(170), s(330) + s(220))], fill=MUD_D, outline=OL, width=s(4))
    for k in range(3):
        bx = mid - s(110) + k * s(70); capsule(d, (bx, s(360) + k * s(10)), (bx + s(40), s(500) + k * s(20)), s(16), (110, 72, 44, 255), olw=s(3))
    crack(d, [(mid + s(10), s(420)), (mid - s(30), s(480)), (mid + s(25), s(540)), (mid - s(15), s(600)), (mid + s(20), s(680))], s(10))
    chunks(d, mid - s(20), s(480), 12, s(26), seed=7)
    for k, x in enumerate((hx0 + s(60), mid - s(200), mid + s(170), hx1 - s(70))):
        water_stream(d, x, s(360), s(680), s(14))
    d.ellipse([hx0 - s(40), s(660), hx1 + s(40), s(730)], fill=(60, 110, 160, 200))
    rain(img, n=380, alpha=80)

def draw_flood(img, side):
    night_sky(img, (8, 14, 36), (30, 60, 110)); lightning(img, W * .5, seed=9)
    d = ImageDraw.Draw(img)
    vx = s(420) if side == 'right' else s(860)   # vanishing point x
    vy = s(330)
    # alley walls in perspective
    d.polygon([(0, s(80)), (vx - s(70), vy - s(60)), (vx - s(70), vy + s(60)), (0, H)], fill=(150, 98, 56, 255), outline=OL, width=s(4))
    d.polygon([(W, s(60)), (vx + s(70), vy - s(60)), (vx + s(70), vy + s(60)), (W, H)], fill=(170, 112, 62, 255), outline=OL, width=s(4))
    # warm lit window on the far wall (complement to the blue)
    d.polygon([(vx + s(140), vy - s(30)), (vx + s(210), vy - s(42)), (vx + s(210), vy + s(30)), (vx + s(140), vy + s(25))], fill=(255, 196, 80, 255), outline=OL, width=s(3))
    radial_glow(img, vx + s(175), vy, s(140), (255, 160, 50), 140)
    d = ImageDraw.Draw(img)
    # leaning broken wall chunk on the left
    d.polygon([(s(40), s(200)), (s(250), s(240)), (s(300), s(470)), (s(70), s(520))], fill=MUD_D, outline=OL, width=s(4))
    crack(d, [(s(150), s(230)), (s(130), s(300)), (s(175), s(360)), (s(150), s(440))], s(7))
    # flood water
    wy = s(470)
    water = Image.new('RGBA', img.size, (0, 0, 0, 0)); wd = ImageDraw.Draw(water)
    wd.rectangle([0, wy, W, H], fill=(40, 105, 160, 235))
    for k in range(9):
        y = wy + s(12) + k * s(28); wd.arc([s(-100) + (k % 2) * s(80), y - s(10), W + s(100), y + s(30)], 200, 340, fill=(180, 225, 250, 180), width=s(3))
    img.alpha_composite(water)
    d = ImageDraw.Draw(img)
    # floating wooden chest (the "صندوق" from the film)
    cx = s(270) if side == 'right' else s(1010); cy = wy + s(20)
    d.polygon([(cx - s(120), cy - s(60)), (cx + s(110), cy - s(80)), (cx + s(125), cy + s(25)), (cx - s(110), cy + s(45))], fill=(122, 74, 40, 255), outline=OL, width=s(5))
    d.polygon([(cx - s(120), cy - s(60)), (cx + s(110), cy - s(80)), (cx + s(90), cy - s(120)), (cx - s(130), cy - s(100))], fill=(150, 96, 52, 255), outline=OL, width=s(5))
    for t in (.3, .7):
        x = cx - s(120) + t * s(235); d.line([(x, cy - s(64) - t * s(20)), (x + s(4), cy + s(40) - t * s(20))], fill=(225, 180, 70, 255), width=s(9))
    d.rectangle([cx - s(14), cy - s(60), cx + s(14), cy - s(30)], fill=(225, 180, 70, 255), outline=OL, width=s(3))
    d.arc([cx - s(170), cy + s(10), cx + s(170), cy + s(70)], 0, 180, fill=(220, 240, 255, 230), width=s(4))
    rain(img, n=520, alpha=90)
    return wy

def draw_ruins(img, side):
    night_sky(img, (4, 8, 26), (20, 40, 84))
    mx = s(1050) if side == 'left' else s(230)
    mx = s(560) if True else mx
    radial_glow(img, mx, s(150), s(150), (255, 230, 150), 120)
    d = ImageDraw.Draw(img)
    # Ramadan crescent
    m = Image.new('L', img.size, 0); md = ImageDraw.Draw(m); md.ellipse([mx - s(70), s(80), mx + s(70), s(220)], fill=255); md.ellipse([mx - s(35), s(64), mx + s(95), s(194)], fill=0)
    img.paste(Image.new('RGBA', img.size, (255, 236, 170, 255)), (0, 0), m); d = ImageDraw.Draw(img)
    rnd = random.Random(11)
    for _ in range(40):
        x, y = rnd.uniform(0, W), rnd.uniform(0, s(330)); r = s(rnd.uniform(1, 2.6)); d.ellipse([x - r, y - r, x + r, y + r], fill=(240, 240, 255, 255))
    # row of houses, some collapsed
    xs = (s(-20), s(220), s(450), s(700), s(940), s(1180))
    for i in range(5):
        x0, x1 = xs[i] + s(10), xs[i + 1] - s(10); hgt = s(230 + (i % 2) * 40)
        if i in (1, 3):   # collapsed: low jagged rubble
            pts = [(x0, s(640))]
            for k in range(7): pts.append((x0 + (x1 - x0) * k / 6, s(640) - s(rnd.uniform(40, 120))))
            pts.append((x1, s(640)))
            d.polygon(pts, fill=MUD_D, outline=OL, width=s(4))
            for k in range(3): capsule(d, (x0 + s(30) + k * s(60), s(560)), (x0 + s(70) + k * s(55), s(500)), s(14), (100, 66, 40, 255), olw=s(3))
        else:
            mud_house(d, x0, s(640) - hgt, x1, s(640), collapse=.35 if i == 2 else 0, seed=i, lit=(i != 2))
    d.rectangle([0, s(640), W, H], fill=(30, 44, 70, 255))
    d.ellipse([s(-60), s(650), W + s(60), s(760)], fill=(70, 120, 170, 160))
    return xs

# ---------------- text / markers ----------------
def text_block(img, lines, side, top=34, maxw=560, size=150):
    d = ImageDraw.Draw(img); y = s(top)
    for t, col in lines:
        sz = size
        while True:
            f = ImageFont.truetype(FONT, s(sz)); b = d.textbbox((0, 0), t, font=f, direction='rtl', language='ar', stroke_width=s(12))
            if b[2] - b[0] <= s(maxw) or sz < 60: break
            sz -= 6
        w = b[2] - b[0]
        x = (W - s(36) - w - b[0]) if side == 'right' else (s(36) - b[0])
        sh = Image.new('RGBA', img.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).text((x + s(8), y - b[1] + s(10)), t, font=f, fill=(0, 0, 0, 200), stroke_width=s(14), stroke_fill=(0, 0, 0, 200), direction='rtl', language='ar')
        img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(s(6))))
        d = ImageDraw.Draw(img)
        d.text((x, y - b[1]), t, font=f, fill=col, stroke_width=s(12), stroke_fill=(0, 0, 0, 255), direction='rtl', language='ar')
        y += (b[3] - b[1]) + s(4)
    return y

def arrow(img, x, y, ang, L=170):
    d = ImageDraw.Draw(img); x, y, L = s(x), s(y), s(L); a = math.radians(ang)
    tip = (x, y); tail = (x - math.cos(a) * L, y - math.sin(a) * L)
    hw = s(46); base = (x - math.cos(a) * hw * 1.4, y - math.sin(a) * hw * 1.4)
    n = (-math.sin(a), math.cos(a))
    for col, e in (((255, 255, 255, 255), s(8)), ((230, 30, 36, 255), 0)):
        capsule(d, tail, base, s(34) + 2 * e, col, ol=None)
        d.polygon([(tip[0] + math.cos(a) * e * 1.6, tip[1] + math.sin(a) * e * 1.6), (base[0] + n[0] * (hw + e), base[1] + n[1] * (hw + e)), (base[0] - n[0] * (hw + e), base[1] - n[1] * (hw + e))], fill=col)

def circle(img, x, y, r):
    d = ImageDraw.Draw(img); x, y, r = s(x), s(y), s(r)
    d.ellipse([x - r, y - r * .8, x + r, y + r * .8], outline=(255, 255, 255, 255), width=s(16))
    d.ellipse([x - r, y - r * .8, x + r, y + r * .8], outline=(230, 30, 36, 255), width=s(9))

# ---------------- compose ----------------
def compose(out, scene, l1, l2=None, side='right', emotion='fear', arrow_=None, circle_=None, prop=None):
    img = Image.new('RGBA', (W, H), (0, 0, 0, 255))
    f = -1 if side == 'right' else 1
    hx = s(960) if side == 'right' else s(320)
    R = s(150)
    extra = None
    if scene == 'collapse': draw_collapse(img, side)
    elif scene == 'flood': extra = draw_flood(img, side)
    elif scene == 'ruins': draw_ruins(img, side)
    if prop == 'lantern':
        host(img, hx, s(330), R, f=f, emotion=emotion, hands='lantern')
        lx, ly = hx - f * 1.5 * R, s(330) + .75 * R
        lantern(img, lx, ly + s(95), s(66))
        dl = ImageDraw.Draw(img); fr = R * .24; dl.ellipse([lx - fr, ly - fr, lx + fr, ly + fr], fill=SKIN, outline=OL, width=s(4))
    else:
        host(img, hx, s(330), R, f=f, emotion=emotion, hands='up')
    if scene == 'flood':   # water in front of the host's chest
        wl = Image.new('RGBA', img.size, (0, 0, 0, 0)); wd = ImageDraw.Draw(wl)
        wd.rectangle([0, s(560), W, H], fill=(44, 112, 168, 230))
        for k in range(5): wd.arc([hx - s(360), s(548) + k * s(30), hx + s(360), s(580) + k * s(30)], 200, 340, fill=(200, 235, 255, 200), width=s(4))
        wd.arc([hx - s(300), s(540), hx + s(300), s(600)], 180, 360, fill=(230, 245, 255, 255), width=s(6))
        img.alpha_composite(wl)
    if circle_: circle(img, *circle_)
    if arrow_: arrow(img, *arrow_)
    tside = 'left' if side == 'right' else 'right'
    lines = [(l1, (255, 255, 255, 255))] + ([(l2, (255, 214, 0, 255))] if l2 else [])
    text_block(img, lines, tside)
    im = img.convert('RGB').resize((1280, 720), Image.LANCZOS)
    im = ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.12)).enhance(1.05)
    im.save(out, quality=90, optimize=True)
    base = out.rsplit('.', 1)[0]
    im.resize((320, 180), Image.LANCZOS).save(base + '_320.jpg', quality=90)
    im.resize((160, 90), Image.LANCZOS).save(base + '_160.jpg', quality=90)
    print('cover', out, os.path.getsize(out) // 1024, 'KB')

PRESETS = {
    # hadama-long (titles in films/hadama-long/publish/youtube.md)
    'hadama_a': dict(scene='collapse', l1='اطلع', l2='بسرعة!', side='right', emotion='fear'),
    'hadama_b': dict(scene='flood', l1='3 أيام', l2='مطر!', side='right', emotion='shock'),
    'hadama_c': dict(scene='ruins', l1='وين', l2='ننام؟', side='right', emotion='sad', prop='lantern', circle_=(330, 560, 120)),
}

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('out'); ap.add_argument('--preset'); ap.add_argument('--scene', default='collapse')
    ap.add_argument('--l1', default=''); ap.add_argument('--l2'); ap.add_argument('--side', default='right'); ap.add_argument('--emotion', default='fear')
    ap.add_argument('--arrow'); ap.add_argument('--circle'); ap.add_argument('--prop')
    a = ap.parse_args()
    if a.preset: compose(a.out, **PRESETS[a.preset])
    else:
        tup = lambda v: tuple(float(x) for x in v.split(',')) if v else None
        compose(a.out, a.scene, a.l1, a.l2, a.side, a.emotion, tup(a.arrow), tup(a.circle), a.prop)
