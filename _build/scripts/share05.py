# The share picture of study 05: the candle lights part of the room, the title stands in the dark. Run from the root of the site.
from PIL import Image,ImageDraw,ImageFont; from fontTools.ttLib import TTFont; import tempfile,os,numpy as np
t=os.path.join(tempfile.gettempdir(),'fell.ttf'); f=TTFont('fonts/im-fell-double-pica-latin-400-normal.woff2'); f.flavor=None; f.save(t); F=ImageFont.truetype(t,178)
W,H=2400,1260; I=[Image.open(f'img/candle-{n}.webp').convert('RGBA') for n in('dim','lit')]; k=1.06*W/I[0].width; I=[i.resize((round(i.width*k),round(i.height*k)),Image.LANCZOS) for i in I]; w,h=I[0].size; ox,oy=round((w-W)*.0),round((h-H)*.30); I=[i.crop((ox,oy,ox+W,oy+H)) for i in I]
p=Image.new('RGB',(W,H),(28,27,26)); d=I[0].copy(); d.putalpha(d.getchannel('A').point(lambda v:round(v*.34))); p.paste(d,(0,0),d); z=Image.new('RGB',(W,H),(138,90,53)); z.paste(I[1],(0,0),I[1])
y,x=np.mgrid[0:H,0:W]; r=np.hypot(x-(.372*w-ox),y-(.504*h-oy))/(.295*w); p.paste(z,(0,0),Image.fromarray((np.clip((1-r)/.16,0,1)*255).astype('uint8')))
ImageDraw.Draw(p).text((1690,760),'The next\ncandle',font=F,fill=(243,239,228),spacing=-4); p.resize((1200,630),Image.LANCZOS).save('img/share-05.jpg',quality=86)
