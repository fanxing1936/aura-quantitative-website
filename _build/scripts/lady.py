# The contact page: Vermeer's writing lady, printed in cream on the blue. Lines are the light, so the shadows stay blue.
# lady.jpg: the painting from nga.gov, 2976 by 3400
from engrave import *; from PIL import Image
im=cv2.imread('lady.jpg')[...,::-1].astype(np.float32)/255; H0,W0=im.shape[:2]; x0,y0=round(.07*W0),round(.255*H0); c=im[y0:round(.945*H0),x0:round(.965*W0)]; W=2200; s=W/c.shape[1]; c=cv2.resize(c,(W,round(c.shape[0]*s)),interpolation=cv2.INTER_CUBIC); h,w=c.shape[:2]
L=c@np.array([.3,.59,.11],np.float32); g=np.clip(L,0,1)**.55; e=even(blur(g,1.8),3.0,6); t=np.clip(g*.95+e*.42-.36,0,1); t=np.where(t>.62,.62+(t-.62)*.75,t)
y,x=np.mgrid[0:h,0:w].astype(np.float32); X=x/s+x0; Y=y/s+y0
# the face is small, so it gets finer lines, a fuller range of tone and its features cut in
q=W0/779; ps=[[(356,338),(355,372),(368,404),(392,434),(416,447),(438,440),(460,414),(476,388),(482,350),(468,322),(440,306),(404,302),(374,314)]]
face=poly(L.shape,[[(px*q,py*q) for px,py in ps[0]]],s,np.array([x0,y0]),7); v=blur(g,1.6); a_,b_=np.percentile(v[face>.9],[3,98]); u=np.clip((v-a_)/(b_-a_),0,1); u=.10+.58*u**1.15; feat=sm(dark(blur(g,2.2),41),.04,.12)
k=screen(t,9.2,-24,bend=2.4,form=15,wave=.8)*(1-face)+screen(np.clip(u*(1-feat*.8),0,1),6.4,-24,bend=1.1,form=20,wave=.4)*face
k*=1-sm(dark(blur(g,1.6),21),.05,.12)*.9*(1-face*.35); k=np.maximum(k,sm(light(blur(g,1.5),21),.055,.13)*.95*(1-face*.8))
rng=np.random.default_rng(8); n=sum(a*cv2.resize(rng.normal(size=(h//q+2,w//q+2)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC) for q,a in((170,13),(56,6),(17,4)))
m=sm(np.minimum.reduce([x,y,w-x,h-y])+n,36,42); W2=1200
a=Image.fromarray(np.dstack([np.ones(k.shape+(3,))*np.array([243,239,228.]),k*m*255]).astype('uint8'),'RGBA').resize((W2,round(W2*h/w)),1); a.save('lady-writing.webp',quality=50,alpha_quality=48,method=6)
p=Image.new('RGB',a.size,(26,68,190)); p.paste(a,(0,0),a); p.save('v-lady.png'); print(a.size)
