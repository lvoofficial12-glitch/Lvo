from cut import full,mask
import numpy as np,cv2
from PIL import Image
f=full(17006168);m=mask(f);r=Image.fromarray(np.dstack([np.asarray(f),m]));r=r.crop(Image.fromarray(m).point(lambda v:255*(v>60)).getbbox());r=r.resize((900,r.height*900//r.width),1);r.save('/home/claude/lvo/m120/img/q-assis.webp',quality=82);print(r.size)
