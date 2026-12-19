import numpy as np
from PIL import Image
from scipy import ndimage as nd
def cutout(path):
    im=Image.open(path).convert('RGB');a=np.asarray(im).astype(np.int16)
    mn=a.min(2);mx=a.max(2);sat=mx-mn
    cand=(mn>226)&(sat<24)
    lab,n=nd.label(cand)
    border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(border))
    # uzavreté biele diery (medzi rukou a telom): veľmi čisto biele a dosť veľké
    if n:
        idx=np.arange(1,n+1);mean=nd.mean(mn,lab,idx);sz=nd.sum(cand,lab,idx);ms=nd.mean(sat,lab,idx)
        holes=idx[(mean>249)&(sz>40)&(ms<5)]
        bg|=np.isin(lab,holes)
    fg=~bg
    alpha=fg.astype(np.float32)
    edge=bg&nd.binary_dilation(fg,iterations=2)
    alpha[edge]=np.clip((255-mn[edge])/40.0,0,1)
    alpha=nd.gaussian_filter(alpha,0.6)*np.maximum(fg,edge|fg)
    alpha[fg]=np.maximum(alpha[fg],0.0)
    alpha=np.where(fg,np.maximum(alpha,nd.gaussian_filter(fg.astype(np.float32),0.6)),alpha)
    out=np.dstack([a.astype(np.uint8),(np.clip(alpha,0,1)*255).astype(np.uint8)])
    return Image.fromarray(out,'RGBA')
if __name__=='__main__':
    import sys
    for p in sys.argv[1:-1]:
        cutout(p).save(sys.argv[-1]+'/'+p.split('/')[-1])
