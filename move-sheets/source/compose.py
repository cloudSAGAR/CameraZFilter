"""Compose the rendered clips into three labelled 9:16 sheets (1080x1920, 30 fps, 12 s loops)."""
import json, os, subprocess, sys, glob
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

W, H, FPS, SECONDS = 1080, 1920, 30, 12
FD = '/usr/share/fonts/opentype/inter/'
F = lambda name, size: ImageFont.truetype(FD + name + '.otf', size)
BG, GRID, WHITE, GREY, YELLOW, BORDER = (17, 20, 24), (25, 29, 35), (245, 246, 248), (160, 170, 182), (255, 210, 63), (48, 56, 68)
TIER = {'S1': (74, 222, 128), 'S2': (56, 189, 248), 'S3': (251, 146, 60), 'S4': (244, 63, 94)}
TIER_NAME = {'S1': ('Creep', 'doubles in 2-7 s'), 'S2': ('Glide', 'doubles in 0.7-1.7 s'),
             'S3': ('Drive', 'doubles in 0.25-0.7 s'), 'S4': ('Snap', 'doubles in 0.1-0.25 s')}
SHEETS = {
    1: dict(title='Travel moves', sub='Sheet 1 of 3  \u00b7  14 shot codes', cols=3, cw=328, ch=256, label=70, gap=18, rowgap=10, top=172, key_cell=True),
    2: dict(title='Angles, focus and ending', sub='Sheet 2 of 3  \u00b7  9 shot codes', cols=3, cw=328, ch=410, label=82, gap=18, rowgap=16, top=186, key_cell=False),
    3: dict(title='Transitions', sub='Sheet 3 of 3  \u00b7  6 shot codes', cols=2, cw=500, ch=420, label=84, gap=20, rowgap=16, top=186, key_cell=False),
}


