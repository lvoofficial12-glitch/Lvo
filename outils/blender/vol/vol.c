// vol fluide : recree la vue exacte du drone entre deux images calculees (couleur + profondeur + camera)
// usage: vol dossier N_images W H sortieW sortieH nb_images_video  > rgb24
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
typedef struct{float c[3],R[9];}Cam; // R lignes : monde = R*cam+c
static int N,W,H,OW,OH,NF;static float F,SH,A,HMAX;static Cam*K;static int*have;static float BB[6];static int PLAT;static unsigned char**RGB;static float**D;
static void load(const char*d,int k){char f[512];if(RGB[k])return;RGB[k]=malloc(W*H*3);D[k]=malloc(4L*W*H);sprintf(f,"%s/c%03d.rgb",d,k);FILE*p=fopen(f,"rb");if(fread(RGB[k],1,W*H*3,p)!=W*H*3)exit(3);fclose(p);sprintf(f,"%s/d%03d.f32",d,k);p=fopen(f,"rb");if(fread(D[k],4,W*H,p)!=W*H)exit(4);fclose(p);}
static inline void proj(const Cam*C,const float*w,float*u,float*v,float*z){float a=w[0]-C->c[0],b=w[1]-C->c[1],c=w[2]-C->c[2];const float*R=C->R;float X=R[0]*a+R[3]*b+R[6]*c,Y=R[1]*a+R[4]*b+R[7]*c,Z=-(R[2]*a+R[5]*b+R[8]*c);*z=Z;*u=.5f-SH+F*X/Z;*v=.5f-F*A*Y/Z;} // v vers le bas
static inline float dep(int k,float u,float v){float X=u*W-.5f,Y=v*H-.5f;if(X<0)X=0;if(Y<0)Y=0;if(X>W-1.001f)X=W-1.001f;if(Y>H-1.001f)Y=H-1.001f;int x=X,y=Y;const float*p=D[k]+y*(long)W+x;float a=p[0],b=p[1],e=p[W],f=p[W+1],mn=fminf(fminf(a,b),fminf(e,f)),mx=fmaxf(fmaxf(a,b),fmaxf(e,f)),fx=X-x,fy=Y-y;if(mx-mn<.012f*mn)return (a*(1-fx)+b*fx)*(1-fy)+(e*(1-fx)+f*fx)*fy;return fy<.5f?(fx<.5f?a:b):(fx<.5f?e:f);}
static inline float diff(int k,const float*o,const float*r,float t){float w[3]={o[0]+r[0]*t,o[1]+r[1]*t,o[2]+r[2]*t},u,v,z;proj(&K[k],w,&u,&v,&z);return z-dep(k,u,v);}
#ifndef PAS
#define PAS 60
#endif
static float cherche(int k,const float*o,const float*r,float*uv,float*t,int*cach){float rz=r[2]<-.02f?r[2]:-.02f,k0=(HMAX-o[2])/rz,k1=(.07f-o[2])/rz;if(k0<.5f)k0=.5f;for(int a=0;a<3;a++){float iv=fabsf(r[a])<1e-6f?1e6f:1/r[a],p=(BB[2*a]-o[a])*iv,q=(BB[2*a+1]-o[a])*iv;k0=fmaxf(k0,fminf(p,q));k1=fminf(k1,fmaxf(p,q));}float av=k0,kb=k1,ok=0;int dv=1;*cach=0;
 for(int i=0;i<=PAS&&k0<k1;i++){float q=k0+(k1-k0)*i/PAS,x=diff(k,o,r,q);if(x>=0&&dv){float lo=av,hi=q;for(int e=0;e<8;e++){float m=.5f*(lo+hi);if(diff(k,o,r,m)>=0)hi=m;else lo=m;}if(fabsf(diff(k,o,r,hi))<.10f){kb=hi;ok=1;break;}}if(x>=0)*cach=1;dv=x<0;av=q;}
 int plan=0;if(ok<.5f){kb=-o[2]/rz;plan=1;}float w[3]={o[0]+r[0]*kb,o[1]+r[1]*kb,o[2]+r[2]*kb},z;proj(&K[k],w,uv,uv+1,&z);float pr=1e9,e=2.f/W,g=2.f/H;for(int i=0;i<4;i++){float s=dep(k,uv[0]+(i==0?e:i==1?-e:0),uv[1]+(i==2?g:i==3?-g:0));if(s<pr)pr=s;}if(plan)ok=fabsf(z-dep(k,uv[0],uv[1]))<.10f+.004f*z;if(z-pr>.3f+.012f*z)ok*=.04f;*t=kb;return ok;}
