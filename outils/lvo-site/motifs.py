# Motifs LVO : courbes de niveau dont le relief est une lettre du logo. python3 motifs.py -> lvo-site/img/m/*.svg
import numpy as np, contourpy, cv2, os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../lvo-site/img/m/')
def formes(q,W,H,h,cx,cy):
    im=np.zeros((H,W),np.uint8);s=h/40
    larg=dict(L=35,V=50,O=48);tot=sum(larg[c] for c in q)+0*(len(q)-1);x=cx-tot*s/2
    for c in q:
        P=lambda a:(np.array([[x+u*s,cy-h/2+v*s] for u,v in a])*16).astype(np.int32)
        if c=='L':cv2.fillPoly(im,[P([(0,0),(14,0),(14,28),(35,28),(35,40),(0,40)])],255,cv2.LINE_8,4)
        if c=='V':cv2.fillPoly(im,[P([(0,0),(15.5,0),(25,24.5),(34.5,0),(50,0),(33.5,40),(16.5,40)])],255,cv2.LINE_8,4)
        if c=='O':
            def rr(a,b,w,hh,r):
                t=np.linspace(0,np.pi/2,14);p=[]
                for X,Y,d in((a+w-r,b+r,-np.pi/2),(a+w-r,b+hh-r,0),(a+r,b+hh-r,np.pi/2),(a+r,b+r,np.pi)):p+=[(X+r*np.cos(d+u),Y+r*np.sin(d+u)) for u in t]
                return P(p)
            cv2.fillPoly(im,[rr(0,0,48,40,12)],255,cv2.LINE_8,4);cv2.fillPoly(im,[rr(14,12.5,20,15,3)],0,cv2.LINE_8,4)
        x+=larg[c]*s
    return im
def bruit(W,H,g,sem):
    r=np.random.default_rng(sem);o=np.zeros((H,W),np.float32)
    for k,a in((g,1),(g*2,.45)):o+=a*cv2.resize(r.standard_normal((k*H//W+3,k+3)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
    return cv2.GaussianBlur(o,(0,0),W/60)
def fait(nom,q,W,H,h,cx,cy,pas,sem,n,c1,c2,amp=1.):
    k=2;w,hh=W//k,H//k;im=formes(q,w,hh,h/k,cx/k,cy/k)
    d=cv2.distanceTransform(255-im,cv2.DIST_L2,cv2.DIST_MASK_PRECISE)-cv2.distanceTransform(im,cv2.DIST_L2,cv2.DIST_MASK_PRECISE);d=d*k
    b=bruit(w,hh,6,sem);loin=np.clip(np.maximum(d,0)/(h*.55),0,1);f=cv2.GaussianBlur(d,(0,0),7)+b*loin*pas*3.4*amp
    G=contourpy.contour_generator(z=f,line_type='Separate');out=[]
    for i in range(-1,n):
        for l in G.lines(1+i*pas*(1+i*.035)):
            if len(l)<30:continue
            ferme=np.hypot(*(l[0]-l[-1]))<3;a=cv2.approxPolyDP((l*k).astype(np.float32).reshape(-1,1,2),.8,False).reshape(-1,2);a=np.vstack([a,a[:1]]) if ferme and np.hypot(*(a[0]-a[-1]))>.5 else a
            if len(a)<4:continue
            m=(a[:-1]+a[1:])/2;F=lambda p:f'{p[0]:.0f} {p[1]:.0f}'
            s='M'+F(m[0])+''.join('Q'+F(a[j])+' '+F(m[j]) for j in range(1,len(m)))
            if ferme:s+='Q'+F(a[-1])+' '+F(m[0])
            out.append((i,s))
    p=''.join(f'<path d="{"".join(s for j,s in out if j==i)}" stroke-width="{2.6 if i<1 else 1.5}" opacity="{max(.22,1-max(i,0)*.055):.2f}"/>' for i in range(-1,n) if any(j==i for j,_ in out))
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" fill="none"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="{H}" x2="{W}" y2="0"><stop stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient><radialGradient id="r"><stop offset=".62" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="m"><rect width="{W}" height="{H}" fill="url(#r)"/></mask></defs><g stroke="url(#g)" mask="url(#m)">{p}</g></svg>'
    open(R+nom+'.svg','w').write(s);print(nom,len(s)//1024,'ko')
B=('#7FA2FF','#9FF3FF');C=('#1F35F0','#0FB3CC')
fait('lvo','LVO',2400,1300,430,1200,650,34,3,20,*B)
fait('l','L',1500,1200,560,560,640,36,5,18,*B)
fait('v','V',1700,1200,620,980,560,38,8,18,*B)
fait('o','O',1500,1200,520,800,600,36,11,18,*B)
fait('v-c','V',1700,1200,620,980,560,38,8,18,*C)
fait('o-c','O',1500,1200,520,800,600,36,14,18,*C)
