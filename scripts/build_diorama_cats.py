#!/usr/bin/env python3
"""
Builds CatBoard's voxel assets directly from PixelArtSkill's real cat-voxel-data.js.

Source of truth (verbatim):
  c:/github/PixelArt/assets/voxels/cat-voxel-data.js
    - BODY_SLICES  (32x32x16): head y=17..25, torso y=9..16, rump y=8, tail y=3..7
    - BELLY_SLICES (32x32x9):  belly-roll posture
    - PAW_SLICES   (4x4x2):    independent articulated paw sub-stack
    - HATS:                    witch (16x16x9), crown (12x12x6), beret (14x14x5), flower (10x10x3)

Outputs:
  - c:/github/CatBoard/cat-voxels.js (compact RLE window.__CATBOARD_VOXELS__)
  - diorama_cats_catalog.png in artifact dir (exact turn=-45°, squash=0.75, single 1px #3B2219 outline)
"""
from __future__ import annotations

import json
import math
from pathlib import Path
from typing import Dict, List, Sequence, Tuple

from PIL import Image, ImageDraw, ImageFont

PIXELART_DATA_JS = Path(r"c:\github\PixelArt\assets\voxels\cat-voxel-data.js")
REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_JS = REPO_ROOT / "cat-voxels.js"
ARTIFACT_DIR = Path(
    r"C:\Users\Ruishalm\.gemini\antigravity\brain\a8aac387-99ef-4b81-877f-1eb417c11938"
)

TILE = 20
MARGIN = 6
OUTLINE_HEX = "#3B2219"
OUTLINE_RGBA = (59, 34, 25, 255)
SQUASH = 0.75
TURN = -math.pi * 0.25  # Official PixelArtSkill diorama camera angle (-45 deg)

# Palettes matching 01-cat-viewer.js verbatim
CAT_PAL = [
    None,
    "#FDFBF7",  # 1: white fur
    "#DE864A",  # 2: orange patch
    "#3B2219",  # 3: eyes / nose / mouth
    "#F2A2AB",  # 4: pink (ears / nose / paw pads / anime *)
    "#FFFFFF",  # 5: eye sparkle
    "#B85820",  # 6: dark orange / ear tips / whiskers
    "#E5E0D8",  # 7: soft shadow
]

HAT_PALS = {
    "witch":  [None, "#221533", "#E5A93C", "#38244F"],
    "crown":  [None, "#F4B846", "#FFD166", "#E63946"],
    "beret":  [None, "#5E1428", "#B82D52", "#3D0C1A"],
    "flower": [None, "#FFB7C5", "#FFD166"],
}


def load_pixelart_voxels() -> dict:
    raw = PIXELART_DATA_JS.read_text(encoding="utf-8")
    prefix = "window.__CAT_VOXEL_DATA__ = "
    if prefix not in raw:
        raise RuntimeError(f"Unexpected format in {PIXELART_DATA_JS}")
    body = raw.split(prefix, 1)[1].strip().rstrip(";")
    return json.loads(body)


def str_slices_to_grid(slices: List[List[str]]) -> List[List[List[int]]]:
    return [[[int(ch) for ch in row] for row in s] for s in slices]


def make_empty_grid(w: int, h: int, d: int) -> List[List[List[int]]]:
    return [[[0 for _ in range(w)] for _ in range(h)] for _ in range(d)]


def encode_rle_slices(grid: List[List[List[int]]]) -> List[str]:
    """Encode slices[z][y][x] row-major as '[count]<a..h>' (a=0..h=7)."""
    chars = "abcdefgh"
    out: List[str] = []
    for s in grid:
        flat: List[int] = []
        for row in s:
            flat.extend(row)
        parts: List[str] = []
        cur = flat[0]
        cnt = 1
        for v in flat[1:]:
            if v == cur:
                cnt += 1
            else:
                parts.append(f"{cnt}{chars[cur]}" if cnt > 1 else chars[cur])
                cur = v
                cnt = 1
        parts.append(f"{cnt}{chars[cur]}" if cnt > 1 else chars[cur])
        out.append("".join(parts))
    return out


