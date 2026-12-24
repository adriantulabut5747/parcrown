# Three pieces for the game: home, battle and the last minute. python3 tools/audio/music.py [home|battle|last]
import sys, os, json, subprocess, multiprocessing as mp; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from syn import *; from inst import *; R_ = os.path.dirname(os.path.abspath(__file__)) + '/../../'
NN = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def mid(n):
    k = NN[n[0]]; i = 1
    while n[i] in '#b': k += 1 if n[i] == '#' else -1; i += 1
    return k + 12 * (int(n[i:]) + 1)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def line(s, at=0):  # 'A4:1.5 D5:.5 -:1' into (beat, pitch, length)
    o = []
    for w in s.split():
        if w == '|': continue
        n, d = w.split(':'); d = float(d)
        if n != '-': o.append((at, mid(n), d))
        at += d
    return o
CH = {'Dm': (50, 0, 3, 7), 'Am': (45, 0, 3, 7), 'Bb': (46, 0, 4, 7), 'F': (41, 0, 4, 7), 'Gm': (43, 0, 3, 7), 'C': (48, 0, 4, 7), 'A': (45, 0, 4, 7), 'A7': (45, 0, 4, 10), 'F/A': (45, 0, 3, 8), 'Em': (52, 0, 3, 7), 'D': (50, 0, 4, 7), 'B': (47, 0, 4, 7), 'B7': (47, 0, 4, 10), 'G': (43, 0, 4, 7), 'Dsus': (50, 0, 5, 7), 'Csus': (48, 0, 5, 7), 'Eb': (51, 0, 4, 7)}
def tones(c, lo, n):  # the chord's notes from lo upward
    b, *iv = CH[c]; p = sorted({(b + i) % 12 for i in iv}); o = []; m = lo
    while len(o) < n:
        if m % 12 in p: o.append(m)
        m += 1
    return o
MIX = dict(  # how loud each part should seem, in dB
    home=dict(flute=-18, flute2=-17.5, horn=-24, cello=-18, oboe=-25, harp=-20.5, lute=-27, pad=-26, high=-25, bass=-31, drum=-32, shake=-37, bells=-31),
    battle=dict(ost=-21, ost2=-25, six=-28.5, low=-35, tromb=-19.5, horns=-16.5, viol=-17, viol8=-23, horns2=-17, viol2=-20, choir=-25, pad=-27, taiko=-30, frame=-28, shake=-33, rim=-29, fill=-31, cym=-27),
    last=dict(run=-20.5, run2=-25, low=-35, tromb=-20, horns=-16.5, viol=-17, choir=-24, stab=-24, taiko=-29.5, frame=-27, shake=-32, clap=-26, clock=-30, fill=-30, cym=-26))
