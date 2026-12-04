# Generated video (Grok Imagine) — rules and recipe

The owner's Grok subscription is available through the `grok` CLI (`~/.local/bin/grok`, signed in).
Use it for short generated motion clips. Tested: 6 s, 16:9, H.264 + AAC, no pay-as-you-go charge.

## Where generated video is allowed

Allowed (ambient / illustrative only):
- area and module intro backdrops, looping hero backgrounds;
- gentle animation of an existing generated still (ESU on a bench, empty OR, lecture hall, lab bench);
- abstract illustrative motion (glowing current along a cable, plume drifting from a pencil tip on a bench).

Never:
- anything that could be mistaken for the real 1998 operating-room footage, or that depicts surgery on a
  patient, tissue effects, burns or clinical technique. The original clips are real; generated surgery is
  invented medical content;
- people with identifiable faces; text, labels, numbers, charts or diagrams (build those in SVG/HTML);
- replacing any original narration or video.

Budget: at most ONE clip per module (not per topic) unless the brief says otherwise, 6 s each.
Before generating, run `zsh -lc 'grok usage' < /dev/null`; if "Weekly limit" is above 70% or
"Pay-as-you-go" is above $0.00, do not generate — use the still image instead and say so in your report.

## Prompting rules (Grok's own guidance for its video tool, plus what worked in testing)

1. Always image-to-video. Stage the first frame as a still first (an existing `web/modern/img/*.jpg` or a
   new Codex image) and pass it as `image_path`; the still becomes the exact first frame. Do not redescribe
   what is in the still — the prompt is about motion, camera, light and sound.
2. One short, vivid moment, present tense, 1–2 sentences, with ONE clear camera move
   (slow push-in, slow dolly forward, slow orbit left, gentle parallax, locked-off).
3. One subject, one simple motion. No multi-action choreography. Interest comes from composition and
   lighting, not busy motion.
4. State motion as a change of position in frame (from where to where, how far), not a bare verb.
   "The camera travels from the corridor mouth to the lit doorway on the right" — not "the camera moves".
5. Busy first frame (fine detail, reflections, panels with many small controls)? Keep the subject fixed
   and move only the camera, slowly. Devices warp when their parts are asked to move.
6. Set `aspect_ratio` explicitly and match the first frame (16:9). Duration 6 s. Ask for 720p.
7. Seamless loop: pass the same image as both `image_path` and `last_frame_path`.
8. Continuing a take: use the actual last frame of the previous clip as `image_path`
   (`ffmpeg -sseof -0.05 -i a.mp4 -frames:v 1 a-last.png`).
9. Only describe what you want; negatives ("no people") are unreliable — choose a first frame without them.
10. Name the audio in plain words only if the clip will be used with sound. Ours are used muted, so strip it.
11. Check the result: extract first, middle and last frames, look at them, and confirm real motion and no
    warping. Regenerate once with a simpler move if it warped; otherwise fall back to the still.

Example prompt body (worked): "Slow steady dolly forward down the corridor, travelling from the corridor
mouth toward the lit operating-room doorway on the right. Teal light spills across the polished floor and
gently pulses. Calm, cinematic, photoreal."

## Recipe

```bash
V="$(git rev-parse --show-toplevel)/modern/gen/video"
mkdir -p "$V" && cd "$V" && cp ../../../web/modern/img/SOURCE.jpg ./NAME_first.jpg
zsh -lc 'grok -p "Use your built-in GenerateVideo tool (not code, not ffmpeg). image_path: NAME_first.jpg in this directory. aspect_ratio 16:9, duration 6, resolution 720p, filename NAME.mp4. Prompt: <1-2 sentence motion prompt>. Generate exactly one clip and reply with only the saved absolute path." --permission-mode acceptEdits --output-format plain' < /dev/null 2>&1 | tail -5
```

- stdin must be closed (`< /dev/null`); allow up to 10 minutes; never use `bypassPermissions`.
- Grok saves the clip in its own assets folder and cannot copy it out in headless mode. Fetch it:
  `find ~/.grok/agent-host/projects -name "NAME.mp4" -mmin -30` then `cp` it into `modern/gen/video/`.
- Web copy (muted, small, fast start) + poster, into `web/modern/img/`:

```bash
ffmpeg -y -i NAME.mp4 -an -vf "scale=1280:-2" -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart ../../../web/modern/img/NAME.mp4
ffmpeg -y -i NAME.mp4 -frames:v 1 -q:v 3 ../../../web/modern/img/NAME_poster.jpg
```

- Keep each web clip under ~1.5 MB. In the page: `<video muted loop playsinline autoplay poster=…>`,
  paused under `prefers-reduced-motion` and when off-screen, decorative (`aria-hidden="true"`), and the
  layout must look complete with only the poster.
- Use unique NAME prefixes (your topic/module id) — other engineers generate in parallel.
