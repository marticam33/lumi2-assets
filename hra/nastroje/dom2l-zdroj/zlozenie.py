# poskladá presnú kópiu hlavnej hry z vetiev podľa sha256 zo zoznamu súborov artefaktu
import json,sys,subprocess,hashlib,os,collections
R='/home/user/hlavna/';j=json.loads(json.load(open(sys.argv[1]))[0]['text']);F={f['path']:f for f in j['files']}
print(j.get('version'),len(F));json.dump(F,open('/tmp/g/main.json','w'))
have={}
for r,_,fs in os.walk(R):
    for f in fs:
        p=os.path.join(r,f);have[hashlib.sha256(open(p,'rb').read()).hexdigest()]=open(p,'rb').read()
sz={f['size'] for f in F.values()};G=['git','-C','/home/user/lumi2-assets'];seen=set()
for b in ('2wmple','vqaxry','v0zbeu'):
    for l in subprocess.run(G+['ls-tree','-r','-l','origin/claude/project-thread-'+b],capture_output=True,text=True).stdout.splitlines():
        a,p=l.split('\t');_,_,o,s=a.split()
        if o in seen or not s.isdigit() or int(s) not in sz:continue
        seen.add(o);d=subprocess.run(G+['cat-file','blob',o],capture_output=True).stdout;have[hashlib.sha256(d).hexdigest()]=d
subprocess.run(['rm','-rf',R]);miss=[]
for p,f in F.items():
    d=have.get(f['sha256'])
    if d is None:miss.append((p,f['size']));continue
    os.makedirs(os.path.dirname(R+p) or R,exist_ok=True);open(R+p,'wb').write(d)
print('chýba',miss)
