#!/bin/zsh
# Cleaned audio for the 2026 edition only. The 1998 player keeps web/assets and
# web/video untouched.
#
#   tools/modern_audio.sh            build everything that is missing
#   FORCE=1 tools/modern_audio.sh    rebuild everything
#
# Narration  web/assets/<hash>.wav (8-bit mono)  ->  web/modern/audio/<hash>.m4a
# Video      web/video/<NAME>.mp4                ->  web/modern/video/<NAME>.mp4
#            (picture stream copied bit-for-bit; only the sound is re-encoded;
#            files with no sound are copied unchanged)
#
# Chain: rumble filter, hiss reduction, small presence lift, then one fixed
# gain per file towards -16 LUFS (limited to +/-6 dB) and a peak limiter.
# A fixed gain keeps the dynamics of each recording as they were.
set -euo pipefail
ROOT=${0:A:h:h}
FF=/opt/homebrew/bin/ffmpeg
FP=/opt/homebrew/bin/ffprobe
TARGET=-16
CLEAN_SPEECH='highpass=f=70,afftdn=nr=14:nf=-42:tn=1,equalizer=f=3500:t=q:w=1.2:g=2'
# Footage: no noise tracking, so a sustained generator tone is never learned as noise.
CLEAN_VIDEO='highpass=f=70,afftdn=nr=10:nf=-42:tn=0,equalizer=f=3500:t=q:w=1.2:g=1.5'

one() {
  local in=$1 out=$2 chain=$3 kind=$4
  [[ -s $out && -z ${FORCE:-} ]] && return 0
  if [[ $kind == video ]] && [[ -z $($FP -v 0 -select_streams a -show_entries stream=index -of csv=p=0 $in) ]]; then
    cp $in $out; return 0
  fi
  local I gain
  I=$($FF -hide_banner -nostats -i $in -vn -af "$chain,ebur128" -f null - 2>&1 | awk '/Integrated loudness/{f=1} f&&/I:/{print $2; exit}')
  gain=$(awk -v i="${I:--16}" -v t=$TARGET 'BEGIN{ if (i < -40) g = 1; else g = t - i; if (g > 6) g = 6; if (g < -6) g = -6; printf "%.1f", g }')
  local af="$chain,volume=${gain}dB,alimiter=limit=0.84:level=disabled"
  if [[ $kind == video ]]; then
    $FF -hide_banner -loglevel error -y -i $in -map 0:v -map 0:a:0 -c:v copy -af "$af" -c:a aac -b:a 96k -movflags +faststart $out.tmp.mp4 && mv $out.tmp.mp4 $out
  else
    $FF -hide_banner -loglevel error -y -i $in -af "$af" -ar 22050 -c:a aac -b:a 80k -movflags +faststart $out.tmp.m4a && mv $out.tmp.m4a $out
  fi
}

if [[ ${1:-} == --one ]]; then one $2 $3 "$4" $5; exit; fi

mkdir -p $ROOT/web/modern/audio $ROOT/web/modern/video
{
  for f in $ROOT/web/assets/*.wav; do print -r -- "$f"; print -r -- "$ROOT/web/modern/audio/${f:t:r}.m4a"; print -r -- "$CLEAN_SPEECH"; print audio; done
  for f in $ROOT/web/video/*.mp4; do print -r -- "$f"; print -r -- "$ROOT/web/modern/video/${f:t}"; print -r -- "$CLEAN_VIDEO"; print video; done
} | tr '\n' '\0' | xargs -0 -n 4 -P 6 $0 --one
print "audio: $(ls $ROOT/web/modern/audio | wc -l | tr -d ' ')  video: $(ls $ROOT/web/modern/video | wc -l | tr -d ' ')"
