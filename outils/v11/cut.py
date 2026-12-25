import onnxruntime as ort,numpy as np,cv2,sys
s=ort.InferenceSession('isnet.onnx',providers=['CPUExecutionProvider'])
def mask(im):
  h,w=im.shape[:2];x=cv2.resize(im[:,:,::-1],(1024,1024)).astype(np.float32)/255-.5
  y=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0][0,0];y=(y-y.min())/(y.max()-y.min());return cv2.resize(y,(w,h))
for a in sys.argv[1:]:
  im=cv2.imread(f'raw/{a}.jpg');m=mask(im);cv2.imwrite(f'cut/{a}.png',np.dstack([im,(m*255).astype(np.uint8)]))
  cv2.imwrite(f'cut/{a}-v.jpg',(im*m[...,None]+40*(1-m[...,None])).astype(np.uint8))
