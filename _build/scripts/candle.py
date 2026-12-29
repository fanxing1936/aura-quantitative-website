# Study 05: La Tour's Magdalen by candlelight, printed twice. candle-dim is what shows in the dark, candle-lit is what the light picks out.
# tour.jpg: the painting from nga.gov, 3000 wide
from engrave import *; from PIL import Image
f=3000/934; im=cv2.imread('tour.jpg')[...,::-1].astype(np.float32)/255; c=im[round(4*f):round(532*f),round(8*f):round(930*f)]; W=2600; c=cv2.resize(c,(W,round(W*c.shape[0]/c.shape[1])),interpolation=cv2.INTER_AREA); h,w=c.shape[:2]; k0=W/922
c=cv2.bilateralFilter(c,7,.08,5); L=c@np.array([.36,.50,.14],np.float32); g=np.clip(L,0,1)**.42; e=even(blur(g,2.2),3.2,7); y,x=np.mgrid[0:h,0:w].astype(np.float32); X=x/k0+8; Y=y/k0+4
a_,b_=np.percentile(blur(g,3),[3,99.5]); u=np.clip((g-a_)/(b_-a_),0,1)
t=np.clip(u*.80+e*.50-.30,0,1); t=np.where(t>.70,.70+(t-.70)*.8,t)
cut=sm(dark(blur(g,1.8),23),.03,.09); hl=sm(light(blur(g,1.6),25),.045,.12)
k=screen(t,6.6,-20,bend=2.6,form=14,wave=.7); k*=1-cut*.92; k=np.maximum(k,hl*.92); lit=k
d=np.clip(e*.62-.10,0,.46)*sm(u,.02,.3); q=screen(d,6.6,-20,bend=2.6,form=14,wave=.7); q=np.maximum(q*(1-cut*.8),hl*.35); dim=q
flame=poly(L.shape,[[(340,252),(343,262),(349,274),(357,279),(362,277),(356,266),(349,258),(343,248)]],k0,np.array([8,4]),1.5); lit=np.maximum(lit,flame)
for n,m in(('candle-dim',dim),('candle-lit',lit)):
    a=Image.fromarray(np.dstack([np.ones(m.shape+(3,))*np.array([243,239,228.]),m*255]).astype('uint8'),'RGBA').resize((1900,round(1900*h/w)),1); a.save(n+'.webp',quality=45,alpha_quality=42,method=5); print(n,a.size)
A,B=[Image.open(n+'.webp').convert('RGBA') for n in('candle-dim','candle-lit')]; cx,cy=(351-8)/922,(270-4)/528; out=[]
for r in(.266,.62):
    p=Image.new('RGB',A.size,(28,27,26)); o=A.copy(); o.putalpha(A.getchannel('A').point(lambda v:round(v*.34))); p.paste(o,(0,0),o); z=Image.new('RGB',A.size,(138,90,53)); z.paste(B,(0,0),B); yy,xx=np.mgrid[0:A.height,0:A.width]; dd=np.hypot(xx-cx*A.width,yy-cy*A.height)/(r*A.width); p.paste(z,(0,0),Image.fromarray((np.clip((1-dd)/.16,0,1)*255).astype('uint8'))); out.append(p)
s=Image.new('RGB',(A.width,A.height*2)); [s.paste(p,(0,i*A.height)) for i,p in enumerate(out)]; s.resize((1300,round(1300*s.height/s.width))).save('v.png'); print(cx,cy)