def torso_profile(body: List[List[List[int]]]) -> Dict[int, List[Tuple[int, int]]]:
    """Exact cross-section of BODY_SLICES at y=12 relative to x=15.5."""
    prof: Dict[int, List[Tuple[int, int]]] = {}
    for z in range(len(body)):
        row = body[z][12]
        items = [(x, row[x]) for x in range(32) if row[x] != 0]
        if items:
            prof[z] = items
    return prof


def build_long_cat(body: List[List[List[int]]], extra_tiles: int) -> List[List[List[int]]]:
    """Extends BODY_SLICES verbatim: keeps y=3..8 tail/rump & y=16..25 head/ears intact."""
    shift = extra_tiles * TILE
    w, h, d = 32, 32 + shift, len(body)
    out = make_empty_grid(w, h, d)
    prof = torso_profile(body)

    # 1. Verbatim tail & rump (y = 3..8)
    for z in range(d):
        for y in range(0, 9):
            for x in range(w):
                out[z][y][x] = body[z][y][x]

    # 2. Seamless extended torso with exact BODY_SLICES cross-section + organic coat spots
    for y in range(9, 16 + shift):
        t_pos = y - 9
        for z, items in prof.items():
            for x, base_v in items:
                val = base_v
                # Subtle organic calico patch rhythm along the elongated back (keeps Rui's look)
                if extra_tiles >= 1:
                    if 16 <= t_pos <= 25 and x >= 15 and z >= 4:
                        val = 2
                    elif extra_tiles >= 2 and 34 <= t_pos <= 44 and x <= 17 and z >= 4:
                        val = 2
                    elif extra_tiles >= 3 and 52 <= t_pos <= 62 and x >= 14 and z >= 4:
                        val = 2
                out[z][y][x] = val

    # 3. Verbatim neck, head, ears, eyes, sparkles, nose & whiskers (y = 16..25)
    for z in range(d):
        for y in range(16, 32):
            ny = y + shift
            if ny < h:
                for x in range(w):
                    out[z][ny][x] = body[z][y][x]

    return out


def stamp_torso_along_path(
    out: List[List[List[int]]],
    prof: Dict[int, List[Tuple[int, int]]],
    points: Sequence[Tuple[float, float]],
    patch_fn=None,
) -> None:
    """Stamps exact BODY_SLICES cross-section (width 12, z=2..8) along a 2D polyline."""
    w, h, d = len(out[0][0]), len(out[0]), len(out)
    # Build rounded disk profile per Z from prof (half-width matches exact BODY_SLICES rows)
    z_radii: Dict[int, float] = {}
    for z, items in prof.items():
        xs = [x for x, _ in items]
        z_radii[z] = (max(xs) - min(xs)) / 2.0 + 0.35

    samples: List[Tuple[float, float, float, float]] = []
    for i in range(len(points) - 1):
        x0, y0 = points[i]
        x1, y1 = points[i + 1]
        dist = math.hypot(x1 - x0, y1 - y0)
        steps = max(2, int(math.ceil(dist * 2.0)))
        dx = (x1 - x0) / max(dist, 0.001)
        dy = (y1 - y0) / max(dist, 0.001)
        for s in range(steps + 1):
            t = s / steps
            samples.append((x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, dx, dy))

    for px, py, dx, dy in samples:
        # Left normal (facing direction +t): (-dy, dx) matching BODY_SLICES side split
        nx, ny = -dy, dx
        for z, rad in z_radii.items():
            if z >= d:
                continue
            r_int = int(math.ceil(rad))
            for oy in range(-r_int, r_int + 1):
                for ox in range(-r_int, r_int + 1):
                    if ox * ox + oy * oy <= rad * rad:
                        ix = int(round(px + ox))
                        iy = int(round(py + oy))
                        if not (0 <= ix < w and 0 <= iy < h):
                            continue
                        # Side coordinate for Rui's half-and-half coat look
                        side = ox * nx + oy * ny
                        col = 2 if (z >= 4 and side > 0.25) else 1
                        if patch_fn and z >= 4 and patch_fn(ix, iy, z):
                            col = 2
                        out[z][iy][ix] = col


