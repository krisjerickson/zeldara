# Zeldara round 175: THE ANIMATED HEROES AND BOSSES - send the requests to Gemini (tools/anim/anim_run.mjs).
#   cd C:\Claude\games\Zeldara-v4
#   python tools\anim\anim_plan.py                      once: the start pictures and words (sprites\anim\requests\)
#   .\tools\anim\anim_run.ps1 -Wave H -Dry               what would be sent and roughly what it costs; nothing is sent
#   .\tools\anim\anim_run.ps1 -Wave H -Max 6             a first handful of the heroes' moves, to judge before the rest
#   .\tools\anim\anim_run.ps1 -Wave H                    every hero move not made yet (126 clips, about $35 - an estimate, not financial advice)
#   .\tools\anim\anim_run.ps1 -Wave G                    then the realm guardians, M the mage masters, C the castle wardens, I the isles and volcano,
#                                                        F the forge-masters, Surtharn and Solmyrk, E the evolved forms
# Safe to stop and start again: a move already made is kept. The key is read from this window and never written to disk.
param([string]$Wave = '', [string]$Char = '', [string[]]$Only = @(), [int]$Max = 0, [switch]$Dry, [switch]$NewKey)
Set-Location (Join-Path $PSScriptRoot '..\..')
if (-not (Test-Path 'sprites\anim\plan.json')) { python tools\anim\anim_plan.py }
$a = @('tools/anim/anim_run.mjs')
if ($Wave) { $a += @('--wave', $Wave) }
if ($Char) { $a += @('--char', $Char) }
if ($Only) { $a += @('--only', (($Only -join ',') -replace '[ ,]+', ',')) }
if ($Max) { $a += @('--max', "$Max") }
if ($Dry) { $a += '--dry' }
if (-not $Dry -and ($NewKey -or -not $env:GEMINI_API_KEY)) {
  $k = Read-Host 'Paste your Gemini API key (from aistudio.google.com - it stays in this window only)'
  if (-not $k) { Write-Host 'No key given - stopping.'; exit 1 }
  $env:GEMINI_API_KEY = $k.Trim()
}
node @a
if (-not $Dry) { python tools\anim\anim_cut.py --wave $Wave; Write-Host "`nDone. Tell Claude the clips are in (they are cut into sprites\anim\strips\ for the Lab)." -ForegroundColor Green }
