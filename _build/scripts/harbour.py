# The last picture on the home page and the contact page: one corner of Vroom's painting, printed in cream on the blue
import sys; sys.path.insert(0,'/home/user/work'); from vroom import *; from PIL import Image
b=(1447,418,1797,768); c=cut(b); c=cv2.resize(c,(1500,1500),interpolation=cv2.INTER_CUBIC); L=c@np.array([.3,.59,.11],np.float32); f=1500/350
e=even(blur(L,2),2.6,6); t=np.clip(e*.75+L*.45-.06,0,1); t=np.where(t>.6,.6+(t-.6)*.7,t)
k=screen(np.clip(t,0,1)*.95,8.2,4,bend=2.6,form=13,wave=1.2); k*=1-sm(dark(blur(L,1.5),19),.035,.09)*.95; hl=sm(light(blur(L,1.6),21),.05,.12); k=np.maximum(k,hl*.95)
y,x=np.mgrid[0:1500,0:1500].astype(np.float32); rng=np.random.default_rng(8); n=sum(a*cv2.resize(rng.normal(size=(1500//s+2,)*2).astype(np.float32),(1500,1500),interpolation=cv2.INTER_CUBIC) for s,a in((120,9),(40,5),(12,3)))
d=np.minimum.reduce([x,y,1500-x,1500-y])+n; m=sm(d,26,31)
a=Image.fromarray(np.dstack([np.ones(k.shape+(3,))*np.array([243,239,228.]),k*m*255]).astype('uint8'),'RGBA').resize((1100,1100),1); a.save('/home/user/aura-site/img/harbour.webp',quality=50,alpha_quality=48,method=6)
p=Image.new('RGB',a.size,(26,68,190)); p.paste(a,(0,0),a); p.save('/home/user/art/v-harbour.png')
