#!/bin/bash
# manual §6.1 chain + STFT despike + sibilance limiter: EPDIR/voice/raw_voice.wav -> EPDIR/voice/voice_clean.wav (48 kHz)
set -e; EP=$1; T=$(dirname "$0")
ffmpeg -y -loglevel error -i $EP/voice/raw_voice.wav -af "aresample=48000:resampler=soxr,adeclick=w=55:o=75,adeclick=w=20:o=50:t=1.5,deesser=i=1:m=1:f=0.35,deesser=i=0.6:m=0.8:f=0.5,firequalizer=gain_entry='entry(0,0);entry(4000,0);entry(5500,-5);entry(8000,-10);entry(11000,-16);entry(15000,-24)',alimiter=limit=0.89" -ac 1 /tmp/v1.wav
python3 $T/despike.py /tmp/v1.wav /tmp/v2.wav 6
python3 $T/sibilance.py /tmp/v2.wav $EP/voice/voice_clean.wav 14
echo cleaned
