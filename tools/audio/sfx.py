# Every short sound of the game, made here and packed in one file: python3 tools/audio/sfx.py
import sys, os, json, subprocess, zlib; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from syn import *; import inst; R_ = os.path.dirname(os.path.abspath(__file__)) + '/../../'
S = {}  # name: (function of a random source, how many versions, loudness, pitch jitter, least gap)
def snd(name, n=1, k=.7, r=.04, g=.05):
    def w(f): S[name] = (f, n, k, r, g); return f
    return w
P = {}
def play(card, k=.8, wt=1.0): return snd('play_' + card, 1, k, .02, .08)
# People and beasts
hup = lambda r, f=150, d=.26, v=('a', 'a'), rough=.25, size=1.0, br=.12: mix(d + .04, (0, hp(N(.05, r), 1800) * ex(.05, .012), .18), (.015, voice(d, [(0, f * .92), (d * .25, f * 1.18), (d, f * .8)], [(0, v[0]), (d, v[1])], r, br, rough, size, [(0, 0), (.02, 1), (d * .5, .8), (d, 0)]), .5))
def bark(r, f=230, d=.17): return voice(d, [(0, f * .8), (.03, f * 1.7), (d, f * .75)], [(0, 'o'), (.04, 'a'), (d, 'o')], r, .5, .9, 1.18, [(0, 0), (.008, 1), (d * .45, .75), (d, 0)]) + .25 * bp(N(d, r), 600, 2600) * ex(d, .03)
def ook(r, f=420, d=.13): return voice(d, [(0, f), (d * .5, f * 1.45), (d, f * 1.1)], [(0, 'u'), (d, 'o')], r, .16, .1, 1.25, [(0, 0), (.02, 1), (d * .6, .8), (d, 0)])
def bleat(r, f=310, d=.55): t = T(d); w = 1 + .055 * np.sin(TAU * 11 * t); x = voice(d, [(0, f * 1.1), (.08, f * 1.2), (d, f * .86)], [(0, 'e'), (d, 'A')], r, .1, .35, 1.12, [(0, 0), (.04, 1), (d * .7, .8), (d, 0)]); return x * (.55 + .45 * np.sin(TAU * 11 * t) ** 2) * w
def squawk(r, d=.36, f=720): t = T(d); return voice(d, [(0, f * .8), (.05, f * 1.35), (d * .6, f * 1.1), (d, f * .7)], [(0, 'e'), (d * .5, 'a'), (d, 'A')], r, .7, 1.0, 1.45, [(0, 0), (.015, 1), (d * .65, .85), (d, 0)]) * (1 + .5 * np.sin(TAU * 62 * t))
def growl(r, d=.8, f=62, size=.8): t = T(d); return voice(d, [(0, f), (d * .4, f * 1.25), (d, f * .8)], [(0, 'o'), (d * .4, 'a'), (d, 'u')], r, .8, 1.0, size, [(0, 0), (.08, 1), (d * .6, .8), (d, 0)]) * (1 + .4 * np.sin(TAU * 23 * t))
def chirp(r, f=3600, d=.09): t = T(d); u = t / d; return sweep(f * (1 + .35 * np.sin(u * 9) - .4 * u)) * np.sin(np.pi * u) ** 1.2
def yip(r, d=.2, f=560): return voice(d, [(0, f), (.05, f * 1.7), (d, f * .9)], [(0, 'e'), (d, 'a')], r, .22, .3, 1.35, [(0, 0), (.012, 1), (d * .5, .6), (d, 0)])
def moan(r, d=1.0, f=84): return voice(d, [(0, f), (d * .45, f * 1.16), (d, f * .82)], [(0, 'u'), (d * .5, 'o'), (d, 'u')], r, .25, .5, .72, [(0, 0), (.15, 1), (d * .7, .7), (d, 0)])
def whist(r, d, f): t = T(d); F = env(d, *f) * (1 + .006 * np.sin(TAU * 7 * t)); return sweep(F) * env(d, (0, 0), (.02, 1), (d - .05, .9), (d, 0)) + .22 * svf(N(d, r), F, 9) * env(d, (0, 0), (.02, 1), (d, 0))
def cry(k): return lambda r: hup(r, *k)
for _n in 'bark ook bleat squawk growl chirp yip moan whist'.split(): globals()[_n] = snd_(globals()[_n])
# --- cards laid down
@play('moss')
def _(r): return rev(mix(1.0, *[(i * .11 + r.uniform(0, .02), stone(r, .3, 210 + 60 * i, 1.4) + .6 * thud(.8, r, 90), .8) for i in range(3)], (.16, moan(r, .4, 128) * .8, .5), (.32, moan(r, .34, 158), .35)), .35, .15)
@play('monkeys')
def _(r): return rev(mix(.95, (0, whoosh(.25, r, 500, 2200), .5), (.1, thud(.6, r, 130), .5), *[(.08 + i * .125 + r.uniform(0, .02), ook(r, 400 + 70 * (i % 3)), .75) for i in range(5)]), .3, .14)
@play('swifts')
def _(r): return rev(mix(1.0, (0, thud(.9, r, 90), .7), (0, grit(.5, r, 110, 600, 4200, .11), .5), (.08, flap(.6, r, 12, 900), .9), *[(.12 + i * .055 + r.uniform(0, .02), chirp(r, r.uniform(3000, 4700)), .28) for i in range(11)]), .3, .14)
@play('fox')
def _(r): return rev(mix(.8, (0, whoosh(.4, r, 700, 3000, 1.2, .5, .5), .5), (.05, grit(.5, r, 46, 1800, 7000, .16), .28), (.22, yip(r), .55)), .5, .2)
@play('hounds')
def _(r): return rev(mix(1.0, (0, thud(.9, r, 120), .6), (.05, bark(r, 230), .9), (.27, bark(r, 270), .75), (.42, bark(r, 205), .8), (.61, bark(r, 250), .6), (.1, grit(.6, r, 40, 500, 2600, .2), .3)), .32, .14)
@play('parrot')
def _(r): return rev(mix(.9, (0, flap(.55, r, 5, 700), 1.2), (.1, squawk(r), .75), (.5, squawk(r, .2, 860), .5)), .35, .16)
@play('croc')
def _(r): return rev(mix(1.3, (0, thud(1.6, r, 74), .8), (.02, growl(r, 1.0, 58, .78), .9), (.05, svf(N(.9, r), 3200, 1) * env(.9, (0, 0), (.2, .4), (.9, 0)), .35), (.82, wood(420, r, .2, .9) + .8 * flesh(r), .7)), .4, .15)
@play('goat')
def _(r): return rev(mix(1.0, *[(i * .085, wood(330 + 40 * (i % 2), r, .14, .7) + .5 * stone(r, .14, 700, .5), .55) for i in range(4)], (.26, bleat(r), .8)), .4, .15)
@play('snapper')
def _(r): return rev(mix(1.7, (0, thud(2.6, r, 58, .9), 1.1), (.0, grit(1.0, r, 120, 260, 2200, .25), .7), (.12, moan(r, 1.3, 62), 1.0), (.3, wood(150, r, .5, 2.4, .01), .3)), .6, .2)
@play('tortoise')
def _(r): return rev(mix(1.5, (0, thud(1.7, r, 72), .7), (.05, shine(r, 784, 1.0, (0, 7, 12, 16, 19), .07, .5), .5), (.1, moan(r, .7, 96), .5), (.0, metal(520, r, .8, 1.0, 9), .18)), .6, .2)
@play('trapper')
def _(r): return rev(mix(.9, (0, thud(1, r, 100), .7), (.05, hup(r, 122, .32, ('u', 'a'), .5, .94), .85), (.14, metal(1300, r, .5, .4, 9), .3), (.24, metal(1650, r, .4, .35, 8), .22)), .32, .14)
@play('masked')
def _(r): return rev(mix(.9, (0, whoosh(.24, r, 900, 4200), .5), (.10, blade(r), .5), (.2, blade(r, .5, 2650), .32), (.1, svf(N(.6, r), 700, .8) * ex(.6, .16, .03), .5), (.06, hup(r, 170, .16, ('i', 'a'), .1, 1.05, .35), .4)), .4, .18)
@play('fans')
def _(r): return rev(mix(.95, (0, flap(.4, r, 4, 1500), .9), (.04, whoosh(.3, r, 1200, 3600, 1.2), .45), (.12, hup(r, 262, .22, ('i', 'a'), .05, 1.2, .1), .55), (.3, hup(r, 300, .24, ('a', 'a'), .05, 1.22, .1), .5), (.2, shine(r, 1760, .5, (0, 5, 9), .06, .2), .16)), .4, .17)
@play('shields')
def _(r): return rev(mix(1.05, *[(i * .13, thud(1.1, r, 105, .3) + .6 * metal(620 + 60 * i, r, .5, .35, 10), .7) for i in range(3)], (.2, hup(r, 140, .3, ('o', 'a'), .4, .96), .75), (.23, hup(r, 128, .3, ('o', 'a'), .4, .93), .6)), .4, .16)
@play('kennel')
def _(r): return rev(mix(1.1, (0, thud(1, r, 100), .6), (.08, whist(r, .42, [(0, 1700), (.14, 2500), (.2, 1900), (.42, 3000)]), .4), (.62, bark(r, 240), .7), (.12, pluck(180, .3, r, .5, .3), .2)), .4, .18)
@play('sergeant')
def _(r): return rev(mix(1.0, (0, thud(1, r, 105), .6), (.04, blade(r, .5, 2500), .3), (.1, hup(r, 178, .2, ('e', 'a'), .5, .98), .8), (.32, hup(r, 200, .46, ('a', 'a'), .6, .98), 1.0)), .45, .18)
@play('watch')
def _(r): return rev(mix(1.1, *[(i * .1, wood(150 + 26 * i, r, .3, 1.4), .8) for i in range(5)], (.02, thud(1.6, r, 72), .8), (.5, twang(140, r), .3), (.25, pluck(95, .5, r, .3, .4), .25)), .4, .16)
@play('cog')
def _(r): return rev(mix(1.2, (0, thud(1.4, r, 80), .7), *[(.06 + i * .075, metal(900 + 170 * (i % 3), r, .2, .12, 7), .45) for i in range(8)], (.05, metal(330, r, .9, .8, 10), .3), (.66, wood(520, r, .2) + .5 * metal(2100, r, .4, .4, 8), .4)), .4, .15)
@play('furnace')
def _(r): t = T(1.2); return rev(mix(1.4, (0, thud(2, r, 66), .9), (.02, stone(r, .4, 190, 2), .6), (.15, lp(N(1.2, r), 520, 1) * env(1.2, (0, 0), (.12, 1), (1.2, 0)) * (1 + .5 * lp(N(1.2, r), 14, 1) * 9), 1.6), (.2, grit(1.0, r, 60, 1500, 6500, .3), .3), (0, metal(240, r, .8, .8, 9), .25)), .5, .15)
@play('trap')
def _(r): return rev(mix(.7, (0, grit(.4, r, 40, 1200, 5200, .1), .4), (.02, metal(700, r, .3, .2, 9), .4), *[(.1 + i * .05, metal(1800, r, .1, .05, 6), .35) for i in range(6)], (.42, metal(1050, r, .3, .25, 9) + .5 * wood(500, r, .2), .5)), .3, .12)
@play('boulder')
def _(r): t = T(1.4); return rev(mix(1.5, (0, thud(2.6, r, 60, .8), 1), (.0, stone(r, .5, 150, 3), .7), (.05, lp(N(1.4, r), 190) * (.6 + .4 * np.sin(TAU * 5.5 * t)) * env(1.4, (0, .3), (.2, 1), (1.4, 0)), 3.0), (.05, grit(1.2, r, 100, 300, 2400, .4), .5)), .4, .12)
@play('net')
def _(r): return rev(mix(.8, (0, whoosh(.5, r, 350, 1700, 1.1, .55, .4), 1.1), *[(.05 + i * .03, pluck(r.uniform(170, 320), .16, r, .3, .15), .16) for i in range(9)], (.38, wood(260, r, .2), .3)), .3, .12)
def crackle(r, d=.16): x = hp(N(d, r), 1500) * ex(d, .02); return x * (1 + 2 * (lp(N(d, r), 300, 1) > .02))
@play('storm')
def _(r): t = T(1.9); return rev(mix(2.0, (0, whist(r, .2, [(0, 5200), (.2, 1900)]) * 0 + crackle(r, .2), .5), (.10, crackle(r, .3), 1.0), (.1, lp(N(1.9, r), 240, 2) * ex(1.9, .5, .02) * (1 + .8 * lp(N(1.9, r), 9, 1) * 12), 3.4), (.1, thud(2.4, r, 52, .9), .8)), .9, .25)
@play('shark')
def _(r): t = T(1.2); return rev(mix(1.5, (0, splash(1.1, r, 1.8), .9), (.1, sweep(env(1.2, (0, 62), (.5, 74), (1.2, 55))) * env(1.2, (0, 0), (.25, 1), (1.2, 0)), .5), (.05, bubbles(1.0, r, 40, 260, 900, .9), .6)), .5, .16)
# --- blows
def mel(name, f, n=2, k=.55, g=.06): S['melee_' + name] = (f, n, k, .07, g)
mel('moss', lambda r: stone(r, .22, 300, .9) + .4 * flesh(r, .7)); mel('monkeys', lambda r: mix(.24, (0, whoosh(.09, r, 1400, 3200), .3), (.05, flesh(r, .6), .7), (.03, ook(r, 520, .1), .25)))
mel('swifts', lambda r: mix(.16, (0, chirp(r, r.uniform(3400, 4400), .06), .25), (.02, wood(900, r, .1, .4) + .4 * flesh(r, .4, .12), .5)), 3, .38, .05); mel('fox', lambda r: mix(.3, (0, yip(r, .12, 620), .3), (.03, flesh(r, .8), .8), (.03, bp(N(.12, r), 1800, 6000) * ex(.12, .02), .4)))
mel('hounds', lambda r: mix(.3, (0, bark(r, 250, .11), .5), (.05, flesh(r, .8), .7)), 3); mel('croc', lambda r: mix(.5, (0, growl(r, .24, 70), .5), (.09, wood(300, r, .25, 1.2) + flesh(r, 1.6), 1.0)), 2, .75)
mel('goat', lambda r: mix(.4, (0, wood(240, r, .3, 1.5), .9), (0, thud(1.1, r, 110), .7), (0, flesh(r, 1.1), .5))); mel('snapper', lambda r: mix(.7, (0, thud(2.2, r, 62), 1), (0, stone(r, .4, 170, 2.2), .6), (.0, wood(200, r, .3, 1.4), .6)), 2, .85)
mel('masked', lambda r: mix(.4, (0, blade(r, .3, 2500 + 200 * r.uniform()), .55), (.05, flesh(r, .8), .6)), 3); mel('shields', lambda r: mix(.4, (0, metal(700, r, .3, .25, 10), .45), (.0, flesh(r, 1), .7)))
mel('kennel', lambda r: mix(.35, (0, whoosh(.12, r, 800, 3000), .5), (.09, bp(N(.1, r), 1200, 9000) * ex(.1, .012), .9), (.09, flesh(r, .7), .5))); mel('sergeant', lambda r: mix(.4, (0, blade(r, .3, 2100), .5), (.05, flesh(r, .9), .7))); mel('hound', lambda r: mix(.3, (0, bark(r, 270, .1), .5), (.05, flesh(r, .7), .7)), 3)
def shoot(k, f, n=2, v=.5): S['shoot_' + k] = (f, n, v, .06, .05)
shoot('bolt', lambda r: mix(.4, (0, twang(118, r), .9), (.0, wood(330, r, .16), .5), (.02, whoosh(.2, r, 2400, 5200, 2, .2), .35))); shoot('spear', lambda r: mix(.4, (0, hup(r, 150, .12, ('u', 'a'), .2, 1, .4), .22), (.02, whoosh(.28, r, 700, 2300, 1.6, .35), .9)))
shoot('nut', lambda r: mix(.25, (0, wood(760, r, .12, .6), .5), (.0, whoosh(.18, r, 1500, 3400, 2, .3), .4))); shoot('hatchet', lambda r: mix(.45, *[(i * .075, whoosh(.085, r, 900, 2300, 1.6), .7 - .1 * i) for i in range(5)]))
shoot('cog', lambda r: mix(.5, (0, metal(640, r, .3, .2, 9), .5), (0, twang(150, r), .6), *[(.04 + i * .035, metal(2600, r, .07, .03, 5), .22) for i in range(7)])); shoot('fan', lambda r: mix(.45, (0, flap(.4, r, 7, 2400), .5), (0, whoosh(.36, r, 1300, 3900, 1.4, .3), .6)))
def hit(k, f, n=2, v=.45): S['hit' + ('_' + k if k else '')] = (f, n, v, .08, .045)
hit('', lambda r: flesh(r)); hit('bolt', lambda r: mix(.25, (0, wood(420, r, .15, .7), .6), (0, flesh(r, .7), .5)), 3); hit('spear', lambda r: mix(.3, (0, wood(300, r, .2), .5), (0, flesh(r, 1.1), .7))); hit('nut', lambda r: wood(980, r, .12, .6) + .3 * flesh(r, .5, .12)); hit('hatchet', lambda r: mix(.35, (0, metal(1500, r, .25, .15, 8), .3), (0, wood(260, r, .2), .6), (0, flesh(r), .6)))
hit('cog', lambda r: mix(.5, (0, metal(1150 + 200 * r.uniform(), r, .45, .4, 10), .6), (0, flesh(r, .6), .4)), 3); hit('fan', lambda r: mix(.25, (0, bp(N(.12, r), 2500, 9000) * ex(.12, .015), .7), (0, flesh(r, .5, .12), .4)))
# --- deaths
def die(c, f, n=1, v=.55): S['die_' + c] = (f, n, v, .05, .06)
poof = lambda r, d=.4: svf(N(d, r), env(d, (0, 1800), (d, 350)), .7) * ex(d, .09, .008)
die('moss', lambda r: rev(mix(.7, (0, stone(r, .3, 180, 2), .8), (.05, grit(.6, r, 70, 300, 2600, .15), .8), (.0, moan(r, .3, 120), .4)), .3, .1)); die('monkeys', lambda r: mix(.6, (0, ook(r, 560, .2)[::1], .7), (.12, ook(r, 380, .2), .5), (.2, poof(r), .7)), 2); die('swifts', lambda r: mix(.5, (0, chirp(r, 3300, .16), .4), (.03, flap(.25, r, 4, 1400), .6), (.05, poof(r, .3), .4)), 2, .4)
die('fox', lambda r: mix(.6, (0, yip(r, .3, 470), .7), (.15, poof(r), .7))); die('hounds', lambda r: mix(.6, (0, voice(.32, [(0, 520), (.32, 300)], [(0, 'i'), (.32, 'u')], r, .15, .1, 1.3), .7), (.15, poof(r), .6)), 2); S['die_hound'] = S['die_hounds']; die('parrot', lambda r: mix(.7, (0, squawk(r, .4, 640), .7), (.2, flap(.35, r, 4, 700), .7), (.2, poof(r), .5)))
die('croc', lambda r: rev(mix(1.1, (0, growl(r, .8, 52), 1), (.5, thud(1.8, r, 70), .9), (.5, poof(r), .6)), .3, .1)); die('goat', lambda r: rev(mix(.9, (0, bleat(r, 270, .55), .8), (.4, thud(1, r, 100), .7), (.4, poof(r), .5)), .3, .1)); die('snapper', lambda r: rev(mix(1.7, (0, moan(r, 1.1, 54), 1), (.6, thud(2.8, r, 50, .9), 1.1), (.6, grit(1.0, r, 120, 240, 2000, .25), .9)), .5, .18), 1, .8)
die('tortoise', lambda r: rev(mix(1.4, (0, moan(r, .8, 80), .7), (.4, thud(1.6, r, 70), .8), (.42, metal(560, r, .8, .7, 10), .3), (.45, shine(r, 1175, .7, (12, 7, 3, 0), .07, .3), .35)), .5, .16))
for c, f, sz in (('trapper', 118, .94), ('masked', 165, 1.05), ('shields', 130, .95), ('kennel', 112, .9), ('sergeant', 140, .96)): die(c, lambda r, f=f, sz=sz: mix(.7, (0, voice(.34, [(0, f * 1.35), (.34, f * .75)], [(0, 'a'), (.34, 'o')], r, .2, .4, sz, [(0, 0), (.02, 1), (.2, .7), (.34, 0)]), .7), (.22, thud(.8, r, 110), .5), (.22, poof(r), .7)), 2 if c in ('masked', 'shields') else 1)
die('fans', lambda r: mix(.6, (0, voice(.3, [(0, 380), (.3, 230)], [(0, 'a'), (.3, 'o')], r, .15, .05, 1.2, [(0, 0), (.02, 1), (.2, .7), (.3, 0)]), .6), (.18, poof(r), .7), (.2, flap(.2, r, 3, 1800), .4)), 2)
die('watch', lambda r: rev(mix(1.3, *[(i * .09 + r.uniform(0, .04), wood(r.uniform(110, 330), r, .3, 1.6), .8) for i in range(9)], (.1, bp(N(.5, r), 300, 3000) * ex(.5, .1), .6), (.45, thud(1.8, r, 70), .9)), .4, .14), 1, .75); die('cog', lambda r: rev(mix(1.4, (0, thud(1.6, r, 74), .8), *[(i * .07 + r.uniform(0, .04), metal(r.uniform(500, 2200), r, .5, .3, 9), .4) for i in range(10)], (0, poof(r, .5), .8)), .4, .14), 1, .7); S['die_furnace'] = None
# --- skills and field
def one(name, f, v=.7, n=1, j=.03, g=.06): S[name] = (f, n, v, j, g)
one('steal', lambda r: mix(.6, (0, ook(r, 620, .1), .4), (.05, bubbles(.4, r, 10, 700, 2200, .6), .9), (.08, shine(r, 1320, .4, (0, 7), .05, .15), .25)), .55); one('reveal', lambda r: rev(mix(.6, (0, whoosh(.18, r, 900, 4800, 1.6, .7), .8), (.13, yip(r, .16, 700), .6), (.13, flesh(r, 1.2), .9)), .3, .12)); one('charge', lambda r: rev(mix(.9, (0, bleat(r, 340, .35), .7), *[(.1 + i * .075, wood(300, r, .12, .7) + .5 * thud(.6, r, 120, .2), .5 + .05 * i) for i in range(8)]), .3, .1))
one('ram', lambda r: rev(mix(1.0, (0, thud(2.4, r, 80, .7), 1.1), (0, stone(r, .5, 210, 2.4), .8), (0, wood(190, r, .4, 1.8), .7), (.03, grit(.8, r, 80, 400, 3000, .14), .6)), .4, .15), .95); one('drag', lambda r: rev(mix(1.1, (0, wood(260, r, .2, 1.1) + flesh(r, 1.4), .9), (.08, splash(1.0, r, 1.6), .9), (.1, growl(r, .5, 60), .5)), .4, .12), .85)
one('splash', lambda r: splash(.7, r, 1.0), .5, 2, .1); one('dodge', lambda r: mix(.6, (0, poof(r, .5), 1.1), (.02, whoosh(.16, r, 900, 3800), .5), (.14, wood(230, r, .25, 1.2), .7), (.32, wood(210, r, .2, 1.0), .35)), .6, 2); one('block', lambda r: mix(.6, (0, metal(980, r, .55, .5, 12), .7), (0, wood(300, r, .15), .4)), .5, 3, .06); one('shieldbreak', lambda r: rev(mix(1.0, (0, metal(520, r, .9, .9, 13), .8), (.0, wood(200, r, .3, 1.5), .8), (.05, grit(.6, r, 40, 1200, 6000, .12), .5), (.22, metal(1400, r, .5, .4, 9), .4)), .4, .14), .8)
one('shell', lambda r: rev(mix(.9, (0, wood(130, r, .5, 2.6), 1), (.0, thud(1.4, r, 84), .7), (.06, stone(r, .3, 260, 1.4), .6)), .4, .16), .8); one('hillwake', lambda r: rev(mix(1.8, (0, lp(N(1.4, r), 150) * env(1.4, (0, 0), (.5, 1), (1.4, 0)), 3.5), (.1, grit(1.3, r, 170, 260, 2600, .4), .8), (.35, moan(r, 1.2, 58), 1.1)), .6, .2), .9); one('stomp', lambda r: rev(mix(.9, (0, thud(2.6, r, 56, .8), 1.2), (.0, grit(.6, r, 60, 260, 2000, .12), .6)), .4, .14), .85, 2)
one('burst', lambda r: rev(mix(1.1, (0, thud(1.8, r, 62), .8), (0, grit(.8, r, 150, 350, 3800, .13), .9), (0, lp(N(.5, r), 1300) * ex(.5, .09), 1.0)), .35, .12), .75); one('burn', lambda r: mix(.6, (0, lp(N(.6, r), 900, 1) * env(.6, (0, 0), (.06, 1), (.6, 0)), 1.6), (0, grit(.5, r, 26, 1500, 6000, .2), .4)), .3, 3, .1, .25)
one('boom', lambda r: rev(mix(1.7, (0, sweep(38 + 120 * np.exp(-T(1.4) / .05)) * ex(1.4, .32, .002), 1.2), (0, lp(N(1.4, r), 1800, 1) * ex(1.4, .18, .002), 1.3), (.02, grit(1.2, r, 160, 300, 4200, .25), .7), (.0, metal(260, r, .9, .8, 10), .25)), .7, .22), 1.0); S['die_furnace'] = S['boom']
one('laytrap', lambda r: mix(.5, (0, grit(.3, r, 24, 1200, 5000, .08), .4), (.06, metal(1500, r, .2, .1, 8), .4), (.2, metal(1900, r, .1, .06, 6), .4)), .4); one('snap', lambda r: rev(mix(.7, (0, metal(860, r, .6, .35, 13, 1.4), 1), (0, wood(420, r, .15), .6), (0, hp(N(.05, r), 2500) * ex(.05, .006), .9), (.02, flesh(r, 1), .6)), .3, .1), .85)
one('whistle', lambda r: rev(whist(r, .5, [(0, 1750), (.16, 2700), (.24, 2050), (.5, 3100)]), .5, .22), .42); one('inkgift', lambda r: mix(.9, (0, bubbles(.3, r, 7, 500, 1500, .8), .6), (.06, shine(r, 988, .7, (0, 5, 12), .07, .3), .5)), .45); one('echo', lambda r: rev(mix(.8, (0, squawk(r, .22, 800), .4), (.1, shine(r, 1480, .5, (0, 3, 7, 10), .045, .25), .5), (0, whoosh(.5, r, 600, 2600, 1.2, .3), .4)), .6, .3), .6)
one('thud', lambda r: thud(1.6, r, 78, .5), .7, 2, .08); one('crumble', lambda r: rev(mix(1.1, (0, stone(r, .4, 170, 2.6), .9), (.03, grit(1.0, r, 150, 280, 3000, .2), 1), (0, thud(1.6, r, 70), .7)), .4, .12), .8); one('net', lambda r: mix(.5, (0, flap(.2, r, 2, 900), 1), *[(.03 + r.uniform(0, .1), wood(r.uniform(300, 700), r, .1, .5), .3) for _ in range(8)]), .55)
one('bolt', lambda r: rev(mix(1.6, (0, crackle(r, .28), 1.1), (0, hp(N(.06, r), 900) * ex(.06, .01), 1.2), (.01, thud(2.2, r, 56, .9), 1), (.02, lp(N(1.4, r), 300) * ex(1.4, .32, .01), 2.6)), .9, .25), .95); one('bite', lambda r: rev(mix(.9, (0, splash(.8, r, 1.5), .9), (.02, wood(280, r, .2, 1.1) + flesh(r, 1.6), 1)), .3, .1), .85); one('flat', lambda r: mix(.5, (0, stone(r, .3, 230, 1.5), .8), (.02, thud(.9, r, 110), .7), (.05, moan(r, .25, 170), .4)), .55); one('rise', lambda r: mix(.6, (0, grit(.4, r, 40, 400, 2600, .12), .6), (.08, stone(r, .2, 320, 1), .5), (.12, moan(r, .35, 130), .5)), .5)
one('crack', lambda r: rev(mix(1.0, (0, stone(r, .5, 190, 2.6), 1), (.0, bp(N(.12, r), 900, 6000) * ex(.12, .012), 1), (.04, grit(.9, r, 120, 350, 3600, .17), .9), (.0, thud(1.8, r, 70), .7)), .5, .16), .9)
def collapse(r, big): d = 2.6 if big else 1.9; return rev(mix(d + .3, (0, stone(r, .5, 160, 3), 1), (0, thud(3, r, 50, 1.0), 1.1), (.1, lp(N(d, r), 230) * env(d, (0, .3), (.35, 1), (d * .6, .6), (d, 0)), 4.0), *[(r.uniform(.05, d * .7), stone(r, .4, r.uniform(120, 420), r.uniform(1.2, 3)), r.uniform(.4, .9)) for _ in range(26 if big else 16)], (.1, grit(d - .2, r, 420 if big else 260, 240, 3600, .5), 1.0), (.55, thud(3, r, 46, 1.0), 1.0), (d * .5, thud(2.4, r, 54, .9), .7)), .9, .22)
one('fall', lambda r: collapse(r, False), 1.0); one('fall_king', lambda r: collapse(r, True), 1.0); one('henry_wake', lambda r: rev(mix(1.4, (0, metal(300, r, 1.0, 1.0, 12), .35), (.05, voice(.7, [(0, 120), (.1, 172), (.45, 160), (.7, 104)], [(0, 'o'), (.12, 'a'), (.7, 'o')], r, .12, .6, .9, [(0, 0), (.04, 1), (.5, .85), (.7, 0)]), 1.0), (.08, inst.brass(98, .8, r, .9), .35)), .7, .25), .85)
# --- buttons, cards and chests
one('tap', lambda r: mix(.16, (0, wood(620, r, .1, .6), .6), (.0, metal(2400, r, .14, .10, 5), .16)), .42, 2, .02, .03); one('back', lambda r: mix(.18, (0, wood(430, r, .12, .7), .6), (.03, wood(330, r, .1, .6), .4)), .4); one('tab', lambda r: mix(.26, (0, wood(520, r, .1, .6), .5), (.0, bp(N(.2, r), 1600, 6000) * env(.2, (0, 0), (.05, .5), (.2, 0)), .3), (.05, metal(1760, r, .2, .16, 5), .16)), .42); one('no', lambda r: mix(.34, (0, wood(210, r, .16, 1.2), .8), (.11, wood(180, r, .18, 1.2), .8)), .5)
one('open', lambda r: mix(.5, (0, bp(N(.3, r), 1200, 7000) * env(.3, (0, 0), (.1, .7), (.3, 0)) * (1 + .6 * lp(N(.3, r), 60, 1) * 6), .4), (.06, wood(300, r, .2, 1), .4), (.1, metal(1320, r, .3, .25, 6), .16)), .45); one('paper', lambda r: bp(N(.32, r), 1400, 8500) * env(.32, (0, 0), (.05, 1), (.14, .35), (.2, .7), (.32, 0)) * (1 + .7 * lp(N(.32, r), 70, 1) * 6) * .5, .32, 2)
one('lift', lambda r: mix(.2, (0, bp(N(.12, r), 2000, 8000) * ex(.12, .03, .012), .5), (.0, wood(700, r, .08, .5), .3)), .3, 2); one('drop', lambda r: mix(.2, (0, wood(380, r, .12, .7), .5), (0, bp(N(.1, r), 1500, 6000) * ex(.1, .02), .4)), .32, 2); one('deal', lambda r: mix(.22, (0, bp(N(.2, r), 1800, 8000) * env(.2, (0, 0), (.06, .8), (.2, 0)), .5), (.09, wood(560, r, .1, .5), .35)), .3, 3)
one('place', lambda r: mix(.4, (0, wood(260, r, .2, 1), .7), (.0, bp(N(.12, r), 1000, 5000) * ex(.12, .02), .5), (.03, metal(1480, r, .3, .25, 6), .18)), .45); one('tick', lambda r: mix(.14, (0, wood(1150, r, .1, .5), .7), (0, metal(3100, r, .08, .05, 4), .2)), .5, 1, 0); one('count', lambda r: mix(.18, (0, metal(2093, r, .16, .12, 5), .4), (0, wood(900, r, .08, .4), .3)), .32, 2, .05, .03)
one('crown_up', lambda r: rev(mix(1.6, (0, inst.brass(293.7, .22, r, 1), .5), (.16, inst.brass(440, .22, r, 1), .5), (.32, inst.brass(587.3, .7, r, 1), .6), (.32, inst.brass(370, .7, r, .8), .35), (.3, shine(r, 1175, 1.0, (0, 4, 7, 12, 16), .05, .5), .45), (.32, thud(1.5, r, 80), .5)), .9, .25), .85); one('crown_down', lambda r: rev(mix(1.5, (0, inst.brass(293.7, .3, r, .7), .5), (.25, inst.brass(277.2, .3, r, .7), .5), (.5, inst.brass(220, .8, r, .7), .6), (.5, inst.brass(174.6, .8, r, .6), .4), (.5, thud(1.8, r, 60), .6)), .9, .25), .75)
one('chest_land', lambda r: rev(mix(.9, (0, wood(140, r, .4, 2), 1), (0, thud(2, r, 70), .9), (.01, metal(700, r, .4, .3, 10), .35), (.09, wood(170, r, .3, 1.4), .4), (.1, metal(900, r, .3, .2, 8), .2)), .5, .16), .8); one('chest_shake', lambda r: mix(.5, *[(i * .06, wood(200 + 30 * (i % 2), r, .14, .9) + .5 * metal(1200, r, .12, .08, 8), .5) for i in range(6)]), .5, 2); one('coin', lambda r: mix(.34, (0, metal(3150 * 2 ** r.uniform(-.12, .12), r, .22, .10, 7), .6), (0, metal(5200, r, .10, .06, 5), .25), (.0, bp(N(.02, r), 2500, 9000) * ex(.02, .004), .4)), .30, 4, .12)
one('chest_open', lambda r: rev(mix(1.9, (0, metal(1100, r, .3, .2, 9), .5), (.06, svf(N(.5, r), env(.5, (0, 300), (.5, 700)), 8) * env(.5, (0, 0), (.1, 1), (.5, 0)), .8), (.3, wood(150, r, .3, 1.6), .7), (.22, shine(r, 784, 1.4, (0, 4, 7, 11, 12, 16, 19, 24), .06, .7), .6), (.22, whoosh(.9, r, 500, 5200, .9, .4), .4)), 1.1, .3), .8); one('chest_done', lambda r: rev(mix(1.4, (0, shine(r, 1046, 1.1, (0, 4, 7, 12), .09, .5), .7), (.0, metal(500, r, .6, .5, 8), .15)), .8, .25), .55)
one('card_out', lambda r: mix(.45, (0, whoosh(.32, r, 900, 4200, 1.2, .5), .8), (.2, wood(480, r, .1, .5), .3)), .45, 2); one('card_flip', lambda r: rev(mix(.7, (0, bp(N(.14, r), 1500, 8000) * ex(.14, .03, .02), .6), (.06, shine(r, 1318, .5, (0, 7), .05, .25), .4)), .4, .16), .5); one('card_gold', lambda r: rev(mix(1.2, (0, bp(N(.14, r), 1500, 8000) * ex(.14, .03, .02), .6), (.06, shine(r, 1175, .9, (0, 4, 7, 12, 16), .05, .45), .6), (.06, inst.brass(293.7, .5, r, .8), .25)), .7, .22), .65)
one('card_royal', lambda r: rev(mix(2.4, (0, thud(2.2, r, 60), .8), (.04, inst.brass(293.7, 1.3, r, 1), .4), (.04, inst.brass(370, 1.3, r, 1), .35), (.04, inst.brass(440, 1.3, r, 1), .35), (.08, shine(r, 1175, 1.8, (0, 4, 7, 12, 16, 19, 24, 28), .06, .9), .6), (.0, inst.choir(293.7, 1.8, r), .5)), 1.4, .32), .85); one('raise', lambda r: rev(mix(1.6, (0, metal(440, r, .9, .8, 9), .3), *[(.05 + i * .09, modes(.7, 587.3 * 2 ** (n / 12) * np.array([1, 2.76, 5.4]), [.4, .2, .1], [1, .3, .1], r), .4) for i, n in enumerate((0, 2, 4, 7, 9, 12, 16))], (.62, inst.brass(587.3, .6, r, 1), .35)), .8, .25), .75)
# --- signals and endings
one('versus', lambda r: rev(mix(1.8, (0, inst.taiko(r, 62), 1.1), (0, inst.brass(146.8, 1.1, r, 1), .5), (0, inst.brass(220, 1.1, r, 1), .4), (0, inst.brass(293.7, 1.1, r, 1), .35), (.42, inst.taiko(r, 72), .6), (.56, inst.taiko(r, 72), .7), (.0, blade(r, .7, 1900), .3)), 1.2, .28), .9)
one('horn', lambda r: rev(mix(2.4, (0, inst.brass(146.8, .55, r, 1.1), .7), (.5, inst.brass(220, 1.2, r, 1.15), .8), (0, inst.brass(73.4, .55, r, .9), .35), (.5, inst.brass(110, 1.2, r, .9), .4), (.5, inst.taiko(r, 60), .7)), 1.4, .32), .85); one('begin', lambda r: rev(mix(1.6, (0, inst.taiko(r, 58), 1), (.0, inst.brass(293.7, .8, r, 1.1), .5), (.0, inst.brass(220, .8, r, 1), .4), (.02, shine(r, 1175, .9, (0, 7, 12), .04, .4), .3)), 1.1, .26), .8)
one('gong', lambda r: rev(modes(3.2, 82 * np.array([1, 1.48, 2.05, 2.62, 3.31, 4.1, 5.2, 6.4, 8.1, 10.3, 13, 17]), np.array([1.6, 1.3, 1.2, 1.0, .9, .8, .65, .5, .42, .3, .22, .16]), [1, .8, .75, .7, .55, .5, .42, .34, .26, .2, .15, .1], r, .012) * .4 + mix(3.2, (0, inst.taiko(r, 60), .6)), 1.6, .3), .8)
def fan(r, seq, d, tail, ch=None): return rev(mix(d, *[(a, inst.brass(f, L, r, v), v * g) for a, f, L, v, g in seq], *(ch or [])), tail, .3)
nt = lambda m: 440 * 2 ** ((m - 69) / 12)
one('victory', lambda r: fan(r, [(0, nt(62), .16, 1, .4), (.18, nt(62), .16, 1, .4), (.36, nt(62), .16, 1, .4), (.54, nt(69), .5, 1.1, .5), (.54, nt(66), .5, 1, .35), (1.08, nt(67), .3, 1, .45), (1.08, nt(71), .3, 1, .35), (1.4, nt(69), .3, 1, .45), (1.4, nt(73), .3, 1, .35), (1.74, nt(74), 1.7, 1.2, .55), (1.74, nt(69), 1.7, 1, .4), (1.74, nt(66), 1.7, 1, .35), (1.74, nt(50), 1.7, 1, .5)], 4.0, 1.6, [(0, inst.taiko(r, 66), .7), (.54, inst.taiko(r, 60), .9), (1.08, inst.taiko(r, 70), .5), (1.4, inst.taiko(r, 70), .6), (1.74, inst.taiko(r, 56), 1.1), (1.74, shine(r, 1175, 1.8, (0, 4, 7, 12, 16, 19, 24), .06, .9), .5), (1.7, hp(N(2.2, r), 4000) * ex(2.2, .7, .01), .22), (1.74, inst.choir(nt(62), 1.9, r), .5)]), .95)
one('defeat', lambda r: rev(mix(3.6, *[(a, inst.strings(nt(m), L, r, .5), g) for a, m, L, g in ((0, 62, .8, .5), (0, 53, .8, .4), (.7, 60, .8, .5), (.7, 52, .8, .4), (1.4, 58, .8, .5), (1.4, 50, .8, .4), (2.1, 57, 1.4, .6), (2.1, 52, 1.4, .4), (2.1, 45, 1.4, .5), (2.1, 49, 1.4, .3))], (0, inst.taiko(r, 54), .7), (2.1, inst.taiko(r, 48), .8)), 1.6, .3), .85); one('draw', lambda r: rev(mix(2.6, *[(a, inst.brass(nt(m), L, r, .8), g) for a, m, L, g in ((0, 62, .5, .5), (0, 57, .5, .4), (.5, 64, .5, .5), (.5, 57, .5, .4), (1.0, 62, 1.2, .5), (1.0, 57, 1.2, .4), (1.0, 50, 1.2, .5))], (0, inst.taiko(r, 60), .7), (1, inst.taiko(r, 54), .8)), 1.4, .28), .8)
if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor
    def loud(x): y = hp(x, 150, 1); w = int(.05 * SR); e = np.sqrt(np.convolve(y ** 2, np.ones(w) / w, 'same')); return e.max()
    def make(n):
        f, c, k, j, g = S[n]; out = []
        for i in range(c):
            x = f(np.random.default_rng(zlib.crc32(n.encode()) + i * 101)); x = hp(np.nan_to_num(x), 32); a = np.abs(x); q = np.nonzero(a > a.max() * .0016)[0]; x = x[max(0, q[0] - 40):q[-1] + 1]; x = x * k * .30 / (loud(x) + 1e-9); x = np.tanh(x * 1.05) / 1.05 * 1.0; m = min(400, len(x) // 4); x[-m:] *= np.linspace(1, 0, m); out.append(x.astype(np.float32))
        return n, out
    only = sys.argv[1].split(',') if len(sys.argv) > 1 else list(S); import multiprocessing as mp; ctx = mp.get_context('fork'); globals()['make'] = make
    with ctx.Pool(3) as p: res = p.map(make, only, chunksize=2)
    J, buf, at = {}, [np.zeros(int(.08 * SR), np.float32)], int(.08 * SR); info = []
    for n, vs in res:
        f, c, k, j, g = S[n]; e = J[n] = {'v': [], 'k': 1}
        if j != .04: e['r'] = j
        if g != .05: e['g'] = g
        for x in vs: e['v'].append([round(at / SR, 4), round(len(x) / SR, 3)]); pad = np.zeros(int(.045 * SR), np.float32); buf += [x, pad]; at += len(x) + len(pad)
        x = vs[0]; X = np.abs(np.fft.rfft(x)); info.append((n, round(len(x) / SR, 2), round(float(np.abs(x).max()), 2), int((X * np.fft.rfftfreq(len(x), 1 / SR)).sum() / X.sum())))
    b = np.concatenate(buf); print(len(only), 'sounds', round(len(b) / SR, 1), 's, highest', float(np.abs(b).max())); b = np.clip(b, -.99, .99); import wave; w = wave.open(R_ + 'work/audio/sfx.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((b * 32767).astype(np.int16).tobytes()); w.close(); json.dump(info, open(R_ + 'work/audio/info.json', 'w'))
    if len(sys.argv) < 2: os.makedirs(R_ + 'assets/s', exist_ok=True); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', R_ + 'work/audio/sfx.wav', '-c:a', 'libmp3lame', '-b:a', '72k', '-ac', '1', R_ + 'assets/s/sfx.mp3'], check=True); old = json.load(open(R_ + 'assets/s/sfx.json')) if os.path.exists(R_ + 'assets/s/sfx.json') else {}; J.update({k: v for k, v in old.items() if k[0] == '~'}); json.dump(J, open(R_ + 'assets/s/sfx.json', 'w'), separators=(',', ':')); print(os.path.getsize(R_ + 'assets/s/sfx.mp3') // 1024, 'KB')
