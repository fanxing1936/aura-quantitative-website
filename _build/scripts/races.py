# Study 04: Degas's race meeting twice over. Cream lines carry the light on the study's colour, ink lines carry the shadow on paper.
# degas.jpg: the painting from nga.gov, 3200 wide
from engrave import *; from PIL import Image
f=3200/1400; im=cv2.imread('degas.jpg')[...,::-1].astype(np.float32)/255; c=im[round(330*f):round(985*f),round(10*f):round(1390*f)]; W=2600; c=cv2.resize(c,(W,round(W*c.shape[0]/c.shape[1])),interpolation=cv2.INTER_CUBIC); h,w=c.shape[:2]
L=c@np.array([.36,.46,.18],np.float32); g=np.clip(L,0,1)**.7; y=np.mgrid[0:h,0:w][0].astype(np.float32)/h*655+330   # y in the painting's own numbers
ground=sm(y,640,690); fig=blur(c.max(2),2); e=even(blur(g,1.8),3.4,8)
sat=c.max(2)-c.min(2)
# riders: small, bright patches against dark horses
rid=sm(light(blur(g,1.5),61),.10,.24)*ground*sm(blur(g,2),.42,.62)
ln=sm(dark(blur(g,1.5),13),.045,.11); hl=sm(light(blur(g,1.5),15),.06,.14)
x=np.mgrid[0:h,0:w][1].astype(np.float32)/w*1380+10; name=sm(x,1120,1135)*(1-sm(x,1240,1255))*sm(y,950,958)*(1-sm(y,990,999)); ln*=1-name; hl*=1-name; g=g*(1-name)+blur(g,40)*name; e=e*(1-name)+blur(e,40)*name  # the signature is not cut
# inside the horses the painting is nearly black, so their own light is stretched
v=even(blur(np.clip(L,0,1)**.55,2.2),6,16)
grass=np.clip(.30+.55*(e-.35),0,1); horse=sm(.40-blur(g,3),.0,.11)*ground
sky=(1-ground)
lt=sky*np.clip((e-.46)*1.25,0,.72)+ground*grass*(1-horse)*.62; lt=np.maximum(lt*(1-rid),rid*.96); lt=np.where(horse*(1-rid)>.5,np.clip((v-.40)*1.15,0,.46),lt)
l=screen(np.clip(lt,0,1),6.4,-9,bend=2.0,form=11,wave=.9); l*=1-ln*.9*(1-rid*.4); l=np.maximum(l,hl*ground*.95)
dk=sky*np.clip((.86-e)*.62,.10,.5)+ground*np.clip(.86-e*.92,.08,.62); dk=np.maximum(dk,horse*np.clip(1.12-np.clip(v-.42,0,1)*1.1,0,1)); dk*=1-rid*.97
i=screen(np.clip(dk,0,1),6.4,-9,bend=2.0,form=11,wave=.9,cross=(.62,62)); i=np.maximum(i,ln*.95*(ground*.9+.1)); i*=1-hl*.8*ground
for n,k,col in(('races-ink',i,(28,27,26)),('races-light',l,(243,239,228))):
    a=Image.fromarray(np.dstack([np.ones(k.shape+(3,))*np.array(col,float),k*255]).astype('uint8'),'RGBA').resize((1900,round(1900*h/w)),1); a.save(n+'.webp',quality=45,alpha_quality=42,method=5); print(n,a.size)
A=Image.open('races-ink.webp').convert('RGBA'); B=Image.open('races-light.webp').convert('RGBA'); p=Image.new('RGB',A.size,(239,236,227)); p.paste(A,(0,0),A); q=Image.new('RGB',A.size,(26,68,190)); q.paste(B,(0,0),B); x=round(A.width*.735); p.paste(q.crop((0,0,x,A.height)),(0,0)); p.save('v-races.png')
p2=Image.new('RGB',A.size,(26,68,190)); p2.paste(B,(0,0),B); p2.save('v-races-full.png')
