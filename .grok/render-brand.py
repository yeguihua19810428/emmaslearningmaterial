#!/usr/bin/env python3
"""Storybook share-card art for 词芽草坪. Exact 1200×630 and 1200×264 renders."""

import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

FONT_PATH = "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"

CREAM = (247, 241, 228, 255)
INK = (36, 48, 40, 255)
GREEN = (31, 107, 69, 255)
GREEN_DEEP = (20, 72, 46, 255)
GREEN_MID = (56, 140, 96, 255)
GREEN_FAR = (150, 184, 156, 255)
GREEN_MIST = (186, 206, 180, 255)
GOLD = (226, 163, 34, 255)
GOLD_DEEP = (176, 118, 16, 255)
GOLD_LIGHT = (244, 208, 112, 255)
BERRY = (212, 83, 78, 255)
BERRY_DEEP = (168, 58, 56, 255)
BERRY_LIGHT = (232, 140, 128, 255)
CHEST = (168, 104, 52, 255)
CHEST_DEEP = (108, 64, 30, 255)
CHEST_LIGHT = (206, 150, 88, 255)
FROST = (228, 242, 240, 255)
FROST_DEEP = (146, 190, 198, 255)
FROST_SHADE = (186, 216, 220, 255)
PEA = (126, 184, 92, 255)
PEA_DEEP = (42, 112, 62, 255)
PEA_LIGHT = (196, 224, 150, 255)
SKY_TOP = (247, 241, 228, 255)
SKY_MID = (250, 232, 196, 255)
SKY_HORIZON = (255, 210, 138, 255)
WHITE = (255, 250, 242, 255)


def mix(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(4))


class Scene:
    def __init__(self, w, h, scale=2):
        self.w = w
        self.h = h
        self.s = scale
        self.im = Image.new("RGBA", (w * scale, h * scale), CREAM)

    def px(self, v):
        return v * self.s

    def xy(self, x, y):
        return (x * self.s, y * self.s)

    def box(self, cx, cy, rx, ry):
        s = self.s
        return [ (cx - rx) * s, (cy - ry) * s, (cx + rx) * s, (cy + ry) * s ]

    def D(self):
        return ImageDraw.Draw(self.im)

    def ellipse(self, cx, cy, rx, ry, fill, outline=None, width=0):
        d = self.D()
        w = max(1, int(round(width * self.s))) if outline and width else 0
        d.ellipse(self.box(cx, cy, rx, ry), fill=fill, outline=outline, width=w)

    def rect(self, x0, y0, x1, y1, fill):
        s = self.s
        self.D().rectangle([x0 * s, y0 * s, x1 * s, y1 * s], fill=fill)

    def polygon(self, pts, fill):
        s = self.s
        self.D().polygon([(x * s, y * s) for x, y in pts], fill=fill)

    def line(self, pts, fill, width):
        s = self.s
        self.D().line([(x * s, y * s) for x, y in pts], fill=fill, width=max(1, int(round(width * self.s))), joint="curve")

    def paste_rot(self, sprite, cx, cy, angle):
        rot = sprite.rotate(angle, resample=Image.BICUBIC, expand=True)
        self.im.alpha_composite(
            rot,
            (int(round(cx * self.s - rot.width / 2)), int(round(cy * self.s - rot.height / 2))),
        )


def vertical_gradient(scene, stops):
    """stops: list of (y_logical, color)."""
    h = scene.im.height
    s = scene.s
    px = Image.new("RGBA", (1, h))
    col = []
    for i in range(h):
        y = i / s
        if y <= stops[0][0]:
            col.append(stops[0][1])
            continue
        if y >= stops[-1][0]:
            col.append(stops[-1][1])
            continue
        for (y0, c0), (y1, c1) in zip(stops, stops[1:]):
            if y0 <= y <= y1:
                t = 0 if y1 == y0 else (y - y0) / (y1 - y0)
                col.append(mix(c0, c1, t))
                break
    px.putdata(col)
    scene.im.alpha_composite(px.resize((scene.im.width, h)))


def wave_polygon(w, y_bottom, base, amps):
    pts = [(0, y_bottom)]
    steps = 96
    for i in range(steps + 1):
        x = w * i / steps
        y = base
        for amp, freq, phase in amps:
            y += amp * math.sin((x / w) * freq * math.tau + phase)
        pts.append((x, y))
    pts.append((w, y_bottom))
    return pts


