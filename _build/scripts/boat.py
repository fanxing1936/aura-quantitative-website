# The page for a wrong address: Cole's man in a boat with no tiller, printed in cream on the blue. Lines are the light.
# man.jpg: the painting from nga.gov, 3200 by 2105
from engrave import *; from PIL import Image
im=cv2.imread('man.jpg')[...,::-1].astype(np.float32)/255; x0,x1,y0,y1=752,1912,1346,2105; c=im[y0:y1,x0:x1]; W=2200; s=W/c.shape[1]; c=cv2.resize(c,(W,round(c.shape[0]*s)),interpolation=cv2.INTER_CUBIC); h,w=c.shape[:2]
L=c@np.array([.42,.48,.10],np.float32); g=np.clip(L,0,1)**.5; e=even(blur(g,2),3.2,6); t=np.clip(g*.75+e*.62-.40,0,1); t=np.where(t>.66,.66+(t-.66)*.8,t)
y,x=np.mgrid[0:h,0:w].astype(np.float32); X=x/s+x0; Y=y/s+y0
# the boat and the man are small: they are cut out by hand, lit by their red and gold, and stand in a pool of darker water
O=np.array([x0,y0]); MAN=[(956,1570),(966,1566),(980,1570),(987,1582),(990,1594),(1000,1590),(1007,1596),(1012,1612),(1022,1620),(1031,1642),(1028,1658),(1018,1661),(1010,1660),(1012,1690),(1022,1710),(1031,1717),(1038,1735),(1044,1752),(1040,1760),(1000,1757),(980,1762),(962,1778),(943,1768),(956,1748),(956,1738),(930,1730),(925,1722),(932,1712),(948,1706),(960,1685),(962,1660),(954,1642),(950,1625),(954,1616),(962,1612),(964,1602),(948,1600),(948,1582)]
BOAT=[(870,1678),(880,1673),(908,1684),(910,1706),(902,1712),(890,1700),(890,1722),(905,1748),(922,1758),(960,1748),(1040,1756),(1072,1764),(1090,1766),(1104,1780),(1150,1788),(1172,1780),(1200,1768),(1240,1770),(1246,1758),(1190,1748),(1126,1742),(1150,1733),(1236,1729),(1256,1738),(1270,1723),(1286,1726),(1288,1746),(1302,1738),(1310,1726),(1310,1704),(1327,1704),(1327,1734),(1314,1738),(1304,1754),(1284,1762),(1276,1782),(1262,1808),(1240,1834),(1200,1856),(1140,1862),(1040,1852),(950,1838),(905,1820),(874,1795),(872,1750),(868,1710)]
man=poly(L.shape,[MAN],s,O,1.5); hull=poly(L.shape,[BOAT],s,O,1.5); both=np.maximum(man,hull); pool=np.clip(blur(both,26)*2.0,0,1)*(1-both)
R=blur(c[...,0],1.2)**.62; r2=blur(c.max(2),1.0)**.7
def full(v,m): a,b=np.percentile(v[m>.9],[2,98]); return np.clip((v-a)/(b-a),0,1)
HAIR=[(946,1600),(948,1582),(956,1569),(968,1566),(974,1570),(964,1574),(960,1586),(964,1600),(972,1601),(984,1592),(990,1596),(982,1604),(962,1604)]; um=(.52+.46*full(blur(c@np.array([.62,.30,.08],np.float32),1.6)**.6,man))*(1-.9*poly(L.shape,[HAIR],s,O,2)); uh=.05+.93*full(r2,hull)**1.05
t=t*(1-pool*.62)
k=screen(t,9.6,-7,bend=3.0,form=16,wave=1.0)
k*=1-sm(dark(blur(g,1.6),21),.05,.12)*.9; k=np.maximum(k,sm(light(blur(g,1.6),19),.06,.14)*.95*(1-pool*.7)); k*=1-both
fig=screen(um,5.8,64,bend=.8,form=18,wave=.3)*(1-sm(dark(R,25),.06,.15)*.95); shp=screen(uh,5.4,-38,bend=.9,form=12,wave=.3)*(1-sm(dark(r2,17),.06,.15)*.95); shp=np.maximum(shp,sm(light(r2,13),.08,.18))
k=np.maximum(k,shp*hull*(1-man)); k=k*(1-man)+fig*man
edge=lambda m:np.clip(1-np.abs(m-.5)*2,0,1); k=np.maximum(k,edge(blur(hull,1.6))*(1-man)*.95); k=np.maximum(k,edge(blur(man,1.4))*.95)
rng=np.random.default_rng(8); n=sum(a*cv2.resize(rng.normal(size=(h//q+2,w//q+2)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC) for q,a in((170,13),(56,6),(17,4)))
m=sm(np.minimum.reduce([x,y,w-x,h-y])+n,36,42); W2=1200
a=Image.fromarray(np.dstack([np.ones(k.shape+(3,))*np.array([243,239,228.]),k*m*255]).astype('uint8'),'RGBA').resize((W2,round(W2*h/w)),1); a.save('adrift.webp',quality=50,alpha_quality=48,method=6)
p=Image.new('RGB',a.size,(26,68,190)); p.paste(a,(0,0),a); p.save('v.png'); print(a.size)
