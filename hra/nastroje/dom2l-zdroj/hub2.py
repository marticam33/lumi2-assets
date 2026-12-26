# zapojí Dom 2 do hub.js (dá sa spustiť na ktorúkoľvek verziu)
import sys,re
p=sys.argv[1];s=open(p).read()
def V(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
s,n=re.subn(r"\{n:2,name:'[^\n]*\},\n","{n:2,name:'Dom lekárnika',ready:true,mem:'img/dom2l/vitraz.webp',cap:'Ela a Búrka pod Mesiacom. Takto si ich pamätám.'},\n",s);assert n==1
V("if(h.n===1)await load('js/dom1.js');","if(h.n===1)await load('js/dom1.js');else if(h.n===2)await load('js/dom2l.js');")
open(p,'w').write(s)
