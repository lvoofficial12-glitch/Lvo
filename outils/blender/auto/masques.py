import cv2,numpy as np,sys
N=['capot','parechocs','ailes','retros','portes','toit','arriere','bas']
def panneaux(k):
    a=cv2.imread(f'out/id-{k}.png',-1).astype(np.float32)/65535; r,g,b=a[...,2],a[...,1],a[...,0]
    x=g*2.4-1.2; y=b*5.2-2.6; e=r>.74; z=(r-.75)/.25*1.2; i=(r*10).round().astype(int)
    M={}
    n=e|(i==2)&~e
    capot=e&(np.abs(x)<.79)&(z>.655)&(y>-2.32)
    pc=e&~capot&(y<-1.93)&(z<=.655)
    M['capot']=capot|(i==2); M['parechocs']=pc|((i==7)&~e&(y<-1.75)); M['ailes']=(e&~capot&~pc)|((i==5)&(np.abs(x)>.93))
    M['retros']=i==3; M['portes']=i==4; M['toit']=(i==5)&(np.abs(x)<=.93); M['arriere']=i==6; M['bas']=(i==7)&~e&(y>=-1.75)
    return M,x,y
if __name__=='__main__':
    k=sys.argv[1]; M,x,y=panneaux(k); im=cv2.imread(f'out/{k}-noir-brillant.png'); H,W=im.shape[:2]; o=im.astype(np.float32)
    C=[(60,60,255),(60,200,255),(60,255,90),(255,60,255),(255,160,40),(255,255,60),(160,90,255),(200,200,200)]
    for n,c in zip(N,C):
        m=cv2.resize(M[n].astype(np.float32),(W,H),interpolation=cv2.INTER_AREA)[...,None]*.45; o=o*(1-m)+np.float32(c)*m
    cv2.imwrite(f'/tmp/m-{k}.jpg',np.vstack([im,o.astype(np.uint8)]))
