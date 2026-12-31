from PIL import Image
O='/home/claude/lvo/m120/img/'
def S(im,n,w,q=74,s=900):
    im.save(O+n+'.webp',quality=q,method=5) if im.width<=w else im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).save(O+n+'.webp',quality=q,method=5)
    if s: im.resize((s,round(im.height*s/im.width)),Image.LANCZOS).save(O+n+'-s.webp',quality=66,method=5)
    print(n,im.size)
def cr(im,x0,y0,x1,y1): w,h=im.size;return im.crop((int(x0*w),int(y0*h),int(x1*w),int(y1*h)))
