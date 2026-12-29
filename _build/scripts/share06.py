# The share picture of study 06: Stuart's skater, stopped a little way past the start. Run from the root of the site.
from PIL import Image,ImageDraw,ImageFont; from fontTools.ttLib import TTFont; import tempfile,os,random
t=os.path.join(tempfile.gettempdir(),'fell.ttf'); f=TTFont('fonts/im-fell-double-pica-latin-400-normal.woff2'); f.flavor=None; f.save(t); F=ImageFont.truetype(t,230)
W,H=2400,1260; p=Image.new('RGB',(W,H),(239,236,227)); g=Image.open('img/grain.webp').convert('RGBA')
for x in range(0,W,g.width):
    for y in range(0,H,g.height): p.paste(g,(x,y),g)
d=ImageDraw.Draw(p); hy=830; d.line((0,hy,W,hy),fill=(150,147,140),width=4); random.seed(6)
for i in range(170):
    y=hy+14+(random.random()**1.5)*410; l=(30+random.random()*120)*(.5+(y-hy)/360); x=random.random()*(W+100)-80; d.line((x,y,x+l,y),fill=(176,172,163),width=3)
fy=1130; zero,at=1500,1500+round(.06/.8*1900); hue=(116,102,166)
for o in(-7,5): d.rectangle((zero,fy+o,at,fy+o+5),fill=hue)
d.line((zero,fy-34,zero,fy+30),fill=(28,27,26),width=5); him=Image.open('img/skater.webp').convert('RGBA'); k=1070/him.height; him=him.resize((round(him.width*k),1070),Image.LANCZOS); p.paste(him,(round(at-him.width*.37),fy-1070+6),him)
d.text((110,130),'After\nthe push',font=F,fill=(28,27,26),spacing=-8); p.resize((1200,630),Image.LANCZOS).save('img/share-06.jpg',quality=88)
