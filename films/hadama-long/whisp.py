from faster_whisper import WhisperModel
import json, sys
import soundfile as sf
import scipy.signal as sg
lang = sys.argv[1]; txt = sys.argv[2]
a, sr = sf.read('voice_cut.wav', always_2d=True); a = a.mean(1)
a = sg.resample_poly(a, 16000, sr).astype('float32')
m = WhisperModel('small.en' if lang == 'en' else 'small', device='cpu', compute_type='int8')
segs, _ = m.transcribe(a, word_timestamps=True, language=lang)
w = [[round(x.start, 2), round(x.end, 2), x.word.strip()] for s in segs for x in s.words]
json.dump(w, open('words_cut.json', 'w'), ensure_ascii=False); print(len(w)); print(' '.join(f'{a}:{t}' for a, b, t in w))
