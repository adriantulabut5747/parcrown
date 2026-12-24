# Lays pictures side by side: python3 sheet.py out.png cols cellw cellh bg file...
import sys; from PIL import Image
o, c, w, h, bg = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]; F = sys.argv[6:]; r = -(-len(F) // c); S = Image.new('RGB', (c * w, r * h), bg)
for i, f in enumerate(F): im = Image.open(f).convert('RGBA'); im.thumbnail((w - 8, h - 8), Image.LANCZOS); S.paste(im, (i % c * w + (w - im.width) // 2, i // c * h + (h - im.height) // 2), im)
S.save(o)
