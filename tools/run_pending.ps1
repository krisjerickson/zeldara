# Zeldara round 175: EVERYTHING OUTSTANDING, IN ORDER (Kris: "it also looks like there are gemini api requests outstanding. put the script in for me
# to run, as well as any images" ... "make sure you are not dropping things between these rounds").
#   cd C:\Claude\games\Zeldara-v4
#   .\tools\run_pending.ps1            lists every step with done / to do, then runs the open ones in order, asking before each (Enter = yes, n = skip)
#   .\tools\run_pending.ps1 -List      only the list
# Each step is the same command the Lab's "Run" tab shows; each skips what is already made, so it is safe to stop and run again.
# The OpenAI key (pictures) and the Gemini key (videos) are each asked for once, the first time a step needs it, and stay in this window only.
param([switch]$List)
Set-Location (Join-Path $PSScriptRoot '..')
function Painted([string]$name) {      # every id of sprites\requests\<name>.txt painted since the list was written?
  $f = "sprites\requests\$name.txt"; if (-not (Test-Path $f)) { return $true }
  $t = (Get-Item $f).LastWriteTime; $ids = (Get-Content $f) | Where-Object { $_ -and -not $_.StartsWith('#') } | ForEach-Object { $_.Trim() }
  foreach ($id in $ids) { $p = "sprites\incoming\$id.png"; if (-not (Test-Path $p) -or (Get-Item $p).LastWriteTime -lt $t) { return $false } }
  return $true }
function AnimDone([int]$need) { $n = @(Get-ChildItem -Path 'sprites\anim\requests\H' -Recurse -Filter 'clip.mp4' -ErrorAction SilentlyContinue).Count
  $all = @(Get-ChildItem -Path 'sprites\anim\requests\H' -Recurse -Filter 'start.jpg' -ErrorAction SilentlyContinue).Count
  if ($need -gt 0) { return $n -ge $need } else { return ($all -gt 0 -and $n -ge $all) } }
