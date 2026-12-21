# Zeldara round 173: MAKE THE STORY CLIPS WITH GEMINI (tools/video/clips.py), the key read from this window and never written to disk.
#   cd C:\Claude\games\Zeldara-v4
#   .\tools\video\clips.ps1 -Only pn_saga_basket,pn_saga_raised,pn_saga_eyes      just these clips (a clip already in sprites\video_incoming is skipped)
#   .\tools\video\clips.ps1 -Wave 4 -Dry                                            what would be sent and roughly what it costs, nothing sent
# Each clip starts on its painted panel; the words say it stays a hand-painted cartoon (never realistic) with no new people in it.
param([string[]]$Only = @(), [int]$Wave = 0, [string]$Res = '720p', [switch]$Dry, [switch]$NewKey)
Set-Location (Join-Path $PSScriptRoot '..\..')
node build.mjs | Out-Null      # the clip words (sprites\requests\video.json) come from the game files
$a = @('tools/video/clips.py', '--res', $Res)
if ($Only) { $a += @('--only', (($Only -join ',') -replace '[ ,]+', ',')) } elseif ($Wave -gt 0) { $a += @('--wave', "$Wave") } else { Write-Host 'Give -Only id,id or -Wave n'; exit 1 }
if ($Dry) { python @($a + '--dry-run'); exit 0 }
if ($NewKey -or -not $env:GEMINI_API_KEY) {
  $k = Read-Host 'Paste your Gemini API key (from aistudio.google.com - it stays in this window only)'
  if (-not $k) { Write-Host 'No key given - stopping.'; exit 1 }
  $env:GEMINI_API_KEY = $k.Trim()
}
python @a
Write-Host "`nDone. Tell Claude the clips are in (they stay in sprites\video_incoming until Claude has looked at them)." -ForegroundColor Green
