#!/usr/bin/env bash
# mix_story.sh <voice.wav> <sfx.wav> <video_in.mp4> <video_out.mp4>
# Video stream copied; audio = voice + SFX (unity sum, SFX already levelled/ducked by build_sfx.py),
# gain to -14 LUFS + 4x-oversampled limiter at -3 dBFS (headroom for AAC overshoot) (true peak <= -1 dBTP), AAC 192k 48 kHz stereo, cut to video length.
set -euo pipefail
VOICE=$1; SFX=$2; VIN=$3; VOUT=$4
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
VDUR=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of default=nw=1:nk=1 "$VIN")
FC="[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0[v];[1:a]aresample=48000[s];[v][s]amix=inputs=2:normalize=0:duration=first[m]"
ffmpeg -v error -y -i "$VOICE" -i "$SFX" -filter_complex "$FC" -map "[m]" -c:a pcm_f32le "$TMP/sum.wav"
# master: gain to -14 LUFS, then brick-wall limiter at -3 dBFS (headroom for AAC overshoot) (keeps true peak <= ~-1 dBTP); 2 iterations
ilufs(){ ffmpeg -hide_banner -nostats -i "$1" -af ebur128 -f null - 2>&1 | sed -n '/Summary/,$p' | awk '/ I:/{print $2}'; }
GAIN=$(python3 -c "print(-14-($(ilufs "$TMP/sum.wav")))")
for it in 1 2; do
  ffmpeg -v error -y -i "$TMP/sum.wav" -af "volume=${GAIN}dB,aresample=192000,alimiter=limit=0.708:attack=2:release=60:level=disabled,aresample=48000" -c:a pcm_s24le "$TMP/master.wav"
  GAIN=$(python3 -c "print($GAIN+(-14-($(ilufs "$TMP/master.wav"))))")
done
ffmpeg -v error -y -i "$VIN" -i "$TMP/master.wav" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -t "$VDUR" -movflags +faststart "$TMP/out.mp4" && cp "$TMP/out.mp4" "$VOUT"
echo "== $VOUT"
ffprobe -v error -show_entries stream=codec_type,codec_name,duration -show_entries format=duration -of compact "$VOUT"
echo "== final mix loudness (from the muxed file)"
ffmpeg -hide_banner -nostats -i "$VOUT" -vn -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary/,$p' | grep -E "I:|LRA:|Peak:"
lufs(){ ffmpeg -hide_banner -nostats -i "$1" -af "aresample=48000,ebur128" -f null - 2>&1 | sed -n '/Summary/,$p' | awk '/ I:/{print $2}'; }
LV=$(lufs "$VOICE"); LS=$(lufs "$SFX")
echo "== voice-vs-sfx (pre-master, same gain): voice ${LV} LUFS, sfx ${LS} LUFS, sfx under voice by $(python3 -c "print(round($LV-($LS),1))") LU"
