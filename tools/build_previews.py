# -*- coding: utf-8 -*-
from PIL import Image, ImageDraw
import os
base = r"C:\Users\HUAWEI\Documents\deepseek-harness\default-workspace\deepwork-promo"
fv = os.path.join(base, "frames_v")
fh = os.path.join(base, "frames_h")
pv = os.path.join(base, "previews")
os.makedirs(pv, exist_ok=True)

def fr(v, idx):
    return Image.open(os.path.join(fv, "f%04d.png" % idx)).convert("RGB")
def frh(idx):
    return Image.open(os.path.join(fh, "f%04d.png" % idx)).convert("RGB")

# canonical stills
canon = [
  (87,  "01_cold_open"),
  (228, "02_pain"),
  (378, "03_board"),
  (576, "04_timetable"),
  (636, "05_login"),
  (840, "06_endcard"),
]
for idx, name in canon:
    fr(0, idx).save(os.path.join(pv, name + ".png"))
# extra stills
fr(0, 336).save(os.path.join(pv, "03b_metric_flash.png"))   # 11.2s red bar
fr(0, 588).save(os.path.join(pv, "04b_flash.png"))          # 19.6s red flash
fr(0, 696).save(os.path.join(pv, "05b_dark_cache.png"))     # 23.2s dark
fr(0, 882).save(os.path.join(pv, "06b_redbar.png"))         # 29.4s red bar

PAPER = (242,240,234)
def sheet(items, cols, thumb_w, out, gap=18, label_h=0):
    ims = [Image.open(p).convert("RGB") for p in items]
    tw = thumb_w
    th = int(ims[0].height * tw / ims[0].width)
    rows = (len(ims)+cols-1)//cols
    W = cols*tw + (cols+1)*gap
    H = rows*th + (rows+1)*gap + rows*label_h
    canvas = Image.new("RGB", (W,H), PAPER)
    for i,im in enumerate(ims):
        r,c = divmod(i, cols)
        x = gap + c*(tw+gap); y = gap + r*(th+gap+label_h)
        canvas.paste(im.resize((tw,th), Image.LANCZOS), (x,y))
    canvas.save(out)

vpaths = [os.path.join(pv,n+".png") for _,n in canon]
sheet(vpaths, 3, 380, os.path.join(pv,"contact_sheet_vertical.png"))

hcanon = [(87,"01"),(228,"02"),(378,"03"),(576,"04"),(636,"05"),(840,"06")]
hp = []
for idx,name in hcanon:
    p = os.path.join(pv, "h_%s.png"%name)
    frh(idx).save(p); hp.append(p)
sheet(hp, 2, 560, os.path.join(pv,"contact_sheet_horizontal.png"))
print("sheets done", len(vpaths), len(hp))
