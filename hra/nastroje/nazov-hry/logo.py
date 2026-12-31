from PIL import Image,ImageFilter
L=Image.open('/mnt/user-data/uploads/294b8664-e12eb1616fcec058630e7551deb4f392235c6ef812f4d92ddf77ebacc7379408.png').convert('RGBA')
print(L.getchannel('A').getbbox(),L.getchannel('A').point(lambda v:255*(v>20)).getbbox())
L=L.crop(L.getchannel('A').point(lambda v:255*(v>20)).getbbox());M=40
def glow(L,M,a=.5):
    W=Image.new('RGBA',(L.width+2*M,L.height+2*M),(0,0,0,0));al=Image.new('L',W.size,0);al.paste(L.getchannel('A'),(M,M))
    g=al.filter(ImageFilter.GaussianBlur(M*.38)).point(lambda v:int(v*a));W.paste((150,190,255,255),(0,0)+W.size);W.putalpha(g)
    t=Image.new('RGBA',W.size,(0,0,0,0));t.paste(L,(M,M));return Image.alpha_composite(W,t)
G=glow(L,M);G.save('logo.png');G.save('logo.webp',quality=92,method=6);print(G.size)
src=open('card.py').read().split("f=ImageFont")[0].replace("int(v+n)","int(v+n)");exec(src)
s=590/L.height;l=L.resize((round(L.width*s),590),Image.LANCZOS);g=glow(l,40,.42);bg=bg.convert('RGBA');bg.alpha_composite(g,(640-g.width//2,360-g.height//2));bg.convert('RGB').save('card3.png')
