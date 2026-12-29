#!/usr/bin/env python3
"""
Fast offline exercise media optimizer (Pillow + NumPy):
- Upscales cleanly first (Lanczos + subtle RGB UnsharpMask) for smooth contours
- Removes exterior white background via border flood-fill AND enclosed flat-white holes
- Vectorized 2-pass anti-halo alpha matting & foreground color decontamination
- Crops uniformly across all GIF frames using a shared square bounding box
- Exports animated and static WebP files with 8-bit alpha
"""

from __future__ import annotations

import argparse
from collections import deque
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

TARGET_SIZE = 288
SAMPLE_IDS = ("0001", "0025", "0043", "0314", "0334", "0739")


def remove_white_background(rgba: Image.Image) -> Image.Image:
    arr = np.array(rgba, dtype=np.uint8)
    h, w, _ = arr.shape
    rgb = arr[:, :, :3]
    min_rgb = rgb.min(axis=2)
    max_rgb = rgb.max(axis=2)
    chroma = max_rgb - min_rgb

    # Border flood-fill on flat near-white background
    seed_mask = (min_rgb >= 246) & (chroma <= 12)
    bg_mask = (min_rgb >= 242) & (chroma <= 16)
    visited = np.zeros((h, w), dtype=bool)
    q: deque[tuple[int, int]] = deque()

    for x in range(w):
        if seed_mask[0, x] and not visited[0, x]:
            visited[0, x] = True
            q.append((x, 0))
        if seed_mask[h - 1, x] and not visited[h - 1, x]:
            visited[h - 1, x] = True
            q.append((x, h - 1))
    for y in range(h):
        if seed_mask[y, 0] and not visited[y, 0]:
            visited[y, 0] = True
            q.append((0, y))
        if seed_mask[y, w - 1] and not visited[y, w - 1]:
            visited[y, w - 1] = True
            q.append((w - 1, y))

    while q:
        cx, cy = q.popleft()
        if cx > 0 and not visited[cy, cx - 1] and bg_mask[cy, cx - 1]:
            visited[cy, cx - 1] = True
            q.append((cx - 1, cy))
        if cx + 1 < w and not visited[cy, cx + 1] and bg_mask[cy, cx + 1]:
            visited[cy, cx + 1] = True
            q.append((cx + 1, cy))
        if cy > 0 and not visited[cy - 1, cx] and bg_mask[cy - 1, cx]:
            visited[cy - 1, cx] = True
            q.append((cx, cy - 1))
        if cy + 1 < h and not visited[cy + 1, cx] and bg_mask[cy + 1, cx]:
            visited[cy + 1, cx] = True
            q.append((cx, cy + 1))

    # Enclosed flat pure-white holes (>= 220 px)
    hole_seed = (~visited) & (min_rgb >= 252) & (chroma <= 6)
    hole_allow = (~visited) & (min_rgb >= 248) & (chroma <= 10)
    hole_seen = np.zeros((h, w), dtype=bool)
    ys, xs = np.nonzero(hole_seed)

    for sy, sx in zip(ys.tolist(), xs.tolist()):
        if hole_seen[sy, sx]:
            continue
        comp: list[tuple[int, int]] = []
        hq: deque[tuple[int, int]] = deque([(sx, sy)])
        hole_seen[sy, sx] = True
        while hq:
            cx, cy = hq.popleft()
            comp.append((cx, cy))
            if cx > 0 and not hole_seen[cy, cx - 1] and hole_allow[cy, cx - 1]:
                hole_seen[cy, cx - 1] = True
                hq.append((cx - 1, cy))
            if cx + 1 < w and not hole_seen[cy, cx + 1] and hole_allow[cy, cx + 1]:
                hole_seen[cy, cx + 1] = True
                hq.append((cx + 1, cy))
            if cy > 0 and not hole_seen[cy - 1, cx] and hole_allow[cy - 1, cx]:
                hole_seen[cy - 1, cx] = True
                hq.append((cx, cy - 1))
            if cy + 1 < h and not hole_seen[cy + 1, cx] and hole_allow[cy + 1, cx]:
                hole_seen[cy + 1, cx] = True
                hq.append((cx, cy + 1))
        if len(comp) >= 220:
            for hx, hy in comp:
                visited[hy, hx] = True

    arr[visited] = 0

    # Vectorized 2-pass anti-halo edge feathering
    luma = (
        rgb[:, :, 0].astype(np.int32) * 299
        + rgb[:, :, 1].astype(np.int32) * 587
        + rgb[:, :, 2].astype(np.int32) * 114
    ) // 1000

    for pass_idx in range(2):
        luma_thresh = 165 if pass_idx == 0 else 195
        scale = 0.65 if pass_idx == 0 else 0.78
        bg = arr[:, :, 3] == 0
        adj = np.zeros((h, w), dtype=bool)
        adj[:, 1:] |= bg[:, :-1]
        adj[:, :-1] |= bg[:, 1:]
        adj[1:, :] |= bg[:-1, :]
        adj[:-1, :] |= bg[1:, :]

        edge = (~bg) & adj & (luma >= luma_thresh) & (chroma <= 32)
        if not np.any(edge):
            continue

        new_alpha = np.clip((244 - luma) * 255 // 86, 0, 255)
        new_alpha = np.minimum(new_alpha, arr[:, :, 3])
        kill = edge & (new_alpha <= 14)
        soft = edge & (new_alpha > 14)

        arr[kill] = 0
        arr[soft, 0] = (arr[soft, 0].astype(np.float32) * scale).astype(np.uint8)
        arr[soft, 1] = (arr[soft, 1].astype(np.float32) * scale).astype(np.uint8)
        arr[soft, 2] = (arr[soft, 2].astype(np.float32) * scale).astype(np.uint8)
        arr[soft, 3] = new_alpha[soft].astype(np.uint8)

    return Image.fromarray(arr, mode="RGBA")


def compute_square_crop_box(frames: list[Image.Image]) -> tuple[int, int, int, int]:
    w, h = frames[0].size
    min_x, min_y, max_x, max_y = w, h, -1, -1

    for frame in frames:
        bbox = frame.getchannel("A").getbbox()
        if bbox:
            min_x = min(min_x, bbox[0])
            min_y = min(min_y, bbox[1])
            max_x = max(max_x, bbox[2])
            max_y = max(max_y, bbox[3])

    if max_x < 0:
        return (0, 0, w, h)

    bw = max_x - min_x
    bh = max_y - min_y
    side = max(bw, bh)
    pad = max(8, int(side * 0.06))
    target_side = min(max(w, h), side + pad * 2)

    cx = (min_x + max_x) // 2
    cy = (min_y + max_y) // 2
    left = max(0, min(w - target_side, cx - target_side // 2))
    top = max(0, min(h - target_side, cy - target_side // 2))
    right = min(w, left + target_side)
    bottom = min(h, top + target_side)
    return (left, top, right, bottom)


def crop_and_fit(frame: Image.Image, box: tuple[int, int, int, int], size: int) -> Image.Image:
    cropped = frame.crop(box)
    cw, ch = cropped.size
    if cw != ch:
        side = max(cw, ch)
        square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
        square.paste(cropped, ((side - cw) // 2, (side - ch) // 2))
        cropped = square
    if cropped.size != (size, size):
        cropped = cropped.resize((size, size), Image.Resampling.LANCZOS)
    return cropped


def upscale_rgb_for_masking(rgb: Image.Image, pre_size: int) -> Image.Image:
    up = rgb.resize((pre_size, pre_size), Image.Resampling.LANCZOS)
    return up.filter(ImageFilter.UnsharpMask(radius=0.9, percent=55, threshold=3)).convert("RGBA")


def process_pair(args: tuple[str, str, str, str, int]) -> tuple[str, int, int]:
    gif_src_s, img_src_s, gif_dst_s, img_dst_s, target_size = args
    gif_src = Path(gif_src_s)
    img_src = Path(img_src_s)
    gif_dst = Path(gif_dst_s)
    img_dst = Path(img_dst_s)

    gif_dst.parent.mkdir(parents=True, exist_ok=True)
    img_dst.parent.mkdir(parents=True, exist_ok=True)

    pre_size = max(target_size, 320)

    with Image.open(gif_src) as im:
        n_frames = getattr(im, "n_frames", 1)
        raw_frames: list[Image.Image] = []
        durations: list[int] = []
        for idx in range(n_frames):
            im.seek(idx)
            durations.append(max(20, int(im.info.get("duration", 100))))
            rgba = remove_white_background(upscale_rgb_for_masking(im.convert("RGB"), pre_size))
            raw_frames.append(rgba)

    box = compute_square_crop_box(raw_frames)
    out_frames = [crop_and_fit(f, box, target_size) for f in raw_frames]

    if len(out_frames) > 1:
        out_frames[0].save(
            gif_dst,
            format="WEBP",
            save_all=True,
            append_images=out_frames[1:],
            duration=durations,
            loop=0,
            quality=72,
            alpha_quality=85,
            method=2,
        )
    else:
        out_frames[0].save(gif_dst, format="WEBP", quality=72, alpha_quality=85, method=2)

    with Image.open(img_src) as static_im:
        static_rgba = remove_white_background(
            upscale_rgb_for_masking(static_im.convert("RGB"), pre_size)
        )
        static_box = compute_square_crop_box([static_rgba])
        static_out = crop_and_fit(static_rgba, static_box, target_size)
        static_out.save(img_dst, format="WEBP", quality=76, alpha_quality=85, method=2)

    return (gif_src.name, gif_dst.stat().st_size, img_dst.stat().st_size)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--sample", action="store_true", help="Process only 6 sample exercises")
    parser.add_argument("--sample-dir", default="", help="Output dir for --sample")
    parser.add_argument("--size", type=int, default=TARGET_SIZE)
    parser.add_argument("--workers", type=int, default=8)
    parser.add_argument("--skip-existing", action="store_true")
    parser.add_argument("--remove-originals", action="store_true")
    args = parser.parse_args()

    root = Path.cwd()
    videos_dir = root / "public/exercises/videos"
    images_dir = root / "public/exercises/images"

    gifs = sorted(videos_dir.glob("*.gif"))
    if args.sample:
        gifs = [g for g in gifs if g.name.split("-")[0] in SAMPLE_IDS]
        out_base = Path(args.sample_dir) if args.sample_dir else (root / "public/exercises/_sample")
        out_videos = out_base / "videos"
        out_images = out_base / "images"
    else:
        out_videos = videos_dir
        out_images = images_dir

    jobs = []
    skipped = 0
    for gif in gifs:
        stem = gif.stem
        jpg = images_dir / f"{stem}.jpg"
        if not jpg.exists():
            continue
        vid_out = out_videos / f"{stem}.webp"
        img_out = out_images / f"{stem}.webp"
        if args.skip_existing and vid_out.exists() and vid_out.stat().st_size > 0 and img_out.exists() and img_out.stat().st_size > 0:
            skipped += 1
            continue
        jobs.append((str(gif), str(jpg), str(vid_out), str(img_out), args.size))

    print(f"Queued {len(jobs)} pairs ({skipped} skipped).", flush=True)
    total_anim = 0
    total_img = 0
    done = 0
    with ProcessPoolExecutor(max_workers=args.workers) as pool:
        futures = [pool.submit(process_pair, job) for job in jobs]
        for fut in as_completed(futures):
            name, anim_sz, img_sz = fut.result()
            total_anim += anim_sz
            total_img += img_sz
            done += 1
            if args.sample or done % 100 == 0 or done == len(jobs):
                print(
                    f"[{done}/{len(jobs)}] {name} -> anim={anim_sz/1024:.1f}KB, img={img_sz/1024:.1f}KB",
                    flush=True,
                )

    print(
        f"Completed {done} new pairs: videos={total_anim/1024/1024:.2f}MB, images={total_img/1024/1024:.2f}MB",
        flush=True,
    )

    if args.remove_originals and not args.sample:
        removed = 0
        for gif in gifs:
            stem = gif.stem
            jpg = images_dir / f"{stem}.jpg"
            if (out_videos / f"{stem}.webp").exists() and (out_images / f"{stem}.webp").exists():
                gif.unlink(missing_ok=True)
                jpg.unlink(missing_ok=True)
                removed += 2
        print(f"Removed {removed} original .gif/.jpg files.", flush=True)


if __name__ == "__main__":
    main()
