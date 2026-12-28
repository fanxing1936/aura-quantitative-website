# One print treatment for every painting: tone becomes swelling engraved lines that bend with the form, edges become cut lines.
import cv2,numpy as np
def sm(x,a,b): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def blur(x,s): return cv2.GaussianBlur(x.astype(np.float32),(0,0),s)
def even(L,clip=2.5,grid=8): # local contrast, 0..1 in and out
    return cv2.createCLAHE(clip,(grid,grid)).apply((np.clip(L,0,1)*65535).astype(np.uint16)).astype(np.float32)/65535
def screen(D,period,angle,bend=2.2,wave=.5,form=6,cross=None,ss=2):
    """D darkness 0..1 -> ink 0..1. Line thickness carries the tone, bend pushes the lines along the form."""
    h,w=D.shape; d=cv2.resize(D.astype(np.float32),(w*ss,h*ss),interpolation=cv2.INTER_CUBIC); y,x=np.mgrid[0:h*ss,0:w*ss].astype(np.float32)/ss
    f=cv2.resize(blur(D,form),(w*ss,h*ss)); a=np.deg2rad(angle); u=(-x*np.sin(a)+y*np.cos(a)); v=(x*np.cos(a)+y*np.sin(a))
    ph=u/period+bend*f+wave*np.sin(v/period/9+u/period/31)*.25
    tri=np.abs((ph%1)*2-1) # 0 at the middle of a line
    soft=1.1/period
    ink=np.clip((np.clip(d,0,1)*1.04-tri)/soft+.5,0,1)*sm(d,.03,.09)
    if cross:
        lo,a2=cross; a=np.deg2rad(a2); u=(-x*np.sin(a)+y*np.cos(a)); tri=np.abs(((u/period-bend*f)%1)*2-1); k=np.clip((d-lo)/(1-lo),0,1)
        ink=np.maximum(ink,np.clip((k-tri)/soft+.5,0,1)*(k>0.02))
    return cv2.resize(ink,(w,h),interpolation=cv2.INTER_AREA)
def dark(L,r): # thin dark lines, 0..1 contrast
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(r,r)); return cv2.morphologyEx(L.astype(np.float32),cv2.MORPH_CLOSE,k)-L
def light(L,r): return dark(1-L,r)
def keep(m,n): # drop specks smaller than n pixels
    q,lab,st,_=cv2.connectedComponentsWithStats((m>0).astype(np.uint8),connectivity=8); ok=st[:,4]>=n; ok[0]=False; return ok[lab]
def poly(sh,ps,scale,off,soft=1.0):
    m=np.zeros(sh,np.uint8)
    for p in ps: cv2.fillPoly(m,[np.round((np.array(p,float)-off)*scale*16).astype(np.int32)],255,cv2.LINE_AA,4)
    return blur(m/255.,soft)
