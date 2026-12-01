import json,re,difflib,sys
def norm(w):
    w=re.sub(r'[\u064B-\u0652\u0640ـ،,.؟?!:«»…]','',w)
    w=re.sub('[إأآ]','ا',w).replace('ة','ه').replace('ى','ي')
    return w
src=open('N.txt').read().split()
S=[norm(x) for x in src]
W=json.load(open('words_cut.json'))
Wn=[norm(x[2]) for x in W]
sm=difflib.SequenceMatcher(None,S,Wn,autojunk=False)
m={}
for a,b,n in sm.get_matching_blocks():
    for k in range(n): m[a+k]=b+k
def wtime(i):
    # time of src word i (interpolate between matched neighbours)
    if i in m: return W[m[i]][0]
    lo=max([k for k in m if k<i],default=None); hi=min([k for k in m if k>i],default=None)
    if lo is None: return W[m[hi]][0]
    if hi is None: return W[m[lo]][1]
    t0=W[m[lo]][1]; t1=W[m[hi]][0]; return t0+(t1-t0)*(i-lo)/(hi-lo)
js=open('shots.js').read()
anchors=re.findall(r"\n \['(\w+)', '([^']+)',",js)
times=[];pos=0
for name,a in anchors:
    A=[norm(x) for x in a.split()]
    for i in range(pos,len(S)):
        if S[i:i+len(A)]==A: break
    else: sys.exit('anchor not found '+name+' '+a)
    t=0 if not times else round(wtime(i)-.08,2); times.append(t); pos=i+1
    print(name,i,t, 'M' if i in m else 'i')
import soundfile as sf
d=sf.info('voice_cut.wav').duration
end=round(W[-1][1]+.2,2)
json.dump({'dur':round(end+.35,2),'end':end,'times':times},open('times.json','w'))
print(len(times),d, len(m),'/',len(S))
