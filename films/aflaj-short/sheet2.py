# QA contact sheets (v2): subtitle band y 1085-1205 marked in magenta
import glob,re,sys
from PIL import Image,ImageDraw
d0=sys.argv[1] if len(sys.argv)>1 else 'stills'
fs=sorted(glob.glob(d0+'/t_*.jpg'),key=lambda f:float(re.findall(r't_([\d.]+)\.jpg',f)[0]))
per=20
for k in range(0,len(fs),per):
  S=Image.new('RGB',(5*216,4*384),'black'); d=ImageDraw.Draw(S)
  for i,f in enumerate(fs[k:k+per]):
    im=Image.open(f).resize((216,384)); x,y=(i%5)*216,(i//5)*384; S.paste(im,(x,y))
    d.rectangle([x,y+int(1085/5),x+215,y+int(1205/5)],outline=(255,0,255)); d.text((x+3,y+3),re.findall(r't_([\d.]+)\.jpg',f)[0],fill=(255,0,0))
  S.save(f'qa2_{k//per}.jpg')
