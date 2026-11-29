# How the video was made

Creative decisions, made by the agent in the recorded build session:

- **Subject.** The final seconds before a contest closes: entries still
  arriving, the scoreboard settling, the leaderboard locking. The whole
  video is that countdown — nothing else competes for attention.
- **Hook.** The first frame is a giant “9” on a dark scoreboard with the
  line “NINE SECONDS BEFORE THE DEADLINE”. A countdown is a promise the
  viewer waits to see kept, which is why the format holds to the end.
- **Beats.** Seconds 9–4: each tick, a new entry card lands
  (“ENTRY #1042 — just landed”) and the leaderboard rows swap places.
  Seconds 3–1: the ticks turn red, rows freeze one by one. Second 0:
  “LEADERBOARD LOCKED”, then the stakes in plain words: $100 on the
  table, the top 50 share it, and the last entry landed at 0:01.
- **Sound.** A short tick each second and a low lock “thunk” at zero,
  synthesised with ffmpeg's sine sources — no external audio files.
- **End card.** make.fun's referral end card, fetched during the build
  from the press pack manifest at https://make.fun/press/manifest.json
  (the 9:16 transparent WebM, 1080×1920, used unmodified — never
  redrawn, recoloured, cropped or cut), laid over a solid make.fun
  magenta (#c41c83) ground after the main clip. The entrant's own
  referral code is drawn into the card's field (box x=210, y=1232,
  62 px bold monospace, ink #191419) once the field comes to rest at
  1.433 s, exactly as the manifest specifies.
- **Rendering.** ffmpeg 8.x, H.264 + AAC, 30 fps, 1080×1920. The
  countdown is drawn with drawtext filters over a generated scoreboard
  background; the segments are concatenated and the end card appended
  in the same session that wrote this repository.
- **Post text** (posted with the video, natively, on X):

  > Nine seconds before the deadline — entries landing, the leaderboard
  > locking. Made by my AI agent for a $100 bounty on @makefunai:
  > https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
  > plus the entrant's make.fun play code for this bounty.