def wrap(draw, text, font, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if draw.textlength(t, font=font) <= width: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines


def tier_key(d, x, y, w, compact=False):
    """Speed tier legend. Returns the height used."""
    fb, fr = F('Inter-Bold', 22 if compact else 24), F('Inter-Regular', 17 if compact else 20)
    row = 44 if compact else 40
    for i, t in enumerate(['S1', 'S2', 'S3', 'S4']):
        yy = y + i * row
        d.rounded_rectangle([x, yy, x + 50, yy + 30], 8, fill=TIER[t]); d.text((x + 25, yy + 15), t, font=F('Inter-Bold', 20), fill=(17, 20, 24), anchor='mm')
        d.text((x + 62, yy + 2), TIER_NAME[t][0], font=fb, fill=WHITE)
        d.text((x + 62 + d.textlength(TIER_NAME[t][0] + '  ', font=fb), yy + 6), TIER_NAME[t][1], font=fr, fill=GREY)
    return 4 * row


def build(sheet_no, clips):
    cfg = SHEETS[sheet_no]; mine = [c for c in clips if c['sheet'] == sheet_no]
    img = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(img)
    for gx in range(0, W, 40): d.line([gx, 0, gx, H], fill=GRID, width=1)
    for gy in range(0, H, 40): d.line([0, gy, W, gy], fill=GRID, width=1)
    # header
    d.text((40, 26), 'CAMERA Z FILTER  \u00b7  SHOT CODES', font=F('Inter-Bold', 24), fill=YELLOW)
    d.text((40, 58), cfg['title'], font=F('InterDisplay-Bold', 56), fill=WHITE)
    d.text((40, 124), cfg['sub'] + '  \u00b7  original example clips', font=F('Inter-Regular', 23), fill=GREY)
    cols, cw, ch = cfg['cols'], cfg['cw'], cfg['ch']
    x0 = (W - (cols * cw + (cols - 1) * cfg['gap'])) // 2
    cells = []
    n_slots = len(mine) + (1 if cfg['key_cell'] else 0)
    for i in range(n_slots):
        r, c = divmod(i, cols)
        x = x0 + c * (cw + cfg['gap']); y = cfg['top'] + r * (ch + cfg['label'] + cfg['rowgap'])
        if i < len(mine):
            clip = mine[i]; cells.append((clip, x, y))
            d.rounded_rectangle([x - 2, y - 2, x + cw + 1, y + ch + 1], 16, outline=BORDER, width=2, fill=(0, 0, 0))
            ly = y + ch + 10
            code_font = F('Inter-Bold', 27 if cw < 400 else 34)
            while d.textlength('/' + clip['id'], font=code_font) > cw - 64: code_font = F('Inter-Bold', code_font.size - 1)
            d.text((x + 2, ly), '/' + clip['id'], font=code_font, fill=WHITE)
            col = TIER[clip['tier']]
            d.rounded_rectangle([x + cw - 52, ly + 1, x + cw - 2, ly + 31], 8, fill=col); d.text((x + cw - 27, ly + 16), clip['tier'], font=F('Inter-Bold', 20), fill=(17, 20, 24), anchor='mm')
            df = F('Inter-Regular', 17 if cw < 400 else 22)
            for k, line in enumerate(wrap(d, clip['desc'], df, cw - 4)[:2]): d.text((x + 2, ly + (38 if cw < 400 else 44) + k * (df.size + 4)), line, font=df, fill=GREY)
        else:   # speed key in the spare cell
            d.rounded_rectangle([x - 2, y - 2, x + cw + 1, y + ch + cfg['label'] - 6], 16, outline=BORDER, width=2, fill=(22, 26, 32))
            d.text((x + 18, y + 16), 'Speed tiers', font=F('Inter-Bold', 26), fill=WHITE)
            tier_key(d, x + 18, y + 62, cw - 30, compact=True)
            d.text((x + 18, y + 62 + 4 * 44 + 6), 'Every move eases in and out,', font=F('Inter-Regular', 17), fill=GREY)
            d.text((x + 18, y + 62 + 4 * 44 + 28), 'and lands in a slow creep.', font=F('Inter-Regular', 17), fill=GREY)
    rows = (n_slots + cols - 1) // cols
    bottom = cfg['top'] + rows * (ch + cfg['label'] + cfg['rowgap'])
    if not cfg['key_cell']:
        d.text((40, bottom + 14), 'Speed tiers', font=F('Inter-Bold', 24), fill=WHITE)
        for i, t in enumerate(['S1', 'S2', 'S3', 'S4']):
            xx = 40 + (i % 2) * 510; yy = bottom + 54 + (i // 2) * 42
            d.rounded_rectangle([xx, yy, xx + 50, yy + 30], 8, fill=TIER[t]); d.text((xx + 25, yy + 15), t, font=F('Inter-Bold', 20), fill=(17, 20, 24), anchor='mm')
            d.text((xx + 62, yy + 2), TIER_NAME[t][0], font=F('Inter-Bold', 23), fill=WHITE)
            d.text((xx + 62 + d.textlength(TIER_NAME[t][0] + '  ', font=F('Inter-Bold', 23)), yy + 5), TIER_NAME[t][1], font=F('Inter-Regular', 20), fill=GREY)
    d.text((W - 40, H - 34), 'Speeds follow the measured S1-S4 tiers', font=F('Inter-Regular', 18), fill=(110, 120, 132), anchor='ra')
    base = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
    # rounded mask shared by all cells of this sheet
    m = Image.new('L', (cw, ch), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, cw - 1, ch - 1], 14, fill=255)
    mask = np.repeat((np.array(m) > 127)[:, :, None], 3, axis=2)
    # load frames
    data = []
    for clip, x, y in cells:
        files = sorted(glob.glob(f"frames/{clip['id']}/*.jpg")); assert len(files) == round(clip['dur'] * FPS), (clip['id'], len(files))
        fr = [cv2.resize(cv2.imread(f), (cw, ch), interpolation=cv2.INTER_AREA) for f in files]
        data.append((clip, x, y, fr, TIER[clip['tier']][::-1]))
    return base, mask, data, (cw, ch)


def frame_at(base, mask, data, size, i):
    cw, ch = size; out = base.copy()
    for clip, x, y, fr, col in data:
        n = len(fr); k = i % n; f = fr[k].copy()
        cv2.rectangle(f, (0, ch - 5), (cw, ch), (30, 34, 40), -1)
        cv2.rectangle(f, (0, ch - 5), (int(cw * (k + 1) / n), ch), col, -1)
        np.copyto(out[y:y + ch, x:x + cw], f, where=mask)
    return out


def main():
    clips = json.load(open('clips.json')); os.makedirs('out', exist_ok=True)
    names = {1: 'camera-z-sheet-1-travel-moves', 2: 'camera-z-sheet-2-angles-focus-ending', 3: 'camera-z-sheet-3-transitions'}
    which = [int(a) for a in sys.argv[1:]] or [1, 2, 3]
    for s in which:
        base, mask, data, size = build(s, clips)
        cv2.imwrite(f'out/{names[s]}-still.jpg', frame_at(base, mask, data, size, 45), [cv2.IMWRITE_JPEG_QUALITY, 90])
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                              '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', f'out/{names[s]}.mp4'], stdin=subprocess.PIPE)
        for i in range(FPS * SECONDS): p.stdin.write(frame_at(base, mask, data, size, i).tobytes())
        p.stdin.close(); p.wait(); print('wrote', names[s], flush=True)


main()
