# white bg -> alpha: flood-fill background from the border (keeps interior whites), soft edge, colour decontamination (from haram-short)
from PIL import Image
import numpy as np
from scipy import ndimage as nd
import sys
for f in (sys.argv[1:] or ['headframe','minecart','borderstone','house','coins']):
  a=np.asarray(Image.open(f+'.jpg').convert('RGB')).astype(float); m=a.min(2)
  near=m>=238; lab,nl=nd.label(near); edge=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0}
  bg=np.isin(lab,list(edge))
  if f in ('drill','reaper','tractor','headframe','minecart','cannon','ferris','pylon'):  # open holes
    sizes=nd.sum(near,lab,range(1,nl+1)); big=[i+1 for i,s in enumerate(sizes) if s>(150 if f in ('cannon','reaper','tractor','drill','ferris','pylon') else 1500)]; bg|=np.isin(lab,big)
  ramp=np.clip((250-m)/(250-210),0,1)
  band=nd.binary_dilation(bg,iterations=2)&~bg
  al=np.where(bg,0.0,1.0); al=np.where(band,ramp,al)
  al=nd.gaussian_filter(al,0.6); al=np.where(bg&(al<.5),0,al); al=np.where(al<0.12,0,al)
  A=np.clip(al,1e-3,1)[...,None]; c=np.clip((a-255*(1-A))/A,0,255)
  out=np.dstack([c,al*255]).astype(np.uint8)
  ys,xs=np.where(al>0.3); out=out[ys.min():ys.max()+1,xs.min():xs.max()+1]
  Image.fromarray(out,'RGBA').save(f+'_a.png'); print(f,out.shape)
