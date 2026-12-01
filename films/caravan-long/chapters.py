# CHAPTERS.json: start/end seconds of each chapter in the final video (shot starts from times.json + VO 0.2 s; chapter-open shots are clean hard cuts)
import json, re
T = json.load(open('times.json')); names = [l.split('|')[0] for l in open('shots_list.txt').read().strip().split('\n')]
titles = [l[3:].strip() for l in open('N_chapters.txt').read().split('\n') if l.startswith('## ')]
opens = ['hook', 'ch2open', 'ch3open', 'ch4open', 'ch5open', 'ch6open']
st = [0.0 if n == 'hook' else round(T['times'][names.index(n)] + .2, 2) for n in opens]
dur = T['dur']; out = []
for i, n in enumerate(opens):
    num, title = titles[i].split('|', 1)
    out.append({'chapter': int(num), 'title': title.strip(), 'first_shot': n, 'start': st[i], 'end': st[i + 1] if i + 1 < len(st) else dur, 'length': round((st[i + 1] if i + 1 < len(st) else dur) - st[i], 2)})
json.dump({'video': 'caravan-long-final.mp4', 'size': '1920x1080', 'fps': 30, 'duration': dur, 'vo_offset': .2, 'chapters': out}, open('CHAPTERS.json', 'w'), ensure_ascii=False, indent=1)
for c in out: print(c['chapter'], c['start'], c['end'], c['length'], c['title'])