def stamp_rotated_region(
    out: List[List[List[int]]],
    src: List[List[List[int]]],
    y_range: Tuple[int, int],
    src_pivot: Tuple[float, float],
    dst_pivot: Tuple[float, float],
    rot_ccw_steps: int,
) -> None:
    """
    Copies a verbatim sub-region of BODY_SLICES rotated by 90° * rot_ccw_steps.
    In screen coords (+x right, +y down):
      step 0: (dx, dy) -> ( dx,  dy)  [+Y stays +Y]
      step 1: (dx, dy) -> ( dy, -dx)  [+Y maps to +X]
      step 2: (dx, dy) -> (-dx, -dy)  [+Y maps to -Y]
      step 3: (dx, dy) -> (-dy,  dx)  [+Y maps to -X]
    """
    w, h, d = len(out[0][0]), len(out[0]), len(out)
    sx0, sy0 = src_pivot
    dx0, dy0 = dst_pivot
    y0, y1 = y_range
    steps = rot_ccw_steps % 4
    for z in range(min(d, len(src))):
        for y in range(y0, y1 + 1):
            for x in range(32):
                v = src[z][y][x]
                if not v:
                    continue
                rx = x - sx0
                ry = y - sy0
                if steps == 1:
                    rx, ry = ry, -rx
                elif steps == 2:
                    rx, ry = -rx, -ry
                elif steps == 3:
                    rx, ry = -ry, rx
                tx = int(round(dx0 + rx))
                ty = int(round(dy0 + ry))
                if 0 <= tx < w and 0 <= ty < h:
                    out[z][ty][tx] = v


def build_corner_cat(body: List[List[List[int]]]) -> List[List[List[int]]]:
    """
    cantinho [[0,0],[1,0],[0,1]]: 52x52x16
    Cell centers: [0,0]=(16,16), [1,0]=(36,16), [0,1]=(16,36).
    Verbatim head at [0,1] facing +Y (down-right straight toward camera!),
    verbatim tail at [1,0] pointing +X (up-right).
    """
    w, h, d = 52, 52, len(body)
    out = make_empty_grid(w, h, d)
    prof = torso_profile(body)

    # Rounded L-spine from neck in [0,1] through [0,0] corner to rump in [1,0]
    path = [
        (16.0, 36.0),
        (16.0, 26.0),
        (16.0, 17.5),
        (18.0, 16.0),
        (26.0, 16.0),
        (40.0, 16.0),
    ]
    stamp_torso_along_path(
        out, prof, path,
        patch_fn=lambda x, y, z: (13 <= x <= 23 and 13 <= y <= 24)
    )
    # Verbatim tail+rump rotated 270° CCW (step 3) so tail extends toward +X (up-right)
    stamp_rotated_region(out, body, (3, 8), (15.5, 8.0), (42.0, 16.0), rot_ccw_steps=3)
    # Verbatim neck+head (step 0) facing +Y (down-right, directly toward player!)
    stamp_rotated_region(out, body, (16, 25), (15.5, 16.0), (16.0, 36.0), rot_ccw_steps=0)
    return out


def build_l_cat(body: List[List[List[int]]]) -> List[List[List[int]]]:
    """
    ele [[0,0],[0,1],[0,2],[1,2]]: 52x72x16
    Cell centers: [0,0]=(16,16), [0,1]=(16,36), [0,2]=(16,56), [1,2]=(36,56).
    Verbatim tail at [0,0] pointing -Y, verbatim head at [1,2] facing +X (toward player!).
    """
    w, h, d = 52, 72, len(body)
    out = make_empty_grid(w, h, d)
    prof = torso_profile(body)

    path = [
        (16.0, 11.0),
        (16.0, 26.0),
        (16.0, 44.0),
        (16.0, 54.0),
        (18.5, 56.0),
        (28.0, 56.0),
        (36.0, 56.0),
    ]
    stamp_torso_along_path(
        out, prof, path,
        patch_fn=lambda x, y, z: (10 <= x <= 22 and 24 <= y <= 38) or (16 <= x <= 26 and 52 <= y <= 62)
    )
    # Verbatim tail+rump at [0,0] (step 0: tail points -Y)
    stamp_rotated_region(out, body, (3, 8), (15.5, 8.0), (16.0, 9.0), rot_ccw_steps=0)
    # Verbatim head at [1,2] facing +X (step 1)
    stamp_rotated_region(out, body, (16, 25), (15.5, 16.0), (36.0, 56.0), rot_ccw_steps=1)
    return out


