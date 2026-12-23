import numpy as np,math
D=np.load('/tmp/dep/D.npy')
def yf(f,x):
  if f==0:return 2080+(45*(.5-.5*math.cos((x-2560)/380*2*math.pi)) if 2560<x<2940 else 0)
  if f==1:return 1650 if x<1525 else 1605
  return {2:935,3:416}[f]
for f,x0,x1 in [(0,1760,3080),(1,1110,2860),(2,1440,2985),(3,1520,3020)]:
  bad=[]
  for x in range(x0+10,x1-10,20):
    y=int(yf(f,x));dc=np.median(D[y+13:y+18,x-12:x+12]);box=D[y-200:y-5,x-28:x+28];o=(box>dc+.03).mean()
    if o>.12:bad.append((x,round(float(o),2)))
  print(f,bad)
