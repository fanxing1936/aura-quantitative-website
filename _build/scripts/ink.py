# Print each study's artwork in its own ink. Reads the palette from studies/list.js.
import re,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from fontTools.ttLib import TTFont
O='/home/user/aura-site/'; L=open(O+'studies/list.js').read(); rgb=lambda h:tuple(int(h[i:i+2],16) for i in(1,3,5))
P={k:[rgb(h) for h in re.findall('#[0-9a-f]{6}',v)] for k,v in re.findall(r'(\w+):\s*\[([^\]]*)\]',L[L.index('inks:'):L.index('studies:')])}
INK={i:P[c] for i,c in re.findall(r'id:"(\d\d)".*?ink:"(\w+)"',L)}
# 01: the painted water turns from ultramarine to the study's ink
im=Image.open('/home/user/work/venice.png').convert('RGBA'); a=np.asarray(im).astype(float); c=a[...,:3]
w=np.clip((c[...,2]-c[...,0]-25)/60,0,1)[...,None]; tone=np.clip(c.mean(-1,keepdims=True)/89.,.55,1.7); hue=np.array(INK['01'][0],float); new=np.where(tone<=1,hue*tone,hue+(244-hue)*(tone-1)/1.1)
a[...,:3]=c*(1-w)+new*w; im=Image.fromarray(a.clip(0,255).astype('uint8'),'RGBA')
im.save(O+'img/venice.webp',quality=62,alpha_quality=72,method=6); im.resize((1000,667),Image.LANCZOS).save(O+'img/venice-s.webp',quality=60,alpha_quality=68,method=6); im.save('/home/user/work/venice-01.png'); print(im.size,INK)
