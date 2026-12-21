"""Round 177 — the bone rig matched to 50 of Zoldor's Gemini frames (hand-placed joints in fit.txt: head neck pelvis shoulder elbowF handF elbowB handB kneeF footF kneeB footB, in pixels of the frames in frames/ — the first round-177 cut, 160 px high).
grid.py draws the frames on a grid to read the joints from; overlay.py draws the bones over each frame and alone (out/fit1-5.jpg, for the Lab)."""
import json, os
from PIL import Image, ImageDraw, ImageFont
import os
R0=os.path.dirname(os.path.abspath(__file__))+'/'
S=R0+'../../sprites/anim/strips/hero_m/'; os.makedirs(R0+'out', exist_ok=True); R=R0
L=json.load(open(R+'pick.json')); F={}
for ln in open(R+'fit.txt'):
    p=ln.split(); F[int(p[0])]=[tuple(map(int,q.split(','))) for q in p[1:]]
NM=['head','neck','pelvis','shoulder','elbowF','handF','elbowB','handB','kneeF','footF','kneeB','footB']
json.dump({f'{m}#{i}':dict(zip(NM,F[n])) for n,(m,i) in enumerate(L)},open(R+'fit.json','w'),indent=0)
try: fnt=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',18)
except: fnt=None
def cell(n, sc=2):
    m,i=L[n]; f0=Image.open(R0+f'frames/{n+1:02d}_{m}_{i}.webp').convert('RGBA'); cw=f0.width
    f=f0.resize((cw*sc,160*sc),Image.LANCZOS)
    c=Image.new('RGBA',(cw*sc*2+10,160*sc+34),(32,36,48,255)); c.alpha_composite(f,(0,34))
    ov=Image.new('RGBA',c.size,(0,0,0,0)); dr=ImageDraw.Draw(ov)
    P=[(x*sc,y*sc+34) for x,y in F[n]]
    for off in (0, cw*sc+10):
        Q=[(x+off,y) for x,y in P]; B=[(0,1,(255,255,255)),(1,2,(255,255,255)),(3,6,(80,200,255)),(6,7,(80,200,255)),(2,10,(80,200,255)),(10,11,(80,200,255)),(3,4,(255,215,0)),(4,5,(255,215,0)),(2,8,(255,215,0)),(8,9,(255,215,0))]
        a=200 if off==0 else 255
        if off: dr.ellipse([Q[0][0]-18*sc,Q[0][1]-18*sc,Q[0][0]+18*sc,Q[0][1]+18*sc],outline=(255,255,255,a),width=3)
        for u,v,col in B: dr.line([Q[u],Q[v]],fill=col+(a,),width=5 if off else 4)
        for q in Q: dr.ellipse([q[0]-4,q[1]-4,q[0]+4,q[1]+4],fill=(255,70,70,a))
    c.alpha_composite(ov); ImageDraw.Draw(c).text((6,6),f'{n+1}  {(m[:-2] if m.endswith("_s") else m).replace("_"," ")} · frame {i}',fill=(255,255,255),font=fnt)
    return c
for b in range(5):
    cells=[cell(n) for n in range(b*10,b*10+10)]
    cols=2; w=max(c.width for c in cells); h=max(c.height for c in cells)
    img=Image.new('RGB',(w*cols+10,(h+10)*5),(20,22,30))
    for k,c in enumerate(cells): img.paste(c,((k%cols)*(w+10),(k//cols)*(h+10)),c)
    img=img.resize((img.width*2//3,img.height*2//3),Image.LANCZOS); img.save(R+f'out/fit{b+1}.jpg',quality=82); print(img.size)
