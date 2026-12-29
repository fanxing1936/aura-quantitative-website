# The share picture of study 04: the race at 73.5%, with the title in the sky, in the study's olive. Run from the root of the site.
from PIL import Image,ImageDraw,ImageFont,ImageFilter; from fontTools.ttLib import TTFont; import tempfile,os
t=os.path.join(tempfile.gettempdir(),'fell.ttf'); f=TTFont('fonts/im-fell-double-pica-latin-400-normal.woff2'); f.flavor=None; f.save(t); F=ImageFont.truetype(t,178)
W,H=2400,1260; back=.735
def lay(name,bg,quiet=None):
    i=Image.open(f'img/{name}.webp').convert('RGBA'); k=H/i.height; i=i.resize((round(i.width*k),H),Image.LANCZOS); x=(i.width-W)*.6; i=i.crop((round(x),0,round(x)+W,H))
    if quiet: a=i.getchannel('A'); a=Image.composite(a.point(lambda v:round(v*.22)),a,quiet); i.putalpha(a)
    p=Image.new('RGB',(W,H),bg); p.paste(i,(0,0),i); return p
q=Image.new('L',(W,H),0); ImageDraw.Draw(q).rounded_rectangle((-80,-80,1230,500),60,fill=255); q=q.filter(ImageFilter.GaussianBlur(70))
p=lay('races-ink',(239,236,227)); c=lay('races-light',(127,138,42),q); x=round(W*back); p.paste(c.crop((0,0,x,H)),(0,0))
ImageDraw.Draw(p).text((90,56),'The price of\na long shot',font=F,fill=(243,239,228),spacing=-4); p.resize((1200,630),Image.LANCZOS).save('img/share-04.jpg',quality=86)
