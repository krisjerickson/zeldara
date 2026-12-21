"""Round 177 — the bone rig matched to 50 of Zoldor's Gemini frames (hand-placed joints in fit.txt: head neck pelvis shoulder elbowF handF elbowB handB kneeF footF kneeB footB, in pixels of the frames in frames/ — the first round-177 cut, 160 px high).
grid.py draws the frames on a grid to read the joints from; overlay.py draws the bones over each frame and alone (out/fit1-5.jpg, for the Lab)."""
import json
from PIL import Image, ImageDraw
import os
R0=os.path.dirname(os.path.abspath(__file__))+'/'
S=R0+'../../sprites/anim/strips/hero_m/'; os.makedirs(R0+'out', exist_ok=True)
PICK=[('idle_s',[0,4]),('walk_s',[0,3,6,9,12,14]),('run_s',[0,2,4,6]),('cheer_s',[0,4,8,12]),('melee_sword_s',[0,3,5,8,11,14]),
('melee_axe_s',[0,4,8,12]),('roll_s',[0,4,8,12]),('hurt_s',[0,5,10]),('death_s',[0,7,14]),('block_s',[0,8]),('pickup_s',[0,6,12]),
('ranged_bow_s',[0,6,12]),('shieldbash_s',[0,6,12]),('drink_s',[0,8]),('rest_s',[0])]
L=[(m,i) for m,ii in PICK for i in ii]; print(len(L)); json.dump(L,open(R0+'pick.json','w'))
sc=3
for b in range(0,len(L),5):
    cells=[]
    for m,i in L[b:b+5]:
        n=L.index((m,i)); f0=Image.open(R0+f'frames/{n+1:02d}_{m}_{i}.webp').convert('RGBA'); cw=f0.width
        f=f0.resize((cw*sc,160*sc),Image.LANCZOS)
        c=Image.new('RGBA',(cw*sc+30,160*sc+40),(235,235,235,255)); c.alpha_composite(f,(30,20)); dr=ImageDraw.Draw(c)
        for x in range(0,cw+1,10): dr.line([(30+x*sc,20),(30+x*sc,20+160*sc)],fill=(255,0,0,90) if x%50 else (255,0,0,200),width=1); dr.text((30+x*sc-4,6),str(x),fill=(200,0,0))
        for y in range(0,161,10): dr.line([(30,20+y*sc),(30+cw*sc,20+y*sc)],fill=(0,0,255,90) if y%50 else (0,0,255,200),width=1); dr.text((2,20+y*sc-5),str(y),fill=(0,0,200))
        dr.text((40,22),f'{len(cells)+b}: {m}#{i} w{cw}',fill=(0,0,0)); cells.append(c)
    W=sum(c.width for c in cells); img=Image.new('RGB',(W,max(c.height for c in cells)),(255,255,255)); x=0
    for c in cells: img.paste(c,(x,0)); x+=c.width
    img.save(R0+f'out/g{b//5:02d}.png')
