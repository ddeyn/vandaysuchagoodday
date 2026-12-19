#!/usr/bin/env python3
"""Builds assets/img/room.png: a 320x180 pixel-art Celestia room (marble, pillars, arched window, floor, door).
The window picture is converted to real pixel art (limited palette + dithering).
Usage: python tools/make_room.py [window_picture.png]"""
import sys,os,random
from PIL import Image,ImageDraw,ImageEnhance,ImageColor
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=sys.argv[1] if len(sys.argv)>1 else B+'/assets/img/window.png'
W,H,FY=320,180,124
rnd=random.Random(7)
c1,c2,c3,c4,c5='#f6eedb','#efe4cf','#e4d6b6','#cdbf9f','#b3a279'
g1,g2,g3,g4='#f0d49a','#d8b45a','#a98430','#6e5319'
b1='#4f8fdc'
im=Image.new('RGB',(W,H),c2);d=ImageDraw.Draw(im)
BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]
def arch(x0,y0,x1,y1,f):
    r=(x1-x0)//2;d.ellipse([x0,y0,x1,y0+2*r],fill=f);d.rectangle([x0,y0+r,x1,y1],fill=f)
def glow(cx,cy,r,col):
    col=ImageColor.getrgb(col)
    for y in range(max(0,cy-r),min(H,cy+r+1)):
        for x in range(max(0,cx-r),min(W,cx+r+1)):
            k=1-(((x-cx)**2+(y-cy)**2)**.5)/r
            if k>0 and k>BAY[y%4][x%4]/16*.9: im.putpixel((x,y),col)