def cloud(scene, cx, cy, scale=1.0, alpha=210):
    blobs = [(-46, 8, 34, 22), (-8, -10, 46, 30), (36, 6, 32, 22), (6, 12, 28, 16)]
    fill = (255, 250, 242, alpha)
    for dx, dy, rx, ry in blobs:
        scene.ellipse(cx + dx * scale, cy + dy * scale, rx * scale, ry * scale, fill)


def sun(scene, cx, cy, r):
    scene.ellipse(cx, cy, r * 1.85, r * 1.85, (255, 214, 140, 70))
    scene.ellipse(cx, cy, r * 1.35, r * 1.35, (255, 206, 110, 90))
    scene.ellipse(cx, cy, r, r, GOLD_LIGHT)
    scene.ellipse(cx, cy, r * 0.78, r * 0.78, GOLD)
    # faceless token-like core, not a character face
    scene.ellipse(cx, cy, r * 0.28, r * 0.28, CREAM)


def petal_sprite(length, width, fill, scale):
    pad = 4
    L = int(length * scale) + pad * 2
    W = int(width * scale) + pad * 2
    im = Image.new("RGBA", (W, L), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.ellipse([pad, pad, W - pad, L - pad], fill=fill)
    return im


def flower_head(scene, cx, cy, radius, petal_len, petal_w, petals, disk, disk_edge, face=True, scale_px=2):
    # darker petals behind
    back = petal_sprite(petal_len * 1.08, petal_w * 1.05, GOLD_DEEP, scene.s)
    front = petal_sprite(petal_len, petal_w, GOLD, scene.s)
    for i in range(petals):
        ang = -90 + i * (360 / petals)
        # pivot: bottom of petal sits near disk edge
        attach = radius * 0.25
        _place_petal(scene, back, cx, cy, ang, attach, petal_len * 1.08)
    for i in range(petals):
        ang = -90 + i * (360 / petals) + (180 / petals)
        _place_petal(scene, front, cx, cy, ang, radius * 0.15, petal_len)
    scene.ellipse(cx, cy, radius, radius, disk, disk_edge, 2.2)
    scene.ellipse(cx - radius * 0.28, cy - radius * 0.32, radius * 0.28, radius * 0.2, (255, 250, 242, 90))
    if face:
        er = max(1.6, radius * 0.12)
        scene.ellipse(cx - radius * 0.32, cy - radius * 0.05, er, er * 1.15, INK)
        scene.ellipse(cx + radius * 0.32, cy - radius * 0.05, er, er * 1.15, INK)
        scene.ellipse(cx - radius * 0.32 + er * 0.3, cy - radius * 0.12, er * 0.35, er * 0.35, CREAM)
        scene.ellipse(cx + radius * 0.32 + er * 0.3, cy - radius * 0.12, er * 0.35, er * 0.35, CREAM)
        # tiny smile
        s = scene.s
        d = scene.D()
        d.arc(
            scene.box(cx, cy + radius * 0.18, radius * 0.34, radius * 0.26),
            20, 160, fill=INK, width=max(2, int(2.2 * s)),
        )


def _place_petal(scene, sprite, cx, cy, angle_deg, attach, length):
    """Put petal so its root is `attach` px out from center, tip outward. angle  -90 is up."""
    rad = math.radians(angle_deg)
    # sprite points up (tip at top). We rotate so tip goes toward angle.
    # PIL rotate is counter-clockwise for positive angles; sprite tip is up.
    # Desired direction angle_deg where -90 is up, 0 is right.
    # A sprite pointing up already matches -90. Rotation CCW by (angle - (-90))? 
    # If angle=-90 (up), rotation 0. If angle=0 (right), we need to rotate the up-petal
    # clockwise 90, which is PIL angle -90? PIL positive is CCW, so clockwise 90 = -90.
    # delta from up: angle_deg - (-90) = angle_deg + 90. Clockwise that amount = negative PIL.
    pil_angle = -(angle_deg + 90)
    # root offset along the angle
    ox = math.cos(rad) * attach
    oy = math.sin(rad) * attach
    # sprite's root is at bottom-center. paste_rot centers the sprite, so shift
    # the center backward from the root by half length, opposite the tip direction.
    half = length * 0.5
    tipx = math.cos(rad)
    tipy = math.sin(rad)
    # center of sprite sits half a length outward from the root
    scx = cx + ox + tipx * half
    scy = cy + oy + tipy * half
    scene.paste_rot(sprite, scx, scy, pil_angle)


def leaf(scene, cx, cy, length, width, angle, fill, outline):
    spr = Image.new("RGBA", (int((width + 8) * scene.s), int((length + 8) * scene.s)), (0, 0, 0, 0))
    d = ImageDraw.Draw(spr)
    pad = 3 * scene.s
    d.ellipse([pad, pad, spr.width - pad, spr.height - pad], fill=fill, outline=outline, width=max(1, int(1.6 * scene.s)))
    # vein
    d.line([(spr.width / 2, pad + 4), (spr.width / 2, spr.height - pad - 4)], fill=outline, width=max(1, int(1.4 * scene.s)))
    scene.paste_rot(spr, cx, cy, angle)


def sunflower_sprout(scene, x, ground, scale=1.0):
    stem_h = 92 * scale
    stem_w = 7 * scale
    head_y = ground - stem_h
    # seed leaves low, marking it as a sprout rather than a full stalk
    leaf(scene, x - 16 * scale, ground - 28 * scale, 34 * scale, 14 * scale, 58, GREEN, GREEN_DEEP)
    leaf(scene, x + 18 * scale, ground - 22 * scale, 30 * scale, 13 * scale, -50, GREEN_MID, GREEN_DEEP)
    scene.line([(x, ground), (x, head_y + 8 * scale)], GREEN_DEEP, stem_w)
    scene.line([(x - stem_w * 0.15, ground), (x - stem_w * 0.15, head_y + 10 * scale)], GREEN, stem_w * 0.55)
    flower_head(
        scene, x, head_y, 20 * scale, 30 * scale, 13 * scale, 11,
        BERRY, BERRY_DEEP, face=True,
    )


def pea_pod(scene, x, ground, scale=1.0):
    h = 86 * scale
    w = 34 * scale
    top = ground - h
    cy = top + h / 2
    scene.ellipse(x, cy, w / 2 + 3 * scale, h / 2 + 2 * scale, PEA_DEEP)
    scene.ellipse(x, cy, w / 2, h / 2, PEA, PEA_DEEP, 2)
    # peas showing through a soft seam, not a shooter mouth
    for i, t in enumerate((-0.22, 0.05, 0.32)):
        py = cy + t * h
        scene.ellipse(x, py, 8.5 * scale, 8.2 * scale, PEA_LIGHT, PEA_DEEP, 1.4)
    scene.ellipse(x - 6 * scale, cy - 8 * scale, 5 * scale, 16 * scale, (255, 255, 255, 40))
    leaf(scene, x + 2 * scale, top + 6 * scale, 26 * scale, 12 * scale, -18, GREEN, GREEN_DEEP)
    # face on the pod
    ey = cy - 6 * scale
    scene.ellipse(x - 7 * scale, ey, 2.1 * scale, 2.4 * scale, INK)
    scene.ellipse(x + 7 * scale, ey, 2.1 * scale, 2.4 * scale, INK)
    scene.D().arc(
        scene.box(x, ey + 8 * scale, 7 * scale, 5 * scale),
        15, 165, fill=INK, width=max(2, int(2 * scene.s)),
    )


def chestnut_burr(scene, x, y, r, face=False):
    # spikes first
    spikes = 11
    for i in range(spikes):
        ang = -math.pi / 2 + i * (math.tau / spikes)
        tipx = x + math.cos(ang) * (r + 9)
        tipy = y + math.sin(ang) * (r + 9)
        left = ang + 0.22
        right = ang - 0.22
        bx1 = x + math.cos(left) * (r * 0.82)
        by1 = y + math.sin(left) * (r * 0.82)
        bx2 = x + math.cos(right) * (r * 0.82)
        by2 = y + math.sin(right) * (r * 0.82)
        scene.polygon([(tipx, tipy), (bx1, by1), (bx2, by2)], CHEST_DEEP)
    scene.ellipse(x, y, r, r * 0.92, CHEST, CHEST_DEEP, 2)
    scene.ellipse(x - r * 0.28, y - r * 0.3, r * 0.28, r * 0.18, CHEST_LIGHT)
    if face:
        scene.ellipse(x - r * 0.28, y - r * 0.02, r * 0.1, r * 0.12, INK)
        scene.ellipse(x + r * 0.28, y - r * 0.02, r * 0.1, r * 0.12, INK)
        scene.D().arc(scene.box(x, y + r * 0.22, r * 0.28, r * 0.18), 20, 160, fill=INK, width=max(2, int(1.8 * scene.s)))


def chestnut_wall(scene, x, ground, scale=1.0):
    r = 20 * scale
    y = ground - r * 0.85
    chestnut_burr(scene, x - 26 * scale, y + 4 * scale, r * 0.92, face=False)
    chestnut_burr(scene, x + 26 * scale, y + 6 * scale, r * 0.88, face=False)
    chestnut_burr(scene, x, y - 8 * scale, r * 1.05, face=True)


def frost_bell(scene, x, ground, scale=1.0):
    # curved stem
    pts = []
    for i in range(18):
        t = i / 17
        px = x - 18 * scale * math.sin(t * math.pi)
        py = ground - t * 108 * scale
        pts.append((px, py))
    scene.line(pts, GREEN_DEEP, 4.2 * scale)
    scene.line(pts, GREEN, 2.2 * scale)
    hx, hy = pts[-1]
    # hanging bell
    bell_cy = hy + 22 * scale
    scene.polygon(
        [
            (hx - 16 * scale, hy + 6 * scale),
            (hx + 16 * scale, hy + 6 * scale),
            (hx + 10 * scale, hy + 28 * scale),
            (hx, hy + 36 * scale),
            (hx - 10 * scale, hy + 28 * scale),
        ],
        FROST,
    )
    scene.ellipse(hx, hy + 8 * scale, 16 * scale, 8 * scale, FROST, FROST_DEEP, 1.6)
    scene.ellipse(hx + 5 * scale, hy + 18 * scale, 6 * scale, 10 * scale, FROST_SHADE)
    scene.ellipse(hx, hy + 30 * scale, 3.2 * scale, 4.2 * scale, GOLD)
    # frost specks
    for dx, dy, rr in ((-20, 14, 2.1), (18, 22, 1.6), (-8, 40, 1.8), (14, 4, 1.5), (24, 34, 1.4)):
        scene.ellipse(hx + dx * scale, hy + dy * scale, rr * scale, rr * scale, WHITE)
    leaf(scene, hx - 16 * scale, hy - 2 * scale, 22 * scale, 9 * scale, 40, GREEN, GREEN_DEEP)


def berry(scene, x, ground, scale=1.0):
    r = 26 * scale
    cy = ground - r * 0.92
    scene.ellipse(x, cy, r, r * 0.96, BERRY, BERRY_DEEP, 2)
    scene.ellipse(x - r * 0.32, cy - r * 0.34, r * 0.28, r * 0.2, (255, 236, 228, 120))
    # leafy crown, not a fuse
    leaf(scene, x - 8 * scale, cy - r * 0.82, 20 * scale, 9 * scale, 28, GREEN, GREEN_DEEP)
    leaf(scene, x + 8 * scale, cy - r * 0.86, 20 * scale, 9 * scale, -24, GREEN_MID, GREEN_DEEP)
    leaf(scene, x, cy - r * 0.98, 16 * scale, 8 * scale, 0, GREEN, GREEN_DEEP)
    scene.ellipse(x - 7 * scale, cy - 1 * scale, 2.2 * scale, 2.5 * scale, INK)
    scene.ellipse(x + 7 * scale, cy - 1 * scale, 2.2 * scale, 2.5 * scale, INK)
    scene.D().arc(scene.box(x, cy + 7 * scale, 8 * scale, 5.5 * scale), 18, 162, fill=INK, width=max(2, int(2 * scene.s)))


def ink_bug(scene, x, ground, scale=1.0, flip=False):
    s = 1 if not flip else -1
    body_w, body_h = 18 * scale, 13 * scale
    cy = ground - body_h * 0.85
    # ink droplets
    for dx, dy, rr in ((-16, -6, 2.4), (-22, 2, 1.5), (14, -10, 1.8), (-10, -14, 1.3)):
        scene.ellipse(x + s * dx * scale, cy + dy * scale, rr * scale, rr * scale, INK)
    # legs
    for i, dx in enumerate((-8, 0, 8)):
        scene.line(
            [(x + dx * scale, cy + 4 * scale), (x + (dx - 6) * scale, ground - 1 * scale)],
            INK, 1.7 * scale,
        )
        scene.line(
            [(x + dx * scale, cy + 4 * scale), (x + (dx + 7) * scale, ground - 1 * scale)],
            INK, 1.7 * scale,
        )
    scene.ellipse(x, cy, body_w, body_h, INK)
    scene.ellipse(x, cy + 3 * scale, body_w * 0.62, body_h * 0.48, CREAM)
    # head
    scene.ellipse(x + s * body_w * 0.72, cy - 2 * scale, 8 * scale, 7.4 * scale, INK)
    scene.ellipse(x + s * (body_w * 0.62), cy - 4 * scale, 1.8 * scale, 2.1 * scale, CREAM)
    scene.ellipse(x + s * (body_w * 0.95), cy - 4 * scale, 1.8 * scale, 2.1 * scale, CREAM)
    scene.ellipse(x + s * (body_w * 0.68), cy - 4.6 * scale, 0.7 * scale, 0.7 * scale, INK)
    scene.ellipse(x + s * (body_w * 1.01), cy - 4.6 * scale, 0.7 * scale, 0.7 * scale, INK)
    # antennae
    ax = x + s * body_w * 0.9
    ay = cy - 7 * scale
    scene.line([(ax, ay), (ax + s * 10 * scale, ay - 12 * scale)], INK, 1.5 * scale)
    scene.line([(ax + s * 4 * scale, ay), (ax + s * 14 * scale, ay - 8 * scale)], INK, 1.5 * scale)
    scene.ellipse(ax + s * 10 * scale, ay - 12 * scale, 1.5 * scale, 1.5 * scale, INK)
    scene.ellipse(ax + s * 14 * scale, ay - 8 * scale, 1.5 * scale, 1.5 * scale, INK)


def sun_token(scene, x, y, r):
    for i in range(8):
        ang = i * (math.tau / 8) + 0.2
        x0 = x + math.cos(ang) * (r * 0.85)
        y0 = y + math.sin(ang) * (r * 0.85)
        x1 = x + math.cos(ang) * (r * 1.45)
        y1 = y + math.sin(ang) * (r * 1.45)
        scene.line([(x0, y0), (x1, y1)], GOLD_DEEP, max(2.2, r * 0.22))
    scene.ellipse(x, y, r, r, GOLD, GOLD_DEEP, 1.6)
    scene.ellipse(x, y, r * 0.62, r * 0.62, GOLD_LIGHT)
    scene.ellipse(x - r * 0.18, y - r * 0.2, r * 0.16, r * 0.12, (255, 250, 242, 140))


def grass_tuft(scene, x, ground, h, lean=0):
    scene.line([(x, ground), (x + lean, ground - h)], GREEN_DEEP, 2.0)
    scene.line([(x + 4, ground), (x + 4 + lean * 0.4, ground - h * 0.75)], GREEN, 1.6)
    scene.line([(x - 4, ground), (x - 5 + lean * 0.2, ground - h * 0.6)], GREEN_MID, 1.6)


def font_at(size, scale):
    return ImageFont.truetype(FONT_PATH, int(round(size * scale)), index=0)


def tracked_metrics(draw, text, font, tracking):
    width = 0
    height = 0
    top_pad = 0
    for i, ch in enumerate(text):
        bb = draw.textbbox((0, 0), ch, font=font)
        width += bb[2] - bb[0]
        height = max(height, bb[3] - bb[1])
        top_pad = max(top_pad, bb[1])  # unused, kept for debugging
        if i < len(text) - 1:
            width += tracking
    return width, height


def draw_tracked(draw, text, font, x, y_top, fill, tracking):
    cursor = x
    for i, ch in enumerate(text):
        bb = draw.textbbox((0, 0), ch, font=font)
        draw.text((cursor - bb[0], y_top - bb[1]), ch, font=font, fill=fill)
        cursor += (bb[2] - bb[0]) + (tracking if i < len(text) - 1 else 0)
    return cursor


def title_block(scene, text, sub, cx, y, title_size, sub_size, tracking, align="center", left=None):
    """Draw 词芽草坪 + 七下英语. Returns visual bbox in logical px (l, t, r, b)."""
    s = scene.s
    font = font_at(title_size, s)
    subfont = font_at(sub_size, s)
    dummy = ImageDraw.Draw(scene.im)
    tr = tracking * s
    tw, th = tracked_metrics(dummy, text, font, tr)
    sw, sh = tracked_metrics(dummy, sub, subfont, tr * 0.45)
    if align == "center":
        tx = cx - tw / s / 2
    else:
        tx = left
    # shadow then fill, in image pixels via a shifted logical draw
    # We draw directly in image space by temporarily using the raw image draw.
    y_img = y * s
    x_img = tx * s

    def paint(dx, dy, fill, fnt, string, origin_x, track):
        draw_tracked(dummy, string, fnt, origin_x + dx, y_img + dy, fill, track)

    # gold offset shadow
    paint(3.5 * s, 4.5 * s, GOLD_DEEP, font, text, x_img, tr)
    paint(0, 0, INK, font, text, x_img, tr)
    sub_y = y + th / s + 16
    if align == "center":
        sx = cx - sw / s / 2
    else:
        sx = left
    # gold rule
    rule_y = y + th / s + 7
    rule_w = max(sw / s, 72)
    scene.line([( (sx + sw / s / 2) - rule_w / 2, rule_y), ( (sx + sw / s / 2) - 8, rule_y)], GOLD, 2.4)
    scene.line([( (sx + sw / s / 2) + 8, rule_y), ( (sx + sw / s / 2) + rule_w / 2, rule_y)], GOLD, 2.4)
    scene.polygon(
        [
            (sx + sw / s / 2, rule_y - 4.5),
            (sx + sw / s / 2 + 4.5, rule_y),
            (sx + sw / s / 2, rule_y + 4.5),
            (sx + sw / s / 2 - 4.5, rule_y),
        ],
        GOLD,
    )
    draw_tracked(dummy, sub, subfont, sx * s, sub_y * s, GREEN_DEEP, tr * 0.45)
    l = min(tx, sx)
    r = max(tx + tw / s, sx + sw / s)
    b = sub_y + sh / s
    return (l, y, r, b)


def meadow_backdrop(scene, horizon):
    vertical_gradient(scene, [(0, SKY_TOP), (horizon * 0.55, SKY_MID), (horizon, SKY_HORIZON)])
    scene.polygon(wave_polygon(scene.w, scene.h + 10, horizon + 36, [(16, 1.2, 0.4), (8, 2.4, 1.2)]), GREEN_MIST)
    scene.polygon(wave_polygon(scene.w, scene.h + 10, horizon + 78, [(20, 1.0, 0.2), (7, 3.0, 2.0)]), GREEN_FAR)
    # front lawn
    scene.rect(0, horizon + 118, scene.w, scene.h, GREEN)
    # scalloped edge
    y = horizon + 118
    step = 34
    x = -10
    while x < scene.w + 20:
        scene.ellipse(x, y, 26, 20, GREEN)
        x += step
    # deeper foreground
    scene.rect(0, horizon + 168, scene.w, scene.h, GREEN_DEEP)
    y2 = horizon + 168
    x = 8
    while x < scene.w + 20:
        scene.ellipse(x, y2, 30, 18, GREEN_DEEP)
        x += 40
    # lighter lawn patches, organic, not stripes
    scene.ellipse(scene.w * 0.22, horizon + 200, 90, 22, GREEN)
    scene.ellipse(scene.w * 0.72, horizon + 214, 120, 26, (40, 122, 80, 255))


def sprinkle_tufts(scene, ground, xs):
    for x, h, lean in xs:
        grass_tuft(scene, x, ground, h, lean)


def finish(scene, path):
    rgb = scene.im.convert("RGB")
    # whisper of paper grain so flat gouache doesn't band
    grain = Image.effect_noise(rgb.size, 10).convert("L")
    paper = Image.merge("RGB", (grain, grain, grain))
    rgb = Image.blend(rgb, paper, 0.035)
    if scene.s != 1:
        rgb = rgb.resize((scene.w, scene.h), Image.Resampling.LANCZOS)
    rgb.save(path, "PNG")
    return path


def render_og(path):
    W, H = 1200, 630
    sc = Scene(W, H, 2)
    meadow_backdrop(sc, horizon=300)
    sun(sc, 1035, 108, 54)
    cloud(sc, 150, 78, 1.05, 220)
    cloud(sc, 310, 48, 0.72, 200)
    cloud(sc, 900, 156, 0.85, 180)
    cloud(sc, 1120, 64, 0.66, 210)
    # distant shrubs
    for x, y, rx in ((180, 352, 28), (260, 364, 18), (860, 358, 26), (960, 370, 16)):
        sc.ellipse(x, y, rx, rx * 0.62, GREEN_FAR)
    sprinkle_tufts(sc, 575, [(70, 18, -2), (108, 26, 3), (980, 22, -3), (1130, 16, 2), (640, 14, 1)])

    # characters, left to right, feet on the lawn
    sunflower_sprout(sc, 150, 586, 1.12)
    pea_pod(sc, 330, 582, 1.05)
    ink_bug(sc, 455, 590, 0.85, flip=False)
    chestnut_wall(sc, 560, 590, 1.0)
    sun_token(sc, 250, 360, 14)
    frost_bell(sc, 760, 588, 0.98)
    sun_token(sc, 690, 392, 11)
    berry(sc, 960, 584, 1.05)
    ink_bug(sc, 1100, 596, 0.78, flip=True)
    sun_token(sc, 1048, 330, 13)
    grass_tuft(sc, 400, 598, 20, 2)
    grass_tuft(sc, 860, 600, 18, -2)
    grass_tuft(sc, 1180, 592, 16, 1)

    bbox = title_block(
        sc, "词芽草坪", "七下英语",
        cx=600, y=74,
        title_size=168, sub_size=42, tracking=12,
        align="center",
    )
    finish(sc, path)
    return bbox


def render_banner(path):
    W, H = 1200, 264
    sc = Scene(W, H, 2)
    # compressed meadow: horizon high enough that characters sit low
    vertical_gradient(sc, [(0, SKY_TOP), (70, SKY_MID), (130, SKY_HORIZON)])
    sc.polygon(wave_polygon(W, H + 4, 128, [(8, 1.3, 0.5), (4, 2.6, 1.1)]), GREEN_MIST)
    sc.polygon(wave_polygon(W, H + 4, 156, [(10, 1.1, 0.3)]), GREEN_FAR)
    sc.rect(0, 176, W, H, GREEN)
    x = -8
    while x < W + 20:
        sc.ellipse(x, 176, 22, 14, GREEN)
        x += 30
    sc.rect(0, 214, W, H, GREEN_DEEP)
    x = 10
    while x < W + 20:
        sc.ellipse(x, 214, 26, 12, GREEN_DEEP)
        x += 36
    sun(sc, 1110, 52, 28)
    cloud(sc, 980, 36, 0.55, 200)
    cloud(sc, 70, 40, 0.48, 180)

    # cast lives in the right half; left under the lockup stays open meadow
    sunflower_sprout(sc, 690, 250, 0.62)
    pea_pod(sc, 800, 248, 0.58)
    chestnut_wall(sc, 900, 252, 0.55)
    frost_bell(sc, 1005, 250, 0.52)
    berry(sc, 1115, 248, 0.55)
    ink_bug(sc, 760, 254, 0.48, flip=False)
    sun_token(sc, 640, 168, 9)
    sun_token(sc, 860, 150, 8)
    grass_tuft(sc, 600, 256, 12, 1)
    grass_tuft(sc, 520, 250, 10, -1)
    grass_tuft(sc, 1165, 252, 11, 2)

    bbox = title_block(
        sc, "词芽草坪", "七下英语",
        cx=0, y=24,
        title_size=78, sub_size=26, tracking=5,
        align="left", left=58,
    )
    finish(sc, path)
    return bbox


if __name__ == "__main__":
    og_box = render_og("/workspace/.grok/og-render.png")
    ban_box = render_banner("/workspace/.grok/banner-render.png")
    print("og_bbox", tuple(round(v, 1) for v in og_box))
    print("banner_bbox", tuple(round(v, 1) for v in ban_box))
