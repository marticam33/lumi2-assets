# Vrstvy pohyblivého loga: hárok img/logo-pohyb.webp (617 široký): 0–656 mesiac s písmom, potom 14 snímok rastu konárikov po 180, nakoniec motýlik
import sys,heapq,numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
src,out=sys.argv[1:3]
L=Image.open(src).convert('RGBA').crop((32,32,569,711));A=np.array(L)
lab,n=nd.label(A[...,3]>20,np.ones((3,3)));low=lab==lab[630,100:187][lab[630,100:187]>0][0]
low=nd.binary_dilation(low,iterations=2)&~nd.binary_dilation((lab>0)&~low,iterations=1)
yy,xx=np.mgrid[:679,:537]
bow=low&(xx>=186)&(xx<=374);tw=low&~bow
def lay(m):
    B=A.copy();B[...,3]=np.where(m,B[...,3],0);return B
base=lay(~low);T=lay(tw);W=lay(bow)
# pahýle konárikov pod motýlika, aby pri pohybe mašle nevznikla medzera
for dx in range(12):
    T[600:660,186+dx]=T[600:660,185-dx];T[600:660,374-dx]=T[600:660,375+dx]
def frame(B,a,r=15,col=(150,190,255)):
    im=Image.new('RGBA',(617,759));im.paste(Image.fromarray(B),(40,40));g=im.getchannel('A').filter(ImageFilter.GaussianBlur(r)).point(lambda v:int(v*a))
    G=Image.new('RGBA',im.size,col+(255,));G.putalpha(g);return Image.alpha_composite(G,im)
# vzdialenosť po konáriku od motýlika
m=T[...,3]>60;m=nd.binary_dilation(m);d=np.full(m.shape,1e9);q=[]
for y in range(600,660):
    for x in(190,370):
        if m[y,x]:d[y,x]=0;q.append((0,y,x))
heapq.heapify(q)
while q:
    c,y,x=heapq.heappop(q)
    if c>d[y,x]:continue
    for i in(-1,0,1):
        for j in(-1,0,1):
            Y,X=y+i,x+j
            if (i or j) and 0<=Y<679 and 0<=X<537 and m[Y,X]:
                e=c+(1.414 if i and j else 1)
                if e<d[Y,X]:d[Y,X]=e;heapq.heappush(q,(e,Y,X))
mx=d[d<1e8].max();print('dlzka',mx);ed=nd.distance_transform_edt(m)
N=14;S=Image.new('RGBA',(617,656+N*180+140));S.paste(frame(base,.5).crop((0,0,617,656)),(0,0))
for k in range(N):
    fr=(k+1)/N*(mx+14)
    B=T.copy()
    if k<N-1:
        w=np.clip((fr-d)/26,0,1);th=nd.maximum_filter(ed,9)       # špička sa zužuje
        a=np.clip((ed-th*(1-w))*1.2+.6*(w>0),0,1)*np.clip((fr-d)/5,0,1);B[...,3]=(B[...,3]*np.where(d<1e8,a,0)).astype('uint8')
    S.paste(frame(B,.55,9,(255,205,120)).crop((0,579,617,759)),(0,656+k*180))
b=frame(W,.5);S.paste(b.crop((200,600,440,740)),(0,656+N*180))
S.save(out+'.png');S.save(out+'.webp',quality=90,method=6,exact=False);print(S.size)