static inline float bord(float u,float v){float a=fminf(fminf(u,1-u),fminf(v,1-v));a=(a+.002f)/.012f;return a<0?0:a>1?1:a;}
static inline void bil(int k,float u,float v,float*c){float x=u*W-.5f,y=v*H-.5f;if(x<0)x=0;if(y<0)y=0;if(x>W-1.001f)x=W-1.001f;if(y>H-1.001f)y=H-1.001f;int i=x,j=y;float a=x-i,b=y-j;unsigned char*p=RGB[k]+3*(j*(long)W+i),*q=p+3*W;for(int n=0;n<3;n++)c[n]=(p[n]*(1-a)+p[n+3]*a)*(1-b)+(q[n]*(1-a)+q[n+3]*a)*b;}
static void sable(int k,float U,float V,const Cam*C,float g,float*S){for(int i=0;i<44;i++){float h=i*2.4f,l=.0028f+.00085f*i,mu=U+cosf(h)*l,mv=V+sinf(h)*l*A;float X=(mu-.5f+SH)/F,Y=(.5f-mv)/(F*A);const float*R=C->R;float r[3]={R[0]*X+R[1]*Y-R[2],R[3]*X+R[4]*Y-R[5],R[6]*X+R[7]*Y-R[8]};float t=-C->c[2]/(r[2]<-.02f?r[2]:-.02f);if(fabsf(diff(k,C->c,r,t))<.25f){float w[3]={C->c[0]+r[0]*t,C->c[1]+r[1]*t,C->c[2]+r[2]*t},u,v,z,c[3];proj(&K[k],w,&u,&v,&z);bil(k,u,v,c);float p=bord(u,v)*g/(l*l*l)*1e-4f;for(int n=0;n<3;n++)S[n]+=c[n]*p;S[3]+=p;}}}
static int NV,VK[8];
static int loin(const float*o,const float*r,float*c){if(r[2]>-.01f)return 0;float t=-o[2]/r[2],w[3]={o[0]+r[0]*t,o[1]+r[1]*t,0};for(int j=0;j<NV;j++){int k=VK[j];float u,v,z;proj(&K[k],w,&u,&v,&z);if(u<.01f||u>.99f||v<.01f||v>.99f)continue;int ok=fabsf(z-dep(k,u,v))<.10f+.004f*z;for(int q=0;q<8&&ok;q++){float a=q*.785f;if(z-dep(k,u+cosf(a)*5.f/W,v+sinf(a)*5.f/H)>.3f+.012f*z)ok=0;}if(ok){bil(k,u,v,c);return 1;}}return 0;}
int main(int n,char**a){const char*d=a[1];N=atoi(a[2]);W=atoi(a[3]);H=atoi(a[4]);OW=atoi(a[5]);OH=atoi(a[6]);NF=atoi(a[7]);A=(float)W/H;int F0=n>8?atoi(a[8]):0,F1=n>9?atoi(a[9]):NF,boucle=n>10?atoi(a[10]):1;K=calloc(N,sizeof(Cam));have=calloc(N,4);RGB=calloc(N,sizeof(void*));D=calloc(N,sizeof(void*));char f[512];sprintf(f,"%s/cams.txt",d);FILE*p=fopen(f,"r");if(fscanf(p,"%f %f %f",&F,&SH,&HMAX)!=3)return 1;for(int k=0;k<N;k++){if(fscanf(p,"%d",&have[k])!=1)return 1;for(int i=0;i<3;i++)if(fscanf(p,"%f",&K[k].c[i])!=1)return 1;for(int i=0;i<9;i++)if(fscanf(p,"%f",&K[k].R[i])!=1)return 1;}
 {const char*e=getenv("BB");if(!e||sscanf(e,"%f,%f,%f,%f,%f,%f",BB,BB+1,BB+2,BB+3,BB+4,BB+5)!=6)return 9;}
 unsigned char*O=malloc(OW*OH*3);PLAT=getenv("PLAT")!=0;
 for(int fr=F0;fr<F1;fr++){float x=boucle==2?(N-1)*.5f*(1-cosf(6.2831853f*fr/NF)):boucle?(float)fr*N/NF:(float)fr*(N-1)/(NF-1);int per=boucle==1;int i=(int)x;float q=x-i;Cam C;float*Cv=(float*)&C;float w[4]={-.5f*q+q*q-.5f*q*q*q,1-2.5f*q*q+1.5f*q*q*q,.5f*q+2*q*q-1.5f*q*q*q,-.5f*q*q+.5f*q*q*q};for(int m=0;m<12;m++){Cv[m]=0;for(int s=0;s<4;s++){int e=i-1+s;e=per?(e+N)%N:e<0?0:e>=N?N-1:e;Cv[m]+=w[s]*((float*)&K[e])[m];}}
  float*R=C.R,l=0;for(int m=0;m<3;m++)l+=R[3*m]*R[3*m];l=sqrtf(l);for(int m=0;m<3;m++)R[3*m]/=l;float dt=0;for(int m=0;m<3;m++)dt+=R[3*m]*R[3*m+1];l=0;for(int m=0;m<3;m++){R[3*m+1]-=dt*R[3*m];l+=R[3*m+1]*R[3*m+1];}l=sqrtf(l);for(int m=0;m<3;m++)R[3*m+1]/=l;R[2]=R[3]*R[7]-R[6]*R[4];R[5]=R[6]*R[1]-R[0]*R[7];R[8]=R[0]*R[4]-R[3]*R[1];
  int ia=i%N,ib,da=0,db=1;while(!have[ia]){ia=(ia-1+N)%N;da++;}ib=(i+1)%N;if(!per&&i+1>=N)ib=N-1;while(!have[ib]){ib=(ib+1)%N;db++;}float fa=(da+q)/(da+db);load(d,ia);load(d,ib);NV=0;for(int e=1;e<=4;e++){int p=per?(ia-e+N)%N:ia-e,s=per?(ib+e)%N:ib+e;if(p>=0&&have[p]){load(d,p);VK[NV++]=p;}if(s<N&&have[s]){load(d,s);VK[NV++]=s;}}
  for(int k=0;k<N;k++)if(RGB[k]&&k!=ia&&k!=ib){int g=0;for(int j=0;j<NV;j++)g|=VK[j]==k;if(g)continue;free(RGB[k]);free(D[k]);RGB[k]=0;D[k]=0;}
  #pragma omp parallel for schedule(dynamic,8)
  for(int y=0;y<OH;y++)for(int X=0;X<OW;X++){float U=(X+.5f)/OW,V=(y+.5f)/OH,cx=(U-.5f+SH)/F,cy=(.5f-V)/(F*A),r[3]={R[0]*cx+R[1]*cy-R[2],R[3]*cx+R[4]*cy-R[5],R[6]*cx+R[7]*cy-R[8]},ua[2],ub[2],ta,tb;int ha,hb;float oa=cherche(ia,C.c,r,ua,&ta,&ha),ob=cherche(ib,C.c,r,ub,&tb,&hb),wa=(1-fa)*(oa*bord(ua[0],ua[1])+2e-3f),wb=fa*(ob*bord(ub[0],ub[1])+2e-3f),e=ta-tb;
   if(fminf(oa,ob)>.005f&&fabsf(e)>.35f){if(e>0){if(ha)wa*=.01f;else wb*=.01f;}else{if(hb)wb*=.01f;else wa*=.01f;}}
   float c[3],S[4]={0};if(fmaxf(oa,ob)<.3f){if(loin(C.c,r,c)){S[3]=1;for(int m=0;m<3;m++)S[m]=c[m];}else{sable(ia,U,V,&C,1-fa,S);sable(ib,U,V,&C,fa,S);}}if(S[3]>1e-5f)for(int m=0;m<3;m++)c[m]=S[m]/S[3];else{float ca[3],cb[3];bil(ia,ua[0],ua[1],ca);bil(ib,ub[0],ub[1],cb);for(int m=0;m<3;m++)c[m]=(ca[m]*wa+cb[m]*wb)/(wa+wb);}
   float hx=U-.5f,hy=V-.5f,vg=PLAT?1.f:1.04f-(hx*hx+hy*hy)*.62f;for(int m=0;m<3;m++){float z=c[m]*vg+.5f;O[3*(y*OW+X)+m]=z>255?255:z;}}
  fwrite(O,1,OW*OH*3,stdout);fflush(stdout);}
 return 0;}
