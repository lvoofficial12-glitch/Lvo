// Le cheveu : une tresse à trois mèches dessinée fibre par fibre (partagée par l'accueil, la grande tresse et le composeur).
export const BRUIT = `float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`;
// u : -1.9..1.9 en travers, s : longueur en demi-largeurs, g : graine, bo : 0 tresse → 1 mèche libre, tis : 1 tressé → 0 pas encore tressé
export const MECHE = `
const vec3 OMBRE=vec3(.06,.03,.012);
vec4 meche(float u,float s,float g,float bo,float tis,vec3 col,vec3 L,vec3 cR,float rA,float net){
  float ph=s*1.36+g*20.,h=-9.,h2=-9.,xk=0.,dk=0.,kk=0.;
  for(int i=0;i<3;i++){float fi=float(i),f=ph+fi*2.0943951;float x=mix((fi-1.)*.74+.10*sin(s*.35+fi*2.),.47*sin(f),tis),z=.34*sin(2.*f)*tis,R=mix(.40,.53,tis),e=(u-x)/R;
    if(abs(e)<1.){float hh=z+.42*sqrt(1.-e*e);if(hh>h){h2=h;h=hh;xk=e;dk=.47*cos(f)*1.36*tis;kk=fi;}else if(hh>h2)h2=hh;}}
  float e2=u/.92,hb=abs(e2)<1.?.5*sqrt(1.-e2*e2):-9.;
  float couv=mix(h>-5.?1.:0.,hb>-5.?1.:0.,step(.5,bo));
  // petits cheveux qui dépassent
  float fz=0.;if(net>.45){float q=s*.55+u*sign(u)*1.9;float a=h1(vec2(floor(q*3.),floor(g*91.)+sign(u)));float d=abs(fract(q*3.)-.5);fz=step(.72,a)*(1.-smoothstep(.0,.055+.02*a,d))*(1.-smoothstep(1.02,1.22+.35*a,abs(u)))*net;}
  if(couv<.5){float om=.46*exp(-pow(max(0.,abs(u-.30)-.72)*1.5,2.)*1.6)*(1.-smoothstep(.75,1.86,abs(u)));vec3 cf=mix(col*.8,cR,rA*.6);float al=max(om,fz*.55);return vec4(mix(OMBRE,cf,fz*.55/max(al,.001)*step(.001,fz)),al);}
  float ax=mix(xk,e2,bo),dir=mix(dk,0.,bo),lon=s*.9;
  vec2 q=vec2(ax*7.+kk*17.+g*90.,lon*.55-ax*1.2);
  float f1=n2(q*vec2(1.6,1.)),f2=n2(q*vec2(4.4,1.5)+9.),f3=n2(q*vec2(9.5,2.2)+31.);float fb=mix(.5,f1*.42+f2*.36+f3*.22,min(net,1.));if(net>1.){float f4=n2(q*vec2(24.,1.3)+53.),f5=n2(q*vec2(52.,2.6)+71.);fb=fb*.46+f4*.32+f5*.22;f2=mix(f2,f4,.6);net=1.;}
  vec3 n=normalize(vec3(ax*1.15+(f2-.5)*.45*net,mix(-dir*.35,0.,bo),sqrt(max(.02,1.-ax*ax))));
  float dif=max(dot(n,L),0.);vec3 T3=normalize(vec3(dir,-1.,.0)+n*(f1-.5)*.35);vec3 Hh=normalize(L+vec3(0,0,1));
  float tl=dot(T3,Hh),s1=pow(sqrt(max(0.,1.-tl*tl)),46.)*pow(max(dot(n,Hh),0.),7.),tl2=dot(normalize(T3+n*.16),Hh),s2=pow(sqrt(max(0.,1.-tl2*tl2)),14.)*pow(max(dot(n,Hh),0.),3.);
  float cr=mix(smoothstep(0.,.22,h-max(h2,-.35)),1.,bo);
  float bord=smoothstep(1.03,.60,abs(u))*.55+.45;float lu=dot(col,vec3(.3,.59,.11));
  vec3 teinte=col*mix(vec3(1.),vec3(1.10,.97,.86),(f1-.5)*2.*net);
  vec3 c=teinte*(.20+1.02*dif)*(.46+1.0*fb)*mix(.26,1.,cr)*bord;
  c+=(vec3(1.,.90,.74)*(.10+.30*lu)*s1*1.5+teinte*s2*.95)*(.25+1.5*fb*fb)*mix(.35,1.,cr);
  float rr=pow(smoothstep(.35,1.,abs(u+.08)),2.2)*(.35+.9*fb);c+=cR*rr*rA*mix(.45,1.,cr);
  float al=mix(smoothstep(-.42,-.22,h),smoothstep(1.,.90,abs(e2)),step(.5,bo));
  return vec4(c,al);}
// bijou : anneau doré ou perle ; retourne a=0 si rien
vec4 bijou(float u,float d,float ha,vec3 L,vec3 teinte,float perle){d+=mix(.30,0.,perle)*u*u;
  float w=mix(1.10,1.28*sqrt(max(0.,1.-pow(d/ha,2.))),perle);if(abs(d)>ha||abs(u)>w)return vec4(0.);
  vec3 n=normalize(vec3(u/w*1.05,mix(0.,-d/ha,perle)+mix(d/ha*.55*step(.6,abs(d/ha)),0.,perle),sqrt(max(.03,1.-(u/w)*(u/w)-perle*.8*(d/ha)*(d/ha)))));
  float df=max(dot(n,L),0.),sp=pow(max(dot(n,normalize(L+vec3(0,0,1))),0.),34.),ev=smoothstep(.15,.0,abs(n.x+.52))*.7+smoothstep(.12,.0,abs(n.x-.62))*.35;
  float gr=mix(.82+.18*step(.35,abs(sin(d/ha*7.5))),1.,perle);
  return vec4(teinte*(.22+.85*df+ev)*gr+vec3(1.,.95,.82)*sp*.95,1.);}`;
