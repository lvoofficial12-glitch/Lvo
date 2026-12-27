import onnxruntime as ort,numpy as np,cv2,subprocess,io,os
from PIL import Image
s=ort.InferenceSession('isnet.onnx',providers=['CPUExecutionProvider']);inn=s.get_inputs()[0]
def full(x,w=2400):
    f=f'full/{x}.jpg';os.makedirs('full',exist_ok=True)
    if not os.path.exists(f):
        r=subprocess.run(['curl','-s','-m','90',f'https://images.pexels.com/photos/{x}/pexels-photo-{x}.jpeg?auto=compress&cs=tinysrgb&w={w}'],capture_output=True).stdout;open(f,'wb').write(r)
    return Image.open(f).convert('RGB')
def mask(im):
    n=inn.shape[2] if isinstance(inn.shape[2],int) else 1024
    a=np.asarray(im.resize((n,n),Image.BILINEAR),np.float32)/255-.5
    o=s.run(None,{inn.name:a.transpose(2,0,1)[None]})[0].squeeze();o=(o-o.min())/(o.max()-o.min()+1e-6)
    return cv2.resize((o*255).astype('uint8'),im.size,interpolation=cv2.INTER_CUBIC)
if __name__=='__main__':
    T=[]
    for x in '40864545 31116124 38594732 32421566 36238391 27860686 4392068 8634756 17249099 14537677 29978688 15814322 6111931 24289213'.split():
        im=full(x);m=mask(im);r=im.copy();r=Image.composite(im,Image.new('RGB',im.size,(255,0,255)),Image.fromarray(m));r.thumbnail((380,380));T.append((x,im.size,r))
    for x in '11324518 7119222 9872916'.split():
        im=Image.open(f'/home/claude/lvo/m120/img/{x}.webp').convert('RGB');m=mask(im);Image.fromarray(m).save(f'mask-{x}.png');r=Image.composite(im,Image.new('RGB',im.size,(255,0,255)),Image.fromarray(m));r.thumbnail((380,380));T.append((x,im.size,r))
    S=Image.new('RGB',(5*390,4*390))
    for n,(x,z,r) in enumerate(T): S.paste(r,(n%5*390,n//5*390));print(n,x,z)
    S.save('/tmp/q.jpg')
