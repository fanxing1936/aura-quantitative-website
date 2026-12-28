import re; from PIL import Image,ImageDraw,ImageFont; from fontTools.ttLib import TTFont
O='/home/user/aura-site/'; f=TTFont(O+'fonts/im-fell-double-pica-latin-400-normal.woff2'); f.flavor=None; f.save('/home/user/work/fell.ttf'); F=lambda n:ImageFont.truetype('/home/user/work/fell.ttf',n)
I=lambda n:Image.open(O+f'img/{n}.webp').convert('RGBA'); W,H=2400,1260
def fit(i,w): return i.resize((round(w),round(i.height*w/i.width)),Image.LANCZOS)
# 02: the water at 51.9%, five minutes
hue=(207,140,28); p=Image.new('RGB',(W,H),(239,236,227)); iw=2150; base=round(H*.87); lift=round(1.9*iw*.055); u=fit(I('town'),iw); p.paste(u,((W-iw)//2,base-u.height),u); wl=base-lift
s=Image.new('RGB',(W,H-wl),hue); d=fit(I('town-below'),iw); s.paste(d,((W-iw)//2,-lift),d); p.paste(s,(0,wl))
ImageDraw.Draw(p).text((84,30),'The next five minutes',font=F(190),fill=(28,27,26)); p.resize((1200,630),Image.LANCZOS).save(O+'img/share-02.jpg',quality=86)
# 03: 214 strips, 22 in line
import math; h=lambda i:(math.sin(i*127.1+3)*43758.5453)%1; a=fit(I('club'),W); p=Image.new('RGB',(W,H),(28,27,26)); mid=.362*214; st=round(mid-11)
for i in range(214):
    x0,x1=round(i*W/214),round((i+1)*W/214); ok=st<=i<st+22; dy=0 if ok else round((-1 if h(i)<.5 else 1)*(6+h(i+500)*24)*W/1440); c=a.crop((x0,0,x1,H)); b=Image.new('RGB',(x1-x0,H),(111,47,104) if ok else (28,27,26)); b.paste(c,(0,dy),c); p.paste(b,(x0,0))
ImageDraw.Draw(p).text((1560,90),'Two\ncompanies,\none trade',font=F(170),fill=(241,238,230),spacing=-6); p.resize((1200,630),Image.LANCZOS).save(O+'img/share-03.jpg',quality=86)