def build_quad2_cat(body: List[List[List[int]]]) -> List[List[List[int]]]:
    """
    quad2 (2x2): 52x52x16
    One adorable chubby loaf derived directly from BODY_SLICES:
    plump rounded body filling all 4 cells, verbatim BODY_SLICES head (with wider soft cheeks)
    facing +Y, and curled striped tail tucked neatly behind.
    """
    w, h, d = 52, 52, len(body)
    out = make_empty_grid(w, h, d)

    # Plump cozy loaf body filling the 2x2 cushion (z=2..9)
    cx, cy, cz = 26.0, 25.0, 5.2
    rx, ry, rz = 16.5, 15.0, 4.4
    for z in range(2, 10):
        dz = (z - cz) / rz
        for y in range(7, 43):
            dy = (y - cy) / ry
            for x in range(7, 45):
                dx = (x - cx) / rx
                if dx * dx + dy * dy + dz * dz <= 1.0:
                    # Rui's signature calico split & back patches
                    col = 1
                    if z >= 4 and (x < 24 and y < 31):
                        col = 2
                    elif z >= 5 and ((x - 34) ** 2 + (y - 18) ** 2 <= 42):
                        col = 2
                    out[z][y][x] = col

    # Flatten cozy base footprint at z=2..3 so loaf rests firmly on cushions
    for z in (2, 3):
        for y in range(9, 41):
            for x in range(9, 43):
                if ((x - 26.0) / 15.2) ** 2 + ((y - 25.5) / 13.8) ** 2 <= 1.0:
                    if out[z][y][x] == 0:
                        out[z][y][x] = 1

    # Soft curled tail rising gently along the back-right edge (exact orange/white style)
    tail_pts = [
        (30.0, 12.0, 5.0),
        (34.5, 8.8, 7.2),
        (30.5, 6.2, 9.6),
        (24.0, 6.5, 10.6),
    ]
    for idx in range(len(tail_pts) - 1):
        p0, p1 = tail_pts[idx], tail_pts[idx + 1]
        for s in range(10):
            t = s / 10.0
            px = p0[0] + (p1[0] - p0[0]) * t
            py = p0[1] + (p1[1] - p0[1]) * t
            pz = p0[2] + (p1[2] - p0[2]) * t
            col = 1 if (idx == 2 and t > 0.35) else 2
            for z in range(max(2, int(pz - 1.8)), min(d, int(pz + 2.0))):
                for y in range(max(2, int(py - 1.8)), min(h - 2, int(py + 2.0))):
                    for x in range(max(2, int(px - 1.8)), min(w - 2, int(px + 2.0))):
                        if (x - px) ** 2 + (y - py) ** 2 + (z - pz) ** 2 <= 3.6:
                            out[z][y][x] = col

    # Verbatim BODY_SLICES head (y=16..25) elevated slightly on the front slope, centered at x=26
    # Copy head directly (preserving ears, eyes, sparkles, nose & whiskers 100% intact!)
    stamp_rotated_region(out, body, (16, 25), (15.5, 16.0), (26.0, 35.0), rot_ccw_steps=0)
    # Give a soft white pillow under the chin so head blends seamlessly into the chonky loaf
    for z in range(2, 7):
        for y in range(30, 38):
            for x in range(18, 34):
                if out[z][y][x] == 0 and ((x - 25.5) / 7.2) ** 2 + ((y - 34.0) / 4.2) ** 2 <= 1.0:
                    out[z][y][x] = 1
    # Re-stamp verbatim head front layers (y=17..25) on top so face/eyes/whiskers stay razor crisp
    for z in range(d):
        for y in range(17, 26):
            for x in range(8, 25):
                v = body[z][y][x]
                if v:
                    tx = int(round(26.0 + (x - 15.5)))
                    ty = int(round(35.0 + (y - 16.0)))
                    if 0 <= tx < w and 0 <= ty < h:
                        out[z][ty][tx] = v

    return out


def crop_submodel(
    src: List[List[List[int]]],
    x0: int, x1: int,
    y0: int, y1: int,
    z0: int, z1: int,
) -> List[List[List[int]]]:
    return [
        [[src[z][y][x] for x in range(x0, x1)] for y in range(y0, y1)]
        for z in range(z0, z1)
    ]


def grid_dims(g: List[List[List[int]]]) -> Tuple[int, int, int]:
    return len(g[0][0]), len(g[0]), len(g)


