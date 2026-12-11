# Zeldara round 174: A FLOW CUT-SCENE MADE AGAIN WITH THE GEMINI API, shot for shot, to compare with the Flow version (tools/video/omni_flow.mjs).
#   cd C:\Claude\games\Zeldara-v4
#   .\tools\video\omni_flow.ps1 -Scene 01_opening_both          every shot of the opening not made yet (about 54 s of video)
#   .\tools\video\omni_flow.ps1 -Scene 01_opening_both -Dry     what would be sent and roughly what it costs; nothing is sent
#   .\tools\video\omni_flow.ps1 -Scene 01_opening_both -Join    only join what is in (no key needed)
# Safe to stop and start again: a shot already made is kept. The key is read from this window and never written to disk.
param([string]$Scene = '01_opening_both', [string]$Shots = '', [string]$Res = '720p', [switch]$Dry, [switch]$Join, [switch]$NewKey)
Set-Location (Join-Path $PSScriptRoot '..\..')
$a = @('tools/video/omni_flow.mjs', '--scene', $Scene, '--res', $Res)
if ($Shots) { $a += @('--shots', $Shots) }
if ($Dry) { $a += '--dry' }
if ($Join) { $a += '--join' }
if (-not $Dry -and -not $Join -and ($NewKey -or -not $env:GEMINI_API_KEY)) {
  $k = Read-Host 'Paste your Gemini API key (from aistudio.google.com - it stays in this window only)'
  if (-not $k) { Write-Host 'No key given - stopping.'; exit 1 }
  $env:GEMINI_API_KEY = $k.Trim()
}
node @a
