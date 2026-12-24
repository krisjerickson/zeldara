# The fresh-eyes visual review (Dec 24)

Kris keeps finding visual faults the nightly test does not. Three reasons: the test checks each element against its Expect line,
not against taste; it looks where it chose to stand; and the same model that built a change also judges it. This pass fixes all
three. It runs after the sweep, every night, and after any change to a picture.

## 1. Gather (automatic)
- `python3 tests/vis/seams.py` — numbers first: buildings on walls, hulls on land, land props in deep water, buildings out of
  scale, labels that move while nothing moves. Anything here is a finding without debate.
- `python3 tests/vis/sweep.py` (to build next) — the same tour every night: every door, every bridge, the harbor, the Smeltery,
  each fjord's landing and mine mouth, a site floor of each kind, at day and night, desktop and phone, on foot and mounted.
  Each shot is compared with last week's baseline; any view that changed more than 1 % of its pixels goes to review, even if the
  change was meant (a meant change becomes the new baseline only after the review passes it).
- Three frames 0.5 s apart at each place, for motion.

## 2. Review (a separate reviewer)
- Start a **fresh sub-agent** for the review. Give it only: the screenshots (and the frame triples), where and when each was
  taken, and `tests/vis/kris_lens.md`. Do not give it the code, the commit message or what the change was meant to do.
- It answers every question of the lens for each shot (yes / no / can't tell) and writes one line per "no", with the shot.
- Ask narrow questions. "Is the hero inside the arch?" is answered well; "is anything wrong?" is not (VideoGameQA-Bench).
- A second reviewer reads only the shots the first flagged, to cut false alarms (AI testers raise about 30 % false alarms: TITAN).

## 3. Kris's taste, learned
- Every night the Lab shows a contact sheet of the changed views and the flagged ones, each with 👍 / 👎 and a note.
- Every 👎 with a note becomes a new question in the lens (with its R row). Every 👍 on a flagged shot teaches the reviewer
  what is fine. The lens grows from Kris's eye, not from guesses.

## 4. On Kris's PC (light and speed)
- The test browser draws in software. Light, glow and shadow are judged from shots taken on Kris's PC (the linked computer's
  built-in browser), at the same places, once a week or after a lighting change.
