#include <stdio.h>
#include <stdlib.h>
int main(int n,char**a){long S=atol(a[3]);unsigned char*x=malloc(S),*y=malloc(S);FILE*p=popen(a[1],"r"),*q=popen(a[2],"r");while(fread(x,1,S,p)==S&&fread(y,1,S,q)==S){for(long i=0;i<S;i++){int v=x[i]+2*((int)y[i]-128);x[i]=v<0?0:v>255?255:v;}fwrite(x,1,S,stdout);}return 0;}
