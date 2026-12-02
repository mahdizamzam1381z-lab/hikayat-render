#!/usr/bin/env python3
"""Gemini TTS via API -> WAV. usage: gemini_tts.py N.txt voice.wav [model]
Needs env GEMINI_API_KEY (your own Google AI Studio key; free tier). Never hard-code or print it."""
import sys, os, json, base64, wave, urllib.request, urllib.error
txt = open(sys.argv[1], encoding='utf-8').read().strip()
out = sys.argv[2]
models = [sys.argv[3]] if len(sys.argv) > 3 else ['gemini-3.8-flash-tts', 'gemini-2.5-flash-preview-tts']
style = ("Read in SIMPLE SAUDI Arabic with a light Najdi accent (سعودي نجدي بسيط، مثل قناة عجايب), not white Gulf, not Fusha: "
         "male storyteller talking directly to the listener (you), brisk pace with no long pauses; tense and urgent on the danger lines, calm and curious on the discovery lines, warm and confident on the result lines:\n\n")
body = {"contents": [{"parts": [{"text": style + txt}]}],
        "generationConfig": {"responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": "Sadaltager"}}}}}
last = None
for m in models:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent"
    req = urllib.request.Request(url, json.dumps(body).encode(), {"Content-Type": "application/json", "x-goog-api-key": os.environ["GEMINI_API_KEY"]})
    try:
        r = json.load(urllib.request.urlopen(req, timeout=300))
    except urllib.error.HTTPError as e:
        last = f"{m}: {e.code} {e.read()[:1500]}"; print(last); continue
    pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
    with wave.open(out, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
    print("ok", m, len(pcm) / 48000, "s"); sys.exit(0)
sys.exit("failed: " + str(last))
