# Rozreže Grokov sheet (bunky 240×512 na bielom) na samostatné snímky 512×512 na bielom pozadí,
# postavu zmenší jednou mierkou pre celý sheet (zachová pohupovanie) a päty dá na y=481, stred na x=256.
# Použitie: python3 slicesheet.py tor-chlapec/sheet-plizenie.png tor-plizenie 368
import sys,os,numpy as np
from PIL import Image
def slice_sheet(path,prefix,target,cell=240,feet=481):
    im=Image.open(path).convert('RGB');a=np.asarray(im);n=im.width//cell;boxes=[]
    for i in range(n):
        c=a[:,i*cell:(i+1)*cell];ink=c.min(2)<235;ys=np.where(ink.any(1))[0];xs=np.where(ink.any(0))[0]
        if len(ys)<5:boxes.append(None);continue
        y1=ys.max();band=ink[max(0,y1-25):y1+1];fx=np.where(band.any(0))[0]
        boxes.append((xs.min(),ys.min(),xs.max()+1,y1+1,(fx.min()+fx.max())/2))
    hs=[b[3]-b[1] for b in boxes if b];s=target/np.median(hs);out=[]
    for i,b in enumerate(boxes):
        if not b:continue
        cr=im.crop((i*cell,0,(i+1)*cell,im.height));cr=cr.resize((round(cr.width*s),round(cr.height*s)),Image.LANCZOS)
        cv=Image.new('RGB',(512,512),(255,255,255));fx=b[4]*s;fy=b[3]*s
        cv.paste(cr,(round(256-fx),round(feet-fy)))
        p=os.path.join(os.path.dirname(path),f'{prefix}-{i+1}.png');cv.save(p);out.append(p)
    return out
if __name__=='__main__':
    for p in slice_sheet(sys.argv[1],sys.argv[2],float(sys.argv[3])):print(p)