def make_entry(g: List[List[List[int]]]) -> dict:
    w, h, d = grid_dims(g)
    return {"w": w, "h": h, "d": d, "rle": encode_rle_slices(g)}


# ---------------------------------------------------------------------------
# Exact PixelArtSkill Diorama Renderer for visual verification sheet
# ---------------------------------------------------------------------------

def hex_to_rgba(h: str) -> Tuple[int, int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), 255)


def make_sheet(grid: List[List[List[int]]], pal_hex: Sequence[str | None]) -> Tuple[Image.Image, int, int, int]:
    w, h, d = grid_dims(grid)
    sheet = Image.new("RGBA", (w * d, h), (0, 0, 0, 0))
    px = sheet.load()
    pal = [None if c is None else hex_to_rgba(c) for c in pal_hex]
    for z in range(d):
        ox = z * w
        for y in range(h):
            for x in range(w):
                v = grid[z][y][x]
                if v and v < len(pal) and pal[v]:
                    px[ox + x, y] = pal[v]
    return sheet, w, h, d


def project(wx: float, wy: float, wz: float, cx: float, cy: float) -> Tuple[int, int, float]:
    cos_a, sin_a = math.cos(TURN), math.sin(TURN)
    rx = wx * cos_a - wy * sin_a
    ry = wx * sin_a + wy * cos_a
    return round(cx + rx), round(cy + ry * SQUASH - wz), ry


def composite_outline(dst: Image.Image, stack: Image.Image) -> None:
    w, h = stack.size
    outline = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    spx = stack.load()
    opx = outline.load()
    for y in range(h):
        for x in range(w):
            if spx[x, y][3] == 0:
                continue
            for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and 0 <= ny < h:
                    opx[nx, ny] = OUTLINE_RGBA
    dst.alpha_composite(outline)
    dst.alpha_composite(stack)


