"""Grokovo video topenia celého domu: pec v ňom stojí o 38 px vyššie než v hre.
Okolie pece sa plynulo posunie nadol, aby spoza hernej pece nevytŕčala druhá.
Použitie: python3 dom2l-video.py vstup.mp4 hra/video/dom2-dom"""
import subprocess, sys
import cv2, numpy as np

VSTUP, VYSTUP = sys.argv[1:3]
W, H, S = 1280, 720, 1280 / 3840


def rampa(v, a, b):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


y, x = np.mgrid[0:H, 0:W].astype(np.float32)
X, Y = x / S, y / S
vaha = rampa(X, 2360, 2470) * (1 - rampa(X, 2810, 2920)) * rampa(Y, 1610, 1725) * (1 - rampa(Y, 2052, 2140))
mapy = (y - 38 * S * vaha).astype(np.float32)

v = cv2.VideoCapture(VSTUP)
fps = v.get(cv2.CAP_PROP_FPS)
e = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-',
    '-an', '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', VYSTUP + '.mp4',
    '-an', '-c:v', 'libvpx-vp9', '-crf', '32', '-b:v', '0', '-cpu-used', '4', '-row-mt', '1', '-pix_fmt', 'yuv420p', VYSTUP + '.webm'], stdin=subprocess.PIPE)
while True:
    ok, f = v.read()
    if not ok:
        break
    if f.shape[1] != W:
        f = cv2.resize(f, (W, H), interpolation=cv2.INTER_AREA)
    e.stdin.write(cv2.cvtColor(cv2.remap(f, x, mapy, cv2.INTER_CUBIC), cv2.COLOR_BGR2RGB).tobytes())
e.stdin.close()
sys.exit(e.wait())