# marble wall blocks
bw,bh=40,16
for r,y in enumerate(range(12,FY,bh)):
    off=0 if r%2==0 else bw//2
    for x in range(-off,W,bw):
        d.rectangle([x,y,x+bw-1,min(y+bh-1,FY-1)],fill=c1 if (r+(x+off)//bw)%2==0 else c2)
        d.line([x,y,x+bw-1,y],fill='#fffaf0');d.line([x,y+bh-1,x+bw-1,y+bh-1],fill=c4);d.line([x+bw-1,y,x+bw-1,y+bh-1],fill=c3)
        for xx in range(x+1,x+bw-1):
            if (xx+y)%2==0: d.point((xx,y+bh-2),fill=c3)
        for _ in range(7): d.point((rnd.randrange(x+2,x+bw-2),rnd.randrange(y+2,y+bh-3)),fill=c3)
# gold frieze with blue diamonds
d.rectangle([0,0,W,11],fill=g2);d.rectangle([0,0,W,1],fill=g1);d.rectangle([0,9,W,11],fill=g3);d.line([0,12,W,12],fill=g4)
for x in range(0,W,16):
    d.polygon([(x+8,2),(x+12,5),(x+8,8),(x+4,5)],fill=b1);d.point((x+8,5),fill='#eaf4fc')
# fluted pillars
def pillar(x0,x1):
    w=x1-x0;d.rectangle([x0,22,x1-1,FY-1],fill=c2)
    for i in range(w):
        col=c5 if i<2 or i>=w-2 else c4 if i<4 or i>=w-4 else c3 if i%5==0 else c1 if i%5==1 else c2
        d.line([x0+i,22,x0+i,FY-12],fill=col)
    for y0,y1 in((12,22),(FY-12,FY-1)):
        d.rectangle([x0-3,y0,x1+2,y1],fill=g2);d.rectangle([x0-3,y0,x1+2,y0+1],fill=g1);d.rectangle([x0-3,y1-1,x1+2,y1],fill=g3)
        cx=(x0+x1)//2;d.polygon([(cx,y0+3),(cx+3,(y0+y1)//2),(cx,y1-3),(cx-3,(y0+y1)//2)],fill=b1)
pillar(4,22);pillar(298,316)
# sconces (dithered glow)
for cx in (150,236):
    glow(cx,52,18,'#fff3c4');d.rectangle([cx-1,52,cx,58],fill=g3);d.rectangle([cx-3,58,cx+2,60],fill=g2)
    d.rectangle([cx-1,46,cx,51],fill='#ffd23f');d.point((cx-1,44),fill='#ff7a18');d.point((cx,45),fill='#fff6c8')
# arched window with the character as real pixel art
wall=Image.open(src).convert('RGB');s=wall.size[1];cw=int(s*72/82);x0=max(0,min(wall.size[0]-cw,330*s//736-cw//2))
w=wall.crop((x0,0,x0+cw,s)).resize((72,82),Image.LANCZOS)
w=ImageEnhance.Contrast(ImageEnhance.Color(w).enhance(1.2)).enhance(1.12)
q=w.quantize(colors=30,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.FLOYDSTEINBERG).convert('RGB')
for a,f in((27,g4),(28,g3),(29,g2),(31,g1),(32,g4)): arch(a,25+(a-27),138-a,120,f)
mask=Image.new('L',(W,H),0);md=ImageDraw.Draw(mask);md.ellipse([33,31,105,103],fill=255);md.rectangle([33,67,105,113],fill=255)
full=Image.new('RGB',(W,H));full.paste(q,(33,31));im.paste(full,(0,0),mask)
d.rectangle([23,114,115,122],fill=c1);d.rectangle([23,114,115,115],fill='#fffaf0');d.rectangle([23,121,115,122],fill=c4);d.rectangle([23,118,115,118],fill=g2)
# exit door
arch(256,60,292,FY,g4);arch(257,61,291,FY,g2);arch(259,63,289,FY,c1);d.line([274,70,274,FY],fill=c4)
for yy in (80,100):d.rectangle([263,yy,270,yy+12],outline=c4);d.rectangle([278,yy,285,yy+12],outline=c4)
d.rectangle([270,98,271,100],fill=g3)
# perspective tile floor
vx,vy=160,40;X=lambda y,k:vx+k*30*(y-vy)/(FY-vy);rows=[FY,131,139,149,161,176,200]
for j in range(len(rows)-1):
    for i in range(-12,12):
        y0_,y1_=rows[j],rows[j+1]
        d.polygon([(X(y0_,i),y0_),(X(y0_,i+1),y0_),(X(y1_,i+1),y1_),(X(y1_,i),y1_)],fill=c2 if (i+j)%2==0 else '#dccfae',outline=c4)
d.rectangle([0,FY,W,FY+1],fill=g2);d.line([0,FY,W,FY],fill=g1);d.line([0,FY+2,W,FY+2],fill=g3)
for y in range(FY+3,FY+7):
    for x in range(W):
        if (x+y)%2==0 and y<FY+5: im.putpixel((x,y),ImageColor.getrgb(c5))
# rug
d.polygon([(76,146),(244,146),(270,178),(50,178)],fill=g3);d.polygon([(79,148),(241,148),(266,176),(54,176)],fill=g2);d.polygon([(84,150),(236,150),(260,174),(60,174)],fill='#3a5fa8')
for x in range(100,230,26):d.polygon([(x,157),(x+6,162),(x,167),(x-6,162)],fill=g1)
# vignette (dithered)
for y in range(H):
    for x in range(W):
        k=max(0,(((x-160)/160)**2+((y-90)/90)**2)**.5-.75)*1.6
        if k>BAY[y%4][x%4]/16:
            r,g,b=im.getpixel((x,y));im.putpixel((x,y),(int(r*.84),int(g*.84),int(b*.88)))
im.save(B+'/assets/img/room.png');print('room.png saved')

# ---- foreground ledge (hides the cut-off bottom of the bust poses): assets/img/ledge.png ----
LW,LH=320,40
lg=Image.new('RGBA',(LW,LH),(0,0,0,0));ld=ImageDraw.Draw(lg)
ld.rectangle([0,0,LW,2],fill=c1);ld.line([0,0,LW,0],fill='#fffaf0');ld.line([0,3,LW,3],fill=c4)
ld.rectangle([0,4,LW,5],fill=g2);ld.line([0,4,LW,4],fill=g1);ld.line([0,6,LW,6],fill=g3)
ld.rectangle([0,7,LW,13],fill='#2f6592');ld.line([0,7,LW,7],fill=b1)
for x in range(0,LW,16):
    ld.polygon([(x+8,8),(x+12,10),(x+8,12),(x+4,10)],fill=g2);ld.point((x+8,10),fill=g1)
ld.line([0,14,LW,14],fill=g4)
for r,y in enumerate(range(15,LH,9)):
    off=0 if r%2==0 else 20
    for x in range(-off,LW,40):
        ld.rectangle([x,y,x+39,y+8],fill=c1 if (r+(x+off)//40)%2==0 else c2);ld.line([x,y,x+39,y],fill='#fffaf0');ld.line([x,y+8,x+39,y+8],fill=c4);ld.line([x+39,y,x+39,y+8],fill=c3)
for y in range(LH-8,LH):
    for x in range(LW):
        if (x+y)%2==0 or y>LH-3: ld.point((x,y),fill=ImageColor.getrgb(c5)+(255,))
lg.save(B+'/assets/img/ledge.png');print('ledge.png saved')