def draw_stack(
    canvas: Image.Image,
    sheet_info: Tuple[Image.Image, int, int, int],
    wx: float, wy: float, lift_z: float,
    self_angle: float,
    cx: float, cy: float,
    scale: float = 1.0,
) -> None:
    sheet, sw, sh, cnt = sheet_info
    px, py, _ = project(wx, wy, lift_z, cx, cy)
    total_deg = -math.degrees(self_angle + TURN)  # PIL rotates CCW positive
    for z in range(cnt):
        sl = sheet.crop((z * sw, 0, (z + 1) * sw, sh))
        # Rotate at crisp nearest neighbor around center, then squash vertically
        rot = sl.rotate(total_deg, resample=Image.NEAREST, expand=True)
        nw = max(1, round(rot.width * scale))
        nh = max(1, round(rot.height * SQUASH * scale))
        sq = rot.resize((nw, nh), Image.NEAREST)
        sy = round(py - z * scale)
        canvas.alpha_composite(sq, (px - nw // 2, sy - nh // 2))


def draw_iso_pad(draw: ImageDraw.ImageDraw, gx: float, gy: float, cx: float, cy: float, fill: str, border: str) -> None:
    wx0, wy0 = (gx - 0.5) * TILE + 1, (gy - 0.5) * TILE + 1
    wx1, wy1 = (gx + 0.5) * TILE - 1, (gy + 0.5) * TILE - 1
    pts = [
        project(wx0, wy0, 0, cx, cy)[:2],
        project(wx1, wy0, 0, cx, cy)[:2],
        project(wx1, wy1, 0, cx, cy)[:2],
        project(wx0, wy1, 0, cx, cy)[:2],
    ]
    draw.polygon(pts, fill=hex_to_rgba(fill), outline=hex_to_rgba(border))


def render_catalog(models: Dict[str, List[List[List[int]]]]) -> None:
    ARTIFACT_DIR.mkdir(parents=True, exist_ok=True)
    alt_pal = [CAT_PAL[0], CAT_PAL[2], CAT_PAL[1], CAT_PAL[3], CAT_PAL[4], CAT_PAL[5], CAT_PAL[6], CAT_PAL[7]]
    sheets = {k: make_sheet(v, CAT_PAL) for k, v in models.items() if k not in HAT_PALS}
    alt_sheets = {k: make_sheet(v, alt_pal) for k, v in models.items() if k in ("cat2", "cat3")}
    hat_sheets = {k: make_sheet(models[k], HAT_PALS[k]) for k in HAT_PALS}
    paw_s = sheets["paw"]

    def draw_paws_for(stack, coords, wx, wy, lift_z, angle, cx, cy):
        ca, sa = math.cos(angle), math.sin(angle)
        for lx, ly in coords:
            draw_stack(stack, paw_s, wx + lx * ca - ly * sa, wy + lx * sa + ly * ca, lift_z, angle, cx, cy)

    specs = [
        ("um (1×1)",       [(0,0)], [(0, 0, 0, 0, "cat1", False, [(-4,-4),(3,-4),(-4,3),(3,3)])]),
        ("andarilho",      [(0,0)], [(0, 0, 0, 0, "cat1", False, [(-4,-4),(3,-4),(-4,3),(3,3)], "crown")]),
        ("barriguinha",    [(0,0)], [(0, 0, 0.5, 0, "belly", False, [(-4,-4),(3,-4),(-4,2.5),(3,2.5)], None, 7.5)]),
        ("domino (1×2)",   [(0,0),(0,1)], [(0, 10, 0, 0, "cat2", False, [(-4,-11),(3,-11),(-4,13),(3,13)])]),
        ("linha3 (1×3)",   [(0,0),(0,1),(0,2)], [(0, 20, 0, 0, "cat3", False, [(-4,-21),(3,-21),(-4,23),(3,23)])]),
        ("linha4 (1×4)",   [(0,0),(0,1),(0,2),(0,3)], [(0, 30, 0, 0, "cat4", False, [(-4,-31),(3,-31),(-4,33),(3,33)])]),
        ("quad2 (2×2)",    [(0,0),(1,0),(0,1),(1,1)], [(10, 10, 0, 0, "catQuad2", False, [(-11,-8),(11,-8),(-10,12),(10,12)])]),
        ("cantinho (3)",   [(0,0),(1,0),(0,1)], [(10, 10, 0, 0, "catCorner", False, [])]),
        ("ele (L, 4)",     [(0,0),(0,1),(0,2),(1,2)], [(10, 20, 0, 0, "catL", False, [])]),
        ("te (composto)",  [(0,0),(1,0),(2,0),(1,1)], [
            (20, 0, 0, -math.pi/2, "cat3", False, []),
            (20, 10, 2.2, math.pi, "cat2", True, []),
        ]),
        ("zigue (dupla)",  [(1,0),(2,0),(0,1),(1,1)], [
            (30, 0, 0, math.pi/2, "cat2", False, []),
            (10, 20, 0, -math.pi/2, "cat2", True, []),
        ]),
        ("linha5 (comp.)", [(0,0),(1,0),(2,0),(3,0),(4,0)], [
            (20, 0, 0, -math.pi/2, "cat3", False, []),
            (70, 0, 0, -math.pi/2, "cat2", True, []),
        ]),
        ("ele3 (comp.)",   [(0,0),(0,1),(0,2),(1,2),(2,2)], [
            (0, 20, 0, 0, "cat3", False, []),
            (30, 40, 0, -math.pi/2, "cat2", True, []),
        ]),
        ("quad3 (3 gatos)",[(x,y) for y in range(3) for x in range(3)], [
            (20, 0, 0, -math.pi/2, "cat3", False, []),
            (20, 20, 0, math.pi/2, "cat3", True, []),
            (20, 40, 0, -math.pi/2, "cat3", False, []),
        ]),
    ]

    cols = 4
    rows = math.ceil(len(specs) / cols)
    cw, ch = 156, 130
    scale = 2
    sheet_img = Image.new("RGBA", (cols * cw * scale, 52 + rows * ch * scale), hex_to_rgba("#fff6e8"))
    d = ImageDraw.Draw(sheet_img)
    try:
        font = ImageFont.truetype("arialbd.ttf", 14)
        title_font = ImageFont.truetype("arialbd.ttf", 20)
    except OSError:
        font = ImageFont.load_default()
        title_font = font

    d.text((20, 14), "CatBoard — Catálogo Diorama Isométrico (PixelArtSkill turn=-45°, squash=0.75)", fill=OUTLINE_RGBA, font=title_font)

    for idx, (label, cells, actors) in enumerate(specs):
        col = idx % cols
        row = idx // cols
        card = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        cd = ImageDraw.Draw(card)
        cd.rounded_rectangle([3, 3, cw - 4, ch - 4], radius=10, fill=hex_to_rgba("#e8bf88"), outline=OUTLINE_RGBA, width=1)

        # Center cells in card
        avg_gx = sum(gx for gx, _ in cells) / len(cells)
        avg_gy = sum(gy for _, gy in cells) / len(cells)
        ccx, ccy = cw / 2, ch / 2 + 12

        for gx, gy in cells:
            draw_iso_pad(cd, gx - avg_gx, gy - avg_gy, ccx, ccy, "#fdf1dc", "#b8763a")

        stack = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        # Sort actors back-to-front by screen depth
        actor_order = []
        for a in actors:
            ax = a[0] - avg_gx * TILE
            ay = a[1] - avg_gy * TILE
            _, _, dep = project(ax, ay, 0, ccx, ccy)
            actor_order.append((dep, a))
        actor_order.sort(key=lambda t: t[0])

        for _, a in actor_order:
            ax = a[0] - avg_gx * TILE
            ay = a[1] - avg_gy * TILE
            lz = a[2]
            ang = a[3]
            mkey = a[4]
            alt = a[5]
            paws = a[6]
            hat = a[7] if len(a) > 7 else None
            paw_z = a[8] if len(a) > 8 else 0.0
            sh = alt_sheets[mkey] if (alt and mkey in alt_sheets) else sheets[mkey]
            draw_paws_for(stack, paws, ax, ay, lz + paw_z, ang, ccx, ccy)
            draw_stack(stack, sh, ax, ay, lz, ang, ccx, ccy, scale=1.0)
            if hat:
                draw_stack(stack, hat_sheets[hat], ax, ay + 4.5, lz + 13.5, ang, ccx, ccy, scale=1.0)

        composite_outline(card, stack)
        up = card.resize((cw * scale, ch * scale), Image.NEAREST)
        ox = col * cw * scale
        oy = 50 + row * ch * scale
        sheet_img.alpha_composite(up, (ox, oy))
        d.text((ox + 16, oy + 12), label, fill=OUTLINE_RGBA, font=font)

    out_path = ARTIFACT_DIR / "diorama_cats_catalog.png"
    sheet_img.save(out_path)
    print(f"Saved {out_path} ({sheet_img.width}x{sheet_img.height})")


def main() -> None:
    src = load_pixelart_voxels()
    body = str_slices_to_grid(src["BODY_SLICES"])
    belly = str_slices_to_grid(src["BELLY_SLICES"])
    paw = str_slices_to_grid(src["PAW_SLICES"])

    models: Dict[str, List[List[List[int]]]] = {
        "cat1": body,
        "belly": belly,
        "paw": paw,
        "cat2": build_long_cat(body, 1),
        "cat3": build_long_cat(body, 2),
        "cat4": build_long_cat(body, 3),
        "catCorner": build_corner_cat(body),
        "catL": build_l_cat(body),
        "catQuad2": build_quad2_cat(body),
        "headPeek": crop_submodel(body, 8, 25, 17, 26, 2, 16),
        "tailPeek": crop_submodel(body, 13, 19, 3, 9, 4, 10),
    }
    for hkey, hdata in src["HATS"].items():
        models[hkey] = str_slices_to_grid(hdata)

    payload = {
        "tile": TILE,
        "models": {k: make_entry(g) for k, g in models.items() if k not in HAT_PALS},
        "hats": {k: {**make_entry(models[k]), "pal": HAT_PALS[k]} for k in HAT_PALS},
    }

    js_text = (
        "/* Auto-generated by scripts/build_diorama_cats.py from PixelArtSkill/assets/voxels/cat-voxel-data.js */\n"
        "window.__CATBOARD_VOXELS__ = "
        + json.dumps(payload, separators=(",", ":"))
        + ";\n"
    )
    OUT_JS.write_text(js_text, encoding="utf-8")
    print(f"Saved {OUT_JS} ({len(js_text.encode('utf-8'))} bytes)")
    for k, m in payload["models"].items():
        print(f"  {k:10s}: {m['w']}x{m['h']}x{m['d']}")
    render_catalog(models)


if __name__ == "__main__":
    main()
