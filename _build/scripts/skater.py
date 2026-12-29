# Study 06: Stuart's skater, cut out of his park and printed in ink over cream, his coat in the study's heather.
# skater.jpg: the painting from nga.gov, 3600 high. mask.npy: cut.py finds the figure (GrabCut from a hand-drawn outline)
from engrave import *; from PIL import Image
m=np.load('mask.npy').astype(np.float32); H=2300; im=cv2.imread('skater.jpg')[...,::-1].astype(np.float32)/255; k=im.shape[1]/910; ys,xs=np.where(m>0); y0,y1,x0,x1=ys.min()-6,ys.max()+6,xs.min()-6,xs.max()+6
c=im[round(y0*k):round(y1*k),round(x0*k):round(x1*k)]; W=round(H*c.shape[1]/c.shape[0]); c=cv2.resize(c,(W,H),interpolation=cv2.INTER_AREA); a=sm(blur(cv2.resize(m[y0:y1,x0:x1],(W,H),interpolation=cv2.INTER_CUBIC),2.4),.35,.65)
L=c@np.array([.3,.59,.11],np.float32); g=np.clip(L,0,1)**.45; e=even(blur(g,2),3.6,8); y,x=np.mgrid[0:H,0:W].astype(np.float32); X=x/W*416+78; Y=y/H*1206+84
light=sm(blur(L,4),.16,.30); t=np.clip(g*.55+e*.70-.18,0,1); d=np.clip(1.06-t*1.12,0,1); d=np.where(light>.5,d*.80,d*.66-.02)
i=screen(d,7.0,-28,bend=2.6,form=16,wave=.6,cross=(.60,56)); i=np.maximum(i,sm(dark(blur(g,1.5),19),.035,.10)*.95); i*=1-sm(light_:=dark(1-blur(g,1.5),17),.05,.13)*.85
edge=np.clip(cv2.dilate(a,np.ones((9,9)))-a,0,1); al=np.maximum(a,edge); i=np.maximum(i*a,edge)
base=np.array([239,236,227.])*light[...,None]+np.array([116,102,166.])*(1-light[...,None]); col=base*(1-i[...,None])+np.array([28,27,26.])*i[...,None]
o=Image.fromarray(np.dstack([col,al*255]).clip(0,255).astype('uint8'),'RGBA').resize((round(W*1200/H),1200),1); o.save('skater.webp',quality=62,alpha_quality=80,method=5); p=Image.new('RGB',(900,1200),(239,236,227)); p.paste(o,(20,0),o); q=o.crop((0,0,o.width,500)).resize((round(o.width*1.0),500)); p.paste(q,(460,0),q); p.save('v.png'); print(o.size)
