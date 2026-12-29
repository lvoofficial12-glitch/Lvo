# Débruite chaque calque de lampe séparément (OIDN) et le garde en lumière linéaire
import ctypes as C,numpy as np,OpenEXR,sys,glob,os
Lb='/home/claude/ve/lib/python3.13/site-packages/bpy/lib/'
for f in glob.glob(Lb+'*tbb*.so*'):
    try: C.CDLL(f,C.RTLD_GLOBAL)
    except OSError: pass
O=C.CDLL(Lb+'libOpenImageDenoise.so.2'); V=C.c_void_p; Z=C.c_size_t
for n in('oidnNewDevice','oidnNewFilter','oidnNewBuffer','oidnGetBufferData'): getattr(O,n).restype=V
O.oidnNewDevice.argtypes=[C.c_int]; O.oidnCommitDevice.argtypes=[V]; O.oidnNewFilter.argtypes=[V,C.c_char_p]; O.oidnSetSharedFilterImage.argtypes=[V,C.c_char_p,V,C.c_int,Z,Z,Z,Z,Z]; O.oidnSetFilterBool.argtypes=[V,C.c_char_p,C.c_bool]; O.oidnCommitFilter.argtypes=[V]; O.oidnExecuteFilter.argtypes=[V]; O.oidnReleaseFilter.argtypes=[V]; O.oidnGetDeviceError.argtypes=[V,C.POINTER(C.c_char_p)]
dev=O.oidnNewDevice(1); O.oidnCommitDevice(dev)
def filtre(c,a=None,n=None,hdr=True,propre=False):
    c=np.ascontiguousarray(c,np.float32); o=np.empty_like(c); h,w=c.shape[:2]; f=O.oidnNewFilter(dev,b'RT')
    nom=b'color'
    for k,i in((nom,c),(b'albedo',a),(b'normal',n),(b'output',o)):
        if i is not None: O.oidnSetSharedFilterImage(f,k,i.ctypes.data,3,w,h,0,0,0)
    O.oidnSetFilterBool(f,b'hdr',hdr); O.oidnSetFilterBool(f,b'cleanAux',propre); O.oidnCommitFilter(f); O.oidnExecuteFilter(f); e=C.c_char_p(); 
    if O.oidnGetDeviceError(dev,C.byref(e)): print('OIDN',e.value)
    O.oidnReleaseFilter(f); return o
def lire(f):
    x=OpenEXR.File(f,separate_channels=True); ch={}
    for p in x.parts: ch.update({k:v.pixels for k,v in p.channels.items()})
    return ch
def rvb(ch,nom):
    k=[q for q in ch if ('.'+nom+'.') in ('.'+q)]; g=lambda *c:[q for q in k if q.rsplit('.',1)[1] in c][0]
    return np.dstack([ch[g('R','X')],ch[g('G','Y')],ch[g('B','Z')]]).astype(np.float32)
if __name__=='__main__':
    ch=lire(sys.argv[1]); print(sorted({k.rsplit('.',1)[0] for k in ch})); al=rvb(ch,'Denoising Albedo'); no=rvb(ch,'Denoising Normal')
    noms=sorted({k.rsplit('.',1)[0].split('Combined_')[1] for k in ch if 'Combined_' in k}); d=sys.argv[2]; os.makedirs(d,exist_ok=True)
    pk=[k for k in ch if 'Denoising Depth' in k]
    if pk: z=np.asarray(ch[pk[0]],np.float32); np.save(f'{d}/PROF.npy',np.dstack([z,z,z]).astype(np.float16))
    for g in noms: r=filtre(rvb(ch,'Combined_'+g),al,no); np.save(f'{d}/{g}.npy',np.maximum(r,0).astype(np.float16)); print(g,float(r.mean()),float(r.max()))