$steps = @(
  @{ n = 1; what = 'Runa with two arms (redo174, 2 pictures)'; key = 'openai'; done = { Painted 'redo174' }; run = { .\tools\sprites\redo.ps1 -List redo174 } },
  @{ n = 11; what = 'Two panels again (redo175h: the basket baby''s auburn hair; the Glasswrights'' Tale frame 5)'; key = 'openai'; done = { Painted 'redo175h' }; run = { .\tools\sprites\redo.ps1 -List redo175h } },
  @{ n = 2; what = 'Round 174''s 18 sheets (r174: sigil stones, door, longship, roads, surfaces, larger houses)'; key = 'openai'; done = { Painted 'r174' }; run = { .\tools\sprites\paint.ps1 -List r174 } },
  @{ n = 3; what = 'The crypt: 8 guardians as glowing blue statues in alcoves, and the hall of alcoves (crypt175, 9 pictures)'; key = 'openai'; done = { Painted 'crypt175' }; run = { .\tools\sprites\paint.ps1 -List crypt175 } },
  @{ n = 9; what = 'Round 175g''s 11 sheets (r175g: the long pier as one painting + side jetties, Pia''s meadow, the quarters'' signposts, the Heroes'' Square, the 12 side-site guardians)'; key = 'openai'; done = { Painted 'r175g' }; run = { .\tools\sprites\paint.ps1 -List r175g } },
  @{ n = 10; what = 'Hallvard''s projects painted (r175h, 3 sheets / 12 pieces)'; key = 'openai'; done = { Painted 'r175h' }; run = { .\tools\sprites\paint.ps1 -List r175h } },
  @{ n = 12; what = 'Zoldor and Zola painted as parts for the cut-out rig (rig175h, 6 sheets: side, front, back)'; key = 'openai'; done = { Painted 'rig175h' }; run = { .\tools\sprites\paint.ps1 -List rig175h } },
  @{ n = 4; what = 'Clips of the opening''s 3 repainted panels (look at them in the Lab''s Cuts tab first)'; key = 'gemini'; done = { (Test-Path 'sprites\video_incoming\pn_saga_basket.mp4') -and (Test-Path 'sprites\video_incoming\pn_saga_raised.mp4') -and (Test-Path 'sprites\video_incoming\pn_saga_eyes.mp4') }; run = { .\tools\video\clips.ps1 -Only pn_saga_basket,pn_saga_raised,pn_saga_eyes } },
  @{ n = 5; what = 'The opening''s Flow shots again, with the new Runa (no key)'; key = ''; done = { -not (Painted 'redo174') -or ((Test-Path 'video_requests\flow\01_opening_both\_runa175.txt')) }; run = { python tools\video\flow.py --scene opening; Set-Content 'video_requests\flow\01_opening_both\_runa175.txt' (Get-Date -Format o) } },
  @{ n = 6; what = 'The opening by the Gemini API, shot for shot (~$4-6, an estimate)'; key = 'gemini'; done = { Test-Path 'video_requests\flow\01_opening_both\01_opening_both_api.mp4' }; run = { .\tools\video\omni_flow.ps1 -Scene 01_opening_both } },
  @{ n = 7; what = 'The animated heroes: a first 6 moves to judge (~$1.70)'; key = 'gemini'; done = { AnimDone 6 }; run = { .\tools\anim\anim_run.ps1 -Wave H -Max 6 } },
  @{ n = 8; what = 'The animated heroes: every move (126, ~$35) - after you have looked at the first 6'; key = 'gemini'; done = { AnimDone 0 }; run = { .\tools\anim\anim_run.ps1 -Wave H } }
)
Write-Host "`nOutstanding requests (costs are estimates - the services bill what they make; not financial advice):`n" -ForegroundColor Cyan
foreach ($s in $steps) { $d = & $s.done; $s.isDone = $d; Write-Host ("  {0} {1}. {2}" -f ($(if ($d) { [char]0x2713 } else { 'o' }), $s.n, $s.what)) -ForegroundColor $(if ($d) { 'DarkGray' } else { 'White' }) }
if ($List) { exit 0 }
if (-not (Test-Path 'sprites\anim\plan.json')) { python tools\anim\anim_plan.py | Out-Null }
foreach ($s in $steps) {
  if ($s.isDone) { continue }
  if ($s.n -eq 4 -and -not (Painted 'redo175h')) { Write-Host "`n4 waits for step 11 (the basket panel painted again)." -ForegroundColor DarkYellow; continue }
  if ($s.n -eq 5 -and -not (Painted 'redo174')) { Write-Host "`n5 waits for step 1 (Runa's new picture)." -ForegroundColor DarkYellow; continue }
  if ($s.n -eq 6 -and -not (Test-Path 'video_requests\flow\01_opening_both\_runa175.txt')) { Write-Host "6 waits for step 5." -ForegroundColor DarkYellow; continue }
  if ($s.n -eq 8 -and -not (AnimDone 6)) { Write-Host "8 waits for step 7." -ForegroundColor DarkYellow; continue }
  $a = Read-Host ("`nStep {0}: {1} - run it now? [Enter = yes, n = skip, q = stop]" -f $s.n, $s.what)
  if ($a -eq 'q') { break }; if ($a -eq 'n') { continue }
  if ($s.key -eq 'openai' -and -not $env:OPENAI_API_KEY) { $k = Read-Host 'Paste your OpenAI API key (it stays in this window only)'; if ($k) { $env:OPENAI_API_KEY = $k.Trim() } }
  if ($s.key -eq 'gemini' -and -not $env:GEMINI_API_KEY) { $k = Read-Host 'Paste your Gemini API key (from aistudio.google.com - it stays in this window only)'; if ($k) { $env:GEMINI_API_KEY = $k.Trim() } }
  & $s.run
}
Write-Host "`nDone for now. Tell Claude what came in - the pictures and clips are taken in and shown in the Lab." -ForegroundColor Green
