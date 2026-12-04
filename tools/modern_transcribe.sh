#!/bin/zsh
# Local captions for original 1998 narration / video (whisper.cpp, small.en).
#
#   tools/modern_transcribe.sh <src> [<src> ...]
#     <src>  an asset hash ('10882f7033df7a74' or '10882f7033df7a74.wav'),
#            a video name ('OR1', 'OR1.mp4'), or a path to any .wav/.mp4/.m4a
#   options (env): FORCE=1 re-transcribe even if cached; MAXLEN=64 caption length (chars);
#                  AES_SCRATCH=<dir> for the 16 kHz intermediates (default $TMPDIR/aes-transcribe)
#
# Prints, per source, compact caption JSON ready to paste into a content module:
#   {"src":"10882f7033df7a74.wav","dur":7.755,"cues":[[0.04,4.6,"Just as ..."],...]}
# (`cues` = [start, end, text] in clip-local seconds: a lesson clip's `cues`, a
# video step's `video.captions`, or a case chapter's `captions`.)
#
# Results are cached by source key in modern/captions-cache/<key>.json, so
# parallel authors never transcribe the same clip twice (a lock directory
# serialises concurrent runs on the same clip). The vocabulary in
# tools/modern_vocab.txt is passed as the whisper prompt; the regex fixes in
# tools/modern_vocab_fixes.tsv are applied afterwards. Whisper output is a
# DRAFT: proofread every line against the audio and the on-screen text.
set -euo pipefail
ROOT=${0:A:h:h}
WEB=$ROOT/web
CACHE=$ROOT/modern/captions-cache
SCRATCH=${AES_SCRATCH:-${TMPDIR:-/tmp}/aes-transcribe}   # 16 kHz mono intermediates (set AES_SCRATCH to your scratch dir)
WHISPER=/opt/homebrew/bin/whisper-cli
MODEL=${WHISPER_MODEL:-$HOME/.cache/hyperframes/whisper/models/ggml-small.en.bin}
FFMPEG=/opt/homebrew/bin/ffmpeg
MAXLEN=${MAXLEN:-64}
mkdir -p "$CACHE" "$SCRATCH"
[[ $# -ge 1 ]] || { sed -n '2,20p' "$0"; exit 2; }
[[ -x $WHISPER && -f $MODEL && -x $FFMPEG ]] || { echo "whisper-cli, model or ffmpeg missing" >&2; exit 3; }
PROMPT=$(grep -v '^#' "$ROOT/tools/modern_vocab.txt" | grep -v '^$' | paste -sd, - | sed 's/,/, /g')

for arg in "$@"; do
  # ---- resolve the source file and its cache key
  file=""; key=""
  if [[ -f $arg ]]; then file=${arg:A}
  elif [[ $arg =~ '^[0-9a-f]{16}(\.wav)?$' ]]; then file=$WEB/assets/${arg%.wav}.wav
  else v=${arg%.mp4}; v=${v%.mov}; file=$WEB/video/${v:u}.mp4; [[ -f $file ]] || file=$WEB/video/${v}.mp4
  fi
  [[ -f $file ]] || { echo "not found: $arg ($file)" >&2; continue; }
  base=${file:t}
  if [[ $file == $WEB/assets/* || $file == $WEB/video/* ]]; then key=${base%.*}
  else key=$(shasum -a 1 "$file" | cut -c1-16)
  fi
  out=$CACHE/$key.json
  if [[ -f $out && -z ${FORCE:-} ]]; then cat "$out"; echo; continue; fi

  # ---- one transcriber per clip (another author may be running it right now)
  lock=$CACHE/.$key.lock
  for i in {1..600}; do mkdir "$lock" 2>/dev/null && break; sleep 1; done
  [[ -d $lock ]] || { echo "lock timeout: $key" >&2; continue; }
  trap 'rmdir "$lock" 2>/dev/null || true' EXIT
  if [[ -f $out && -z ${FORCE:-} ]]; then rmdir "$lock"; cat "$out"; echo; continue; fi

  wav=$SCRATCH/$key.16k.wav
  "$FFMPEG" -nostdin -loglevel error -y -i "$file" -ar 16000 -ac 1 -c:a pcm_s16le "$wav"
  dur=$("${FFMPEG:h}/ffprobe" -v error -show_entries format=duration -of csv=p=0 "$file" 2>/dev/null || echo 0)
  "$WHISPER" -m "$MODEL" -f "$wav" -l en -oj -of "$SCRATCH/$key" -ml "$MAXLEN" -sow -np --prompt "$PROMPT" >/dev/null 2>&1 || { echo "whisper failed: $arg" >&2; rmdir "$lock"; continue; }
  python3 - "$SCRATCH/$key.json" "$ROOT/tools/modern_vocab_fixes.tsv" "$base" "$dur" "$out.tmp" <<'PY'
import json, re, sys
src, fixes, name, dur, out = sys.argv[1:6]
rules = []
for line in open(fixes, encoding='utf-8'):
    if line.startswith('#') or '\t' not in line: continue
    a, b = line.rstrip('\n').split('\t', 1); rules.append((re.compile(a), b))
d = json.load(open(src, encoding='utf-8', errors='replace'))
cues = []
for seg in d.get('transcription', []):
    t = ' '.join(seg['text'].split())
    if not t or re.fullmatch(r'[\[(].*[\])]', t): continue   # [BLANK_AUDIO], (music)
    for r, b in rules: t = r.sub(b, t)
    a = seg['offsets']['from'] / 1000; z = seg['offsets']['to'] / 1000
    if cues and not re.search(r'[.?!,:;]$', cues[-1][2]) and t[:1].islower() and len(cues[-1][2]) + len(t) < 90:
        cues[-1][1] = round(z, 2); cues[-1][2] += ' ' + t      # rejoin a split clause
    else: cues.append([round(a, 2), round(z, 2), t])
dur = round(float(dur or 0), 3)
if dur: cues = [[a, min(z, round(dur, 2)), t] for a, z, t in cues if a < dur]
json.dump({'src': name, 'dur': dur, 'cues': cues}, open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
PY
  mv "$out.tmp" "$out"
  rm -f "$wav" "$SCRATCH/$key.json"
  rmdir "$lock"; trap - EXIT
  cat "$out"; echo
done
