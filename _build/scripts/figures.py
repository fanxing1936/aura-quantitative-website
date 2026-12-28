import sys; sys.path.insert(0,'/home/user/work'); from engrave import *; from PIL import Image
O='/home/user/aura-site/img/'; INK=np.array([28,27,26.]); CREAM=np.array([241,237,226.])
def club():
    S=4096/1800; im=cv2.imread('/home/user/art/club.png')[...,::-1].astype(np.float32)/255; c=im[round(22*S):round(1022*S),round(12*S):round(1782*S)]; c=cv2.resize(c,(2600,round(2600*c.shape[0]/c.shape[1])),interpolation=cv2.INTER_AREA)
    L=c@np.array([.3,.59,.11],np.float32); h,w=L.shape; s=w/1770; y,x=np.mgrid[0:h,0:w].astype(np.float32); X=x/s+12; Y=y/s+22
    g=np.clip(L,0,1)**.55; mean=blur(g,95*s); lo=.12
    # each man gets the same range of tone: lift by how dark his part of the canvas is, not by how pale he is
    warm=blur(np.clip(c[...,0]-c[...,2],0,1),4*s); men=sm(warm,.018,.06)*sm(Y,30,60); 
    e=even(blur(g,1.6),4.0,7); t=np.clip((g-.26)/.62,0,1)*.62+np.clip(e-.42,0,1)*.62; t=np.where(g<.27,t*sm(g,.19,.27),t); t+=men*np.clip(.62-blur(g,30*s),0,.4)*np.clip((e-.36)*2.3,0,1)*1.15
    # the painter left the second man's bowed head in shadow; bring it up so both men can be seen
    hd=poly(L.shape,[[(588,350),(600,325),(631,293),(655,270),(685,259),(712,262),(731,271),(745,320),(760,365),(800,385),(850,400),(890,430),(870,452),(820,452),(770,462),(720,482),(700,492),(668,505),(640,503),(612,490),(597,474),(588,440),(582,395)]],s,np.array([12,22]),7*s)
    v=blur(g,2.2); a_,b_=np.percentile(v[hd>.8],[6,97]); u=np.clip((v-a_)/(b_-a_),0,1); t=np.maximum(t,hd*(.10+u*.56))
    cut_=light(blur(g,1.2),17); t=np.clip(t,0,1)*.92; k=screen(t,7.4,-38,bend=2.0,form=9*s,wave=.6,cross=(.66,48)); k=np.maximum(k,sm(cut_,.05,.13)*sm(g,.24,.34)); k*=1-sm(dark(blur(g,1.4),13),.05,.12)*.8
    return k
def club_save(k):
    a=lambda bg,fg:Image.fromarray((np.array(bg,float)*(1-k[...,None])+np.array(fg,float)*k[...,None]).clip(0,255).astype('uint8'))
    return a
def lines_only(k,col,n,W,q=50,aq=45):
    a=Image.fromarray(np.dstack([np.ones(k.shape+(3,))*col if not isinstance(col,np.ndarray) or col.ndim==1 else col,k*255]).clip(0,255).astype('uint8'),'RGBA'); a=a.resize((W,round(W*a.height/a.width)),1); a.save(O+n+'.webp',quality=q,alpha_quality=aq,method=6); print(n,a.size); return a
def balance():
    S=3620/1149; im=cv2.imread('/home/user/art/balance.png')[...,::-1].astype(np.float32)/255; c=im[round(30*S):round(1130*S),round(8*S):round(1141*S)]; c=cv2.resize(c,(2200,round(2200*c.shape[0]/c.shape[1])),interpolation=cv2.INTER_AREA)
    L=c@np.array([.3,.59,.11],np.float32); g=np.clip(L,0,1)**.5; e=even(blur(g,1.5),3.0,7); t=np.clip(g*.72+e*.50-.12,0,1); t=np.where(t>.55,.55+(t-.55)*.68,t); d=np.clip(1.02-t*1.12,0,1)
    k=screen(d,5.6,-32,bend=2.4,form=11,wave=.6,cross=(.70,54)); k=np.maximum(k,sm(dark(blur(g,1.2),13),.035,.09)); hl=light(blur(g,1.1),13); k*=1-sm(hl,.06,.14)*.7
    f=2200/1133; q=lambda ps,z=1.5: poly(L.shape,ps,f,np.array([8,30]),z)
    blue=q([[(770,512),(745,545),(728,585),(738,592),(752,610),(757,650),(770,620),(790,560),(800,530)],[(935,442),(985,436),(1020,455),(1050,520),(1080,640),(1110,760),(1128,905),(1015,915),(890,905),(772,885),(790,800),(880,760),(945,740),(948,690),(905,645),(870,642),(835,665),(835,640),(870,575),(890,520),(910,470)],
        [(0,604),(60,597),(150,600),(200,625),(228,670),(262,725),(290,745),(380,742),(430,758),(445,800),(480,830),(490,880),(480,960),(440,1010),(360,1100),(280,1140),(0,1140)]],2)
    col=INK*(1-blue[...,None])+np.array([26,68,190.])*blue[...,None]
    # the balance is nearly lost in the shadow, so its lines are cut again
    m=np.zeros(L.shape,np.uint8)
    for w_,p in((3,[(536,634),(632,633)]),(2,[(540,635),(528,732)]),(2,[(540,635),(553,732)]),(2,[(632,634),(622,730)]),(2,[(632,634),(646,730)]),(4,[(526,733),(540,736),(555,733)]),(4,[(620,731),(633,734),(648,731)]),(2,[(585,633),(586,606)])): cv2.polylines(m,[np.round((np.array(p,float)-(8,30))*f*16).astype(np.int32)],False,255,w_+1,cv2.LINE_AA,4)
    halo=blur(cv2.dilate(m,np.ones((9,9)))/255.,2); k=k*(1-halo*.9); k=np.maximum(k,m/255.)
    return k,col
if __name__=='__main__':
    k,col=balance(); a=lines_only(k,col,'balance',1300); p=Image.new('RGB',a.size,(239,236,227)); p.paste(a,(0,0),a); p.save('/home/user/art/v-balance.png')
