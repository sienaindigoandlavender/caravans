# Sizes for the site, from the pictures painted in Higgsfield (kept outside the repo: w-<slug>.png wide, t-<slug>.png upright).
from PIL import Image
import glob,os
S='/home/claude/spares/caravans/pic/'; O='/home/claude/caravans/public/p/'
def op(n): return Image.open(S+n+'.png').convert('RGB')
for f in sorted(glob.glob(S+'w-*.png')):
    k=os.path.basename(f)[2:-4]
    if k.startswith('old'): continue
    w=op('w-'+k)
    if k=='night':
        w.resize((2400,round(2400*w.height/w.width)),3).save(O+'night-w.webp',quality=82,method=5); t=op('t-night')
        t.crop((0,int(t.height*.3),t.width,t.height)).resize((1080,round(1080*t.height*.7/t.width)),3).save(O+'night-t.webp',quality=80,method=5); continue
    if k.startswith('j-'):
        W=round(w.height*1.6); x=(w.width-W)//2; w.crop((x,0,x+W,w.height)).resize((1600,1000),3).save(O+k+'.webp',quality=82,method=5); continue
    t=op('t-'+k)
    w.resize((2400,1350),3).save(O+f'w-{k}.webp',quality=82,method=5); t.resize((1080,1920),3).save(O+f't-{k}.webp',quality=80,method=5)
    H=round(t.width*5/4); m=round(t.height*.03); t.crop((0,t.height-H-m,t.width,t.height-m)).resize((960,1200),3).save(O+f'p-{k}.webp',quality=82,method=5)
    H=round(w.width*630/1200); w.crop((0,w.height-H,w.width,w.height)).resize((1200,630),3).save(O+f'og-{k}.jpg',quality=84,progressive=True)
