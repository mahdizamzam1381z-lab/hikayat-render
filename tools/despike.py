import numpy as np, wave, sys
from numpy.lib.stride_tricks import sliding_window_view as sw
w=wave.open(sys.argv[1]); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=1024; H=256; win=np.hanning(N)
pad=np.pad(x,(N,N)); m=(len(pad)-N)//H
idx=np.arange(N)[None,:]+H*np.arange(m)[:,None]
S=np.fft.rfft(pad[idx]*win,axis=1); f=np.fft.rfftfreq(N,1/sr); hb=f>5000
E=10*np.log10((np.abs(S[:,hb])**2).sum(1)+1e-12)
nb=np.median(sw(np.pad(E,8,mode='edge'),17),axis=1)
ex=E-nb; thr=float(sys.argv[3]) if len(sys.argv)>3 else 6
g=np.where(ex>thr, 10**(-(ex-thr*0.5)/20), 1.0)   # pull spike down to ~neighbour level
S[:,hb]*=g[:,None]
y=np.zeros(len(pad)); ws=np.zeros(len(pad))
fr=np.fft.irfft(S,n=N,axis=1)*win
for i in range(m): y[i*H:i*H+N]+=fr[i]; ws[i*H:i*H+N]+=win**2
y=(y/np.maximum(ws,1e-6))[N:N+len(x)]
print('frames fixed',int((ex>thr).sum()),'of',m)
o=wave.open(sys.argv[2],'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); o.close()
