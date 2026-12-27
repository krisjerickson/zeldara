#!/usr/bin/env python3
"""Dec 27 — which Gemini clips run off their own frame (Kris: "almost every animation has incorrect cuts and cutting of sides").
For each clip: the share of frames whose character or effect touches the video's edge (cut by Gemini: needs a new request with the
character smaller in the start picture), and whether the cut strip touches its own edge (cut by our cutter: re-cut).
    python3 tools/anim/anim_edges.py --wave G      writes sprites/anim/edges_<wave>.json"""
import os, sys, json, glob, numpy as np
import cv2
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); A = os.path.join(R, 'sprites', 'anim')
W = sys.argv[sys.argv.index('--wave') + 1]
out = {}
for clip in sorted(glob.glob(os.path.join(A, 'requests', W, '*', '*', 'clip.mp4'))):
    rel = os.path.relpath(os.path.dirname(clip), os.path.join(A, 'requests')).replace('\\', '/')
    cap = cv2.VideoCapture(clip); F = []
    while True:
        ok, fr = cap.read()
        if not ok: break
        F.append(fr)
    if not F: continue
    e = np.concatenate([F[0][:6].reshape(-1, 3), F[0][-6:].reshape(-1, 3)]).astype(np.float32); bg = np.median(e, axis=0)
    hit = {'l': 0, 'r': 0, 't': 0, 'b': 0}; n = 0; bx = [9999, 9999, 0, 0]
    for fr in F[::4]:
        d = np.linalg.norm(fr.astype(np.float32) - bg, axis=2) > 70; n += 1
        if d[:, :3].mean() > 0.01: hit['l'] += 1
        if d[:, -3:].mean() > 0.01: hit['r'] += 1
        if d[:3].mean() > 0.01: hit['t'] += 1
        if d[-3:].mean() > 0.01: hit['b'] += 1
        ys, xs = np.nonzero(d)
        if len(xs): bx = [min(bx[0], xs.min()), min(bx[1], ys.min()), max(bx[2], xs.max()), max(bx[3], ys.max())]
    out[rel] = {'frames': n, 'edge': {k: round(v / n, 2) for k, v in hit.items()}, 'box': [int(v) for v in bx], 'size': [F[0].shape[1], F[0].shape[0]]}
json.dump(out, open(os.path.join(A, 'edges_%s.json' % W), 'w'), indent=0)
bad = {k: v['edge'] for k, v in out.items() if max(v['edge'].values()) > 0.05}
print(W, len(out), 'clips;', len(bad), 'touch the video edge in >5% of frames'); [print(' ', k, v) for k, v in list(bad.items())[:60]]
