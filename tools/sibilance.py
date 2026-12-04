import numpy as np, wave, sys
# ratio-based sibilance limiter: per STFT frame, cap energy >4.5 kHz to (energy 300-4000 Hz) - margin dB
w=wave.open(sys.argv[1]); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
margin=float(sys.argv[3]) if len(sys.argv)>3 else 14.0
N=1024; H=256; win=np.hanning(N); pad=np.pad(x,(N,N)); m=(len(pad)-N)//H
idx=np.arange(N)[None,:]+H*np.arange(m)[:,None]; S=np.fft.rfft(pad[idx]*win,axis=1); f=np.fft.rfftfreq(N,1/sr)
hb=f>4500; lb=(f>300)&(f<4000)
Eh=10*np.log10((np.abs(S[:,hb])**2).sum(1)+1e-12); El=10*np.log10((np.abs(S[:,lb])**2).sum(1)+1e-12)
over=Eh-(El-margin); g=np.where(over>0,10**(-over/20),1.0)
g=np.convolve(g,np.ones(3)/3,mode='same')  # smooth gain over ~16 ms
ramp=np.clip((f-4000)/1000,0,1)[None,:]   # soft crossover 4-5 kHz
S*= (1-ramp)+ramp*g[:,None]
y=np.zeros(len(pad)); ws=np.zeros(len(pad)); fr=np.fft.irfft(S,n=N,axis=1)*win
for i in range(m): y[i*H:i*H+N]+=fr[i]; ws[i*H:i*H+N]+=win**2
y=(y/np.maximum(ws,1e-6))[N:N+len(x)]
print('frames limited',int((over>0).sum()),'of',m,'max cut dB %.1f'%over.max())
o=wave.open(sys.argv[2],'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); o.close()
