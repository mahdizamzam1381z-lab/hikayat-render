# QA contact sheets (caravan-long 16:9 1920x1080): subtitle band y 930-1010 marked in magenta
import glob,re,sys
from PIL import Image,ImageDraw
d0=sys.argv[1] if len(sys.argv)>1 else 'stills'
fs=sorted(glob.glob(d0+'/t_*.jpg'),key=lambda f:float(re.findall(r't_([\d.]+)\.jpg',f)[0]))
per=20
for k in range(0,len(fs),per):
  S=Image.new('RGB',(5*384,4*216),'black'); d=ImageDraw.Draw(S)
  for i,f in enumerate(fs[k:k+per]):
    im=Image.open(f).resize((384,216)); x,y=(i%5)*384,(i//5)*216; S.paste(im,(x,y))
    d.rectangle([x,y+int(930/5),x+383,y+int(1010/5)],outline=(255,0,255)); d.text((x+3,y+3),re.findall(r't_([\d.]+)\.jpg',f)[0],fill=(255,0,0))
  S.save(f'qa2_{k//per}.jpg')