class Song:
    def __init__(s, bpm, bars, seed): s.b = 60 / bpm; s.L = bars * 4 * s.b; s.n = int(round(s.L * SR)); s.parts = []; s.seed = seed
    def add(s, name, notes, fn, gain, pan=0, wet=.25, late=.006, sway=0):  # notes: (beat, midi or None, length, strength)
        s.parts.append((name, notes, fn, gain, pan, wet, late, sway))
    def part(s, i):
        name, notes, fn, gain, pan, wet, late, sway = s.parts[i]; r = np.random.default_rng(s.seed * 97 + i); x = np.zeros(s.n + SR * 6); cache = {}
        for q in notes:
            b, m, d = q[:3]; v = q[3] if len(q) > 3 else .8; key = (m, round(d, 3), round(v, 1), int(r.integers(0, 3)))
            if key not in cache: cache[key] = np.asarray(fn(hz(m) if m is not None else None, max(d * s.b, .04), r, v))
            y = cache[key]; sw = sway * s.b if (b * 2) % 2 == 1 else 0; k = int(max(0, (b * s.b + sw + r.normal(0, late))) * SR); e = min(len(y), len(x) - k); x[k:k + e] += y[:e] * (.45 + .55 * v) * r.uniform(.93, 1.05)
        o = x[:s.n].copy(); t = x[s.n:]; o[:len(t)] += t; return o * gain, pan, wet
    def render(s, name, drive=1.0, t60=2.2):
        global CUR; CUR = s
        with mp.get_context('fork').Pool(3) as p: P = p.map(_part, range(len(s.parts)), chunksize=1)
        P = [(o * 10 ** ((MIX[name][q[0]] - 20 * math.log10(1e-9 + loud(o))) / 20), a, w) for (o, a, w), q in zip(P, s.parts)]
        dry = np.zeros((2, s.n)); send = np.zeros((2, s.n)); info = []
        for (o, pan, wet), q in zip(P, s.parts): a = (pan + 1) * math.pi / 4; g = np.array([math.cos(a), math.sin(a)]) * 1.3; dry += o * g[:, None]; send += (o * wet) * g[:, None]; info.append((q[0], round(20 * math.log10(1e-9 + loud(o)), 1)))
        n = int(t60 * 1.15 * SR); r = np.random.default_rng(8); wetx = np.zeros((2, s.n))
        for c in range(2):
            ir = r.standard_normal(n) * np.exp(-6.9 * np.arange(n) / SR / t60); ir = .7 * lp(ir, 3800, 1) + .3 * lp(ir, 900, 1); ir *= np.minimum(1, np.arange(n) / (.022 * SR)); ir = hp(ir, 180, 1)
            for k in range(7): ir[int(r.uniform(.009, .06) * SR)] += r.uniform(-.7, .7) * 6 / (k + 2)
            ir /= np.sqrt((ir ** 2).sum()); y = fftconvolve(send[c], ir); q = y[:s.n].copy(); tl = y[s.n:]; q[:len(tl)] += tl; wetx[c] = q
        m = dry + wetx; m = np.stack([sosfilt(butter(2, 55 / (SR / 2), 'high', output='sos'), np.concatenate([c[-SR:], c]))[SR:] for c in m]); m = m + np.stack([(.5 * hp(q, 3500, 1) + .35 * bp(q, 300, 1500) - .35 * lp(q, 110, 1))[SR:] for q in (np.concatenate([c[-SR:], c]) for c in m)]); e = np.sqrt(np.convolve((m ** 2).mean(0), np.ones(4410) / 4410, 'same')); g = 1 / (1 + (e / (np.percentile(e, 90) + 1e-9)) ** 2 * .35); g = np.convolve(g, np.ones(6000) / 6000, 'same'); m = m * g; m = m / np.percentile(np.abs(m), 99.7) * .62 * drive; m = np.tanh(m * 1.15) / 1.15; m *= .92 / np.abs(m).max()
        pre, post = int(.35 * SR), int(.45 * SR); out = np.concatenate([m[:, -pre:], m, m[:, :post]], 1); import wave; w = wave.open(f'{R_}work/audio/{name}.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out.T * 32767).astype('<i2').tobytes()); w.close(); os.makedirs(R_ + 'assets/s', exist_ok=True); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{R_}work/audio/{name}.wav', '-c:a', 'libmp3lame', '-b:a', '112k', f'{R_}assets/s/{name}.mp3'], check=True)
        p = R_ + 'assets/s/sfx.json'; J = json.load(open(p)) if os.path.exists(p) else {}; J['~' + name] = [round(.2, 4), round(.2 + s.n / SR, 5)]; json.dump(J, open(p, 'w'), separators=(',', ':')); print(name, round(s.L, 2), 's', os.path.getsize(f'{R_}assets/s/{name}.mp3') // 1024, 'KB', info)
def loud(x):  # how loud it seems to an ear: rough A weighting, over the parts where it plays
    y = np.fft.irfft(np.fft.rfft(x) * AW(np.fft.rfftfreq(len(x), 1 / SR))); f = 4410; e = np.sqrt((y[:len(y) // f * f].reshape(-1, f) ** 2).mean(1)); return np.sqrt((e[e > e.max() * .1] ** 2).mean()) if e.max() > 0 else 0
def AW(f): f = np.maximum(f, 1.); return 12194 ** 2 * f ** 4 / ((f ** 2 + 20.6 ** 2) * np.sqrt((f ** 2 + 107.7 ** 2) * (f ** 2 + 737.9 ** 2)) * (f ** 2 + 12194 ** 2)) * 1.26
def _part(i): return CUR.part(i)
# --- helpers for writing
def pads(ch, lo, n, v=.6, each=4): return [(i * each, m, each, v) for i, c in enumerate(ch) for m in tones(c, lo, n)]
def vol(L, f): return [(b, m, d, f(b)) for b, m, d, *_ in L]
def home():
    S = Song(84, 32, 1); A = 'Dm Am Bb F Gm Dm C A'.split(); A2 = 'Dm Am Bb F Gm C F F'.split(); B = 'Bb C Dm Am Bb F/A Gm A'.split(); C = 'Dm C Bb F Gm A7 Dm Dm'.split(); ch = A + A2 + B + C
    mel = line('A4:1.5 D5:.5 F5:1 E5:1 | C5:1.5 D5:.5 E5:2 | D5:1.5 C5:.5 Bb4:1 D5:1 | C5:3 A4:1 | Bb4:1.5 C5:.5 D5:1 G5:1 | F5:1.5 E5:.5 D5:1 A4:1 | C5:1 E5:1 G5:1 E5:1 | E5:1.5 F5:.25 E5:.25 C#5:2')
    m2 = line('A4:1 D5:.5 E5:.5 F5:1 A5:1 | G5:1 E5:.5 D5:.5 C5:2 | D5:1 F5:.5 D5:.5 Bb4:1 D5:1 | C5:1.5 A4:.5 F4:1 A4:1 | Bb4:1 D5:1 G5:1.5 F5:.5 | E5:1.5 D5:.5 C5:1 E5:1 | F5:1 G5:.5 A5:.5 G5:.5 F5:.5 C5:1 | A4:2 -:2', 32)
    cel = line('D3:2 F3:1 Bb3:1 | C4:2 G3:1 E3:1 | A3:3 F3:1 | E3:2 C3:1 E3:1 | D3:1 F3:1 Bb3:1 D4:1 | C4:2 A3:1 F3:1 | Bb3:1.5 A3:.5 G3:1 D3:1 | E3:2 C#3:1 E3:1', 64)
    rep = line('F5:1.5 E5:.5 D5:1 A4:1 | G4:1 C5:1 E5:1.5 D5:.5 | D5:1 F5:1 Bb5:1.5 A5:.5 | A5:2 F5:1 C5:1 | Bb4:1 D5:1 G5:1 Bb5:1 | A5:1.5 G5:.5 E5:1 C#5:1 | D5:3 A4:1 | D5:2 -:2', 96)
    S.add('flute', vol(mel + m2, lambda b: .75), flute, .50, .18, .42, .012); S.add('flute2', vol(rep, lambda b: .9), flute, .46, .2, .42, .012); S.add('horn', vol(line('F4:3 D4:1 | E4:3 C4:1 | D4:2 F4:2 | F4:3 C4:1 | D4:2 Bb3:2 | E4:2 C#4:2 | F4:2 E4:1 D4:1 | D4:3 -:1', 96), lambda b: .5), lambda f, d, r, v: brass(f, d, r, .35), .34, -.25, .5, .015)
    S.add('cello', vol(cel, lambda b: .85), lambda f, d, r, v: strings(f, d, r, .55, 4), .95, -.2, .35, .015); S.add('oboe', vol(line('F5:1.5 D5:.5 Bb4:2 | E5:1.5 D5:.5 C5:2 | D5:1 E5:.5 F5:.5 A5:2 | G5:1 E5:1 C5:2 | -:4 | A4:1 C5:1 F5:2 | G5:1 F5:.5 D5:.5 Bb4:2 | A4:4', 64), lambda b: .5), lambda f, d, r, v: flute(f, d, r, 1.0), .22, .4, .5, .015)
    arp = []
    for i, c in enumerate(ch):
        t = tones(c, 50 if i < 24 else 53, 6); pat = [0, 2, 4, 3, 5, 3, 4, 2] if i % 2 == 0 else [0, 2, 3, 5, 4, 2, 3, 1]; arp += [(i * 4 + k * .5, t[q], 1.6, .62 + .22 * (k == 0) - .1 * (k % 2)) for k, q in enumerate(pat)]
    S.add('harp', arp, harp, .62, -.32, .32, .008); lut = [(i * 4 + b, m, .9, v) for i, c in enumerate(ch) if i >= 8 for b, v in ((0, .7), (1.5, .45), (2, .6), (3.5, .4)) for m in tones(c, 57, 3)[:: 1 if b in (0, 2) else 2]]; S.add('lute', lut, lute, .20, .42, .22, .010)
    S.add('pad', pads(ch, 50, 4, .5), lambda f, d, r, v: strings(f, d * 1.03, r, .25, 4), .20, 0, .5, .02); S.add('high', pads(C, 65, 3, .5), lambda f, d, r, v: strings(f, d, r, .4, 4), .17, .1, .5, .02) if 0 else None
    S.add('high', [(96 + b, m, d, v) for b, m, d, v in pads(C, 65, 3, .55)], lambda f, d, r, v: strings(f, d, r, .4, 4), .17, .1, .5, .02); S.add('bass', [(i * 4 + b, CH[c][0] - (12 if CH[c][0] > 43 else 0), d, v) for i, c in enumerate(ch) if i >= 4 for b, d, v in ((0, 2.4, .8), (2.5, 1.4, .5))], lambda f, d, r, v: bass(f, d, r, .5), .50, 0, .12, .010)
    S.add('drum', [(i * 4 + b, None, .3, v) for i in range(8, 32) if i not in (15, 23, 31) for b, v in ((0, .75), (1.5, .35), (2, .5), (3, .32), (3.5, .25))], lambda f, d, r, v: frame(r, v, 122), .30, -.1, .3, .008); S.add('shake', [(i * 4 + b * .5, None, .1, .5 if b % 2 else .3) for i in range(16, 32) for b in range(8)], lambda f, d, r, v: shaker(r, v), .28, .5, .2, .006); S.add('bells', [(i * 4 + b, m, 1.5, v) for i, c in enumerate(ch) if i in (3, 7, 15, 19, 23, 27, 30, 31) for b, m, v in zip((2, 2.5, 3, 3.5), tones(c, 81, 4)[::-1], (.5, .4, .35, .3))], bell, .16, .3, .6, .01)
    S.render('home', .9, 2.6)
def drums(S, bars, beat, name, fn, gain, pan, wet=.25, skip=()): S.add(name, [(i * 4 + b, None, .3, v) for i in bars if i not in skip for b, v in beat], fn, gain, pan, wet, .004)
def ost(ch, pat, lo, step=.5, v=.7): return [(i * 4 + k * step, tones(c, lo, 5)[q], step * .72, v * (1.15 if k % 4 == 0 else .82)) for i, c in enumerate(ch) for k, q in enumerate(pat[i % len(pat)]) if q is not None]
def battle():
    S = Song(126, 32, 2); I = 'Dm Dm Bb C Dm Dm Gm A'.split(); M = 'Dm Dm Bb C Dm Bb Gm A'.split(); F_ = 'F C Dm Am Bb F/A Gm A'.split(); M2 = 'Dm C Bb F Gm Dm Bb A7'.split(); ch = I + M + F_ + M2; P = [[0, 0, 2, 0, 3, 0, 2, 1], [0, 0, 2, 0, 3, 2, 1, 2]]
    S.add('ost', ost(ch, P, 50), lambda f, d, r, v: strings(f, d, r, v, 5, True), 1.05, -.3, .22, .005); S.add('ost2', ost(ch, [[None, 2, None, 3, None, 2, None, 4]], 62, .5, .55), lambda f, d, r, v: strings(f, d, r, v, 4, True), .62, .35, .25, .005); S.add('six', [(i * 4 + k * .25, tones(ch[i], 69, 4)[(k * 3 + i) % 4], .2, .45 + .2 * (k % 4 == 0)) for i in list(range(16, 32)) for k in range(16)], lambda f, d, r, v: strings(f, d, r, .7, 3, True), .34, .5, .3, .005)
    S.add('low', [(i * 4 + b, CH[c][0] - (12 if CH[c][0] > 45 else 0), d, v) for i, c in enumerate(ch) for b, d, v in ((0, 1.3, .95), (1.5, .45, .65), (2, .9, .8), (3, .45, .6), (3.5, .45, .7))], lambda f, d, r, v: bass(f, d, r, .8), .62, 0, .1, .005)
    riff = line('D3:.5 -:.5 D3:.25 D3:.25 F3:.5 -:2 | D3:.5 -:.5 A2:.5 D3:.5 -:2 | Bb2:.5 -:.5 Bb2:.25 Bb2:.25 D3:.5 -:2 | C3:.5 -:.5 G2:.5 C3:.5 E3:1 -:1 | D3:.5 -:.5 D3:.25 D3:.25 F3:.5 -:2 | D3:.5 -:.5 A2:.5 D3:.5 F3:1 -:1 | G2:.5 -:.5 G2:.25 G2:.25 Bb2:.5 -:2 | A2:1 C#3:1 E3:1 G3:1')
    S.add('tromb', vol(riff, lambda b: .95), lambda f, d, r, v: brass(f, d, r, 1.1), .72, -.15, .3, .006); th = line('D4:1 A4:1.5 G4:.5 F4:1 | E4:.5 F4:.5 G4:1 A4:2 | Bb4:1.5 A4:.5 G4:1 F4:1 | G4:1 E4:1 C4:2 | D4:1 A4:1.5 Bb4:.5 C5:1 | D5:2 C5:1 Bb4:1 | Bb4:1 A4:1 G4:1 D4:1 | A4:3 C#4:.5 E4:.5', 32)
    S.add('horns', vol(th, lambda b: .95), lambda f, d, r, v: brass(f, d, r, 1.0, 4), .80, .12, .38, .008); br = line('A4:1 C5:1 F5:2 | E5:1.5 D5:.5 C5:2 | D5:1 F5:1 A5:2 | G5:1 E5:1 C5:2 | D5:1.5 F5:.5 Bb5:1 A5:1 | A5:2 F5:1 C5:1 | D5:1 G5:1 F5:1 D5:1 | E5:2 C#5:2', 64)
    S.add('viol', vol(br, lambda b: .85), lambda f, d, r, v: strings(f, d, r, .9, 6), 1.0, -.1, .4, .01); S.add('viol8', vol([(b, m - 12, d) for b, m, d in br], lambda b: .7), lambda f, d, r, v: strings(f, d, r, .7, 5), .62, .2, .4, .01); th2 = line('A4:1 D5:1.5 C5:.5 A4:1 | G4:.5 A4:.5 C5:1 E5:2 | F5:1.5 E5:.5 D5:1 Bb4:1 | C5:2 A4:1 F4:1 | G4:1 Bb4:1 D5:1.5 G5:.5 | F5:1.5 E5:.5 D5:1 A4:1 | Bb4:1 D5:1 F5:1 D5:1 | E5:2 C#5:1 A4:1', 96)
    S.add('horns2', vol(th2, lambda b: 1), lambda f, d, r, v: brass(f, d, r, 1.15, 4), .74, .1, .38, .008); S.add('viol2', vol([(b, m, d) for b, m, d in th2], lambda b: .8), lambda f, d, r, v: strings(f, d, r, .9, 5), .62, -.25, .4, .01)
    S.add('choir', [(64 + b, m, d, v) for b, m, d, v in pads(F_ + M2, 57, 4, .6)], lambda f, d, r, v: choir(f, d, r, v, 'a', 5), .24, 0, .55, .02); S.add('pad', [(32 + b, m, d, v) for b, m, d, v in pads(M, 57, 3, .5)], lambda f, d, r, v: strings(f, d, r, .35, 4), .22, .1, .45, .02)
    every = range(32); drums(S, every, ((0, 1), (1.5, .6), (2, .85), (3.5, .6)), 'taiko', lambda f, d, r, v: taiko(r, 62, .9, v), .95, 0, .22, (15, 31)); drums(S, every, ((.5, .4), (1, .7), (1.75, .3), (2.5, .4), (3, .75), (3.25, .35)), 'frame', lambda f, d, r, v: frame(r, v, 165), .55, -.35, .25, (15, 31)); drums(S, range(8, 32), tuple((k * .25, .55 if k % 4 == 2 else .28) for k in range(16)), 'shake', lambda f, d, r, v: shaker(r, v), .32, .45, .15); drums(S, every, ((1, .5), (3, .6)), 'rim', lambda f, d, r, v: rim(r, 820), .30, .3, .3)
    S.add('fill', [(b0 * 4 + k * .5 if k < 4 else b0 * 4 + 2 + (k - 4) * .25, None, .5, .5 + .06 * k) for b0 in (15, 31) for k in range(12)], lambda f, d, r, v: taiko(r, 60 + 30 * (r.random() > .5), .7, v), .75, .1, .25, .004); S.add('cym', [(b * 4, None, 2, v) for b, v in ((0, .8), (8, .6), (16, .9), (24, .8))], lambda f, d, r, v: cymbal(r, 2.6, v), .30, .25, .4, .003); S.render('battle', 1.05, 1.7)
def last():
    S = Song(150, 24, 3); a = 'Em Em C D Em C Am B7'.split(); b_ = 'G D Em Bm C G Am B'.split(); CH.update(Bm=(47, 0, 3, 7)); c_ = 'Em D C Am Em G Am B7'.split(); ch = a + b_ + c_
    S.add('run', [(i * 4 + k * .25, tones(c, 52, 6)[[0, 2, 1, 2, 3, 2, 1, 2, 0, 2, 1, 2, 4, 3, 2, 1][k]], .19, .8 if k % 4 == 0 else .55) for i, c in enumerate(ch) for k in range(16)], lambda f, d, r, v: strings(f, d, r, v, 4, True), .92, -.3, .2, .004); S.add('run2', [(i * 4 + k * .5, tones(c, 71, 4)[[0, 2, 3, 2, 1, 2, 3, 1][k]], .36, .6) for i, c in enumerate(ch) if i > 3 for k in range(8)], lambda f, d, r, v: strings(f, d, r, .8, 4, True), .50, .4, .25, .004)
    S.add('low', [(i * 4 + b, CH[c][0] - (12 if CH[c][0] > 45 else 0), .42, v) for i, c in enumerate(ch) for b, v in ((0, 1), (.5, .6), (1, .7), (1.5, .6), (2, .9), (2.5, .6), (3, .75), (3.5, .7))], lambda f, d, r, v: bass(f, d, r, .9), .66, 0, .1, .004)
    S.add('tromb', vol(line('E3:.5 -:.5 E3:.5 G3:.5 B2:1 -:1 | E3:.5 -:.5 E3:.5 F#3:.5 G3:1 -:1 | C3:.5 -:.5 C3:.5 E3:.5 G3:1 -:1 | D3:.5 -:.5 D3:.5 F#3:.5 A3:1 -:1 | E3:.5 -:.5 E3:.5 G3:.5 B3:1 -:1 | C3:.5 -:.5 C3:.5 E3:.5 G3:1 -:1 | A2:1 C3:1 E3:1 A3:1 | B3:1 A3:1 F#3:1 D#3:1'), lambda b: 1), lambda f, d, r, v: brass(f, d, r, 1.2), .74, -.12, .3, .005)
    m = line('E4:1 B4:1.5 A4:.5 G4:1 | F#4:.5 G4:.5 A4:1 B4:2 | C5:1.5 B4:.5 A4:1 G4:1 | A4:1 F#4:1 D4:2 | E4:1 B4:1.5 C5:.5 D5:1 | E5:2 D5:1 C5:1 | C5:1 B4:1 A4:1 E4:1 | B4:2 D#5:1 F#5:1'); b2 = line('G5:1.5 F#5:.5 D5:1 B4:1 | A4:1 D5:1 F#5:2 | G5:1 F#5:.5 E5:.5 B4:2 | D5:1 F#5:1 B5:2 | C6:1.5 B5:.5 G5:1 E5:1 | D5:2 B4:1 G4:1 | A4:1 C5:1 E5:1 A5:1 | F#5:2 D#5:2', 32); c2 = line('B4:1 E5:1.5 D5:.5 B4:1 | A4:1 D5:1 F#5:2 | G5:1.5 F#5:.5 E5:1 C5:1 | E5:1 C5:1 A4:2 | B4:.5 E5:.5 G5:1 B5:2 | B5:1.5 A5:.5 G5:1 D5:1 | C5:1 E5:1 A5:1 G5:1 | F#5:1 D#5:1 B4:1 F#4:1', 64)
    S.add('horns', vol(m + c2, lambda b: 1), lambda f, d, r, v: brass(f, d, r, 1.2, 4), .80, .12, .36, .006); S.add('viol', vol(b2 + c2, lambda b: .9), lambda f, d, r, v: strings(f, d, r, 1, 6), .90, -.12, .36, .008); S.add('choir', [(32 + b, m_, d, v) for b, m_, d, v in pads(b_ + c_, 59, 4, .75)], lambda f, d, r, v: choir(f, d, r, v, 'a', 5), .30, 0, .5, .015); S.add('stab', [(i * 4 + b, m_, .4, .9) for i, c in enumerate(ch) if i < 8 or i > 15 for b in (0, 2.5) for m_ in tones(c, 59, 3)], lambda f, d, r, v: choir(f, d, r, v, 'o', 4), .30, .05, .5, .01)
    every = range(24); drums(S, every, ((0, 1), (.75, .5), (1.5, .7), (2, .9), (2.75, .5), (3.5, .75)), 'taiko', lambda f, d, r, v: taiko(r, 64, .7, v), 1.0, 0, .2, (15, 23)); drums(S, every, tuple((k * .5 + .25 * (k % 3 == 2), .75 if k in (2, 6) else .4) for k in range(8)), 'frame', lambda f, d, r, v: frame(r, v, 175), .58, -.35, .22); drums(S, every, tuple((k * .25, .6 if k % 2 == 0 else .35) for k in range(16)), 'shake', lambda f, d, r, v: shaker(r, v), .34, .45, .12); drums(S, every, ((1, .8), (3, .9)), 'clap', lambda f, d, r, v: rim(r, 640) + .3 * bp(N(.12, r), 900, 5000) * ex(.12, .02), .5, .25, .35); drums(S, every, tuple((k, .5) for k in range(4)), 'clock', lambda f, d, r, v: wood(1250, r, .08, .4), .22, .55, .2)
    S.add('fill', [(b0 * 4 + k * .25, None, .5, .45 + .035 * k) for b0 in (15, 23) for k in range(16)], lambda f, d, r, v: taiko(r, 58 + 34 * (r.random() > .5), .6, v), .72, .1, .22, .003); S.add('cym', [(b * 4, None, 2, v) for b, v in ((0, 1), (8, .9), (16, 1), (4, .5), (20, .6))], lambda f, d, r, v: cymbal(r, 2.4, v), .32, -.25, .4, .003); S.render('last', 1.12, 1.4)
if __name__ == '__main__': [globals()[n]() for n in (sys.argv[1:] or ['home', 'battle', 'last'])]
