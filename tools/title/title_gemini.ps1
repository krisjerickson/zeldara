# Zola: THE TITLE'S CREATURES AS GEMINI VIDEOS (round 162). Kris: "let's make sure to remake all of the title screen sprites as gemini videos instead".
#   cd C:\Claude\games\Zeldara-v4
#   .\tools\title\title_gemini.ps1                 every clip not made yet (round 163: four takes of every movement — 52 in all; 13 were made in round 162)
#   .\tools\title\title_gemini.ps1 -Only title_fox_look,title_owl_turn      just these (e.g. to redo one)
# The start pictures and the words are made in the cloud (tools/title/title162_gemini_prep.py) and are in sprites\frames_pilot\in\title\.
# Each clip: Gemini Omni Flash (gemini-omni-1.2-flash), 4 s at 720p, about $0.28 (a third-party price, to confirm; not financial advice).
# Results land in sprites\frames_pilot\out\title\. Safe to stop and run again: a clip already there is not asked for again. Your key is read from
# this window (or the GEMINI_API_KEY already set in it) and never written to disk.
param([string[]]$Only = @(), [switch]$NewKey)
Set-Location (Join-Path $PSScriptRoot '..\..')
$in = 'sprites\frames_pilot\in\title'; $out = 'sprites\frames_pilot\out\title'; New-Item -ItemType Directory -Force -Path $out | Out-Null
$clips = Get-Content "$in\title.json" -Raw | ConvertFrom-Json; if ($Only) { $want = ($Only -join ',').Split([char[]]', ', [StringSplitOptions]::RemoveEmptyEntries); $clips = $clips | Where-Object { $want -contains $_.id } ; if (-not $clips) { Write-Host ('No clip in title.json is called: ' + ($want -join ', ')); exit 1 }; Write-Host ('Making: ' + (($clips | ForEach-Object { $_.id }) -join ', ')) }
$key = [Environment]::GetEnvironmentVariable('GEMINI_API_KEY'); if ($NewKey -or -not $key) { $key = (Read-Host 'Paste your Gemini API key (it stays in this window only)').Trim(); if (-not $key) { Write-Host 'No key given - stopping.'; exit 1 }; [Environment]::SetEnvironmentVariable('GEMINI_API_KEY', $key, 'Process') }
$t0 = Get-Date; $n = 0
foreach ($c in $clips) {
  if ($c.old) { continue }      # round 163: a clip kept only until its remake is in
  $dst = "$out\$($c.id)_gemini.mp4"
  if (Test-Path $dst) { Write-Host "already in: $dst"; continue }
  Write-Host "asking Gemini for $($c.id) ..." -ForegroundColor Cyan; $t1 = Get-Date
  try {
    $kp = if ($c.keypic) { "$in\$($c.keypic)" } else { "$in\$($c.id)_key.png" }; $b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-Path $kp)))
    $body = @{ model = 'gemini-omni-1.2-flash'; input = @(@{ type = 'image'; mime_type = 'image/png'; data = $b64 }, @{ type = 'text'; text = $c.words }); response_format = @{ type = 'video'; duration = '4s'; resolution = '720p'; aspect_ratio = '16:9' } } | ConvertTo-Json -Depth 6
    $r = Invoke-RestMethod -Method Post -Uri 'https://generativelanguage.googleapis.com/v1beta/interactions' -Headers @{ 'x-goog-api-key' = $key } -ContentType 'application/json; charset=utf-8' -Body ([Text.Encoding]::UTF8.GetBytes($body)) -TimeoutSec 900
    $vid = $null; foreach ($s in $r.steps) { if ($s.type -eq 'model_output') { foreach ($k in $s.content) { if ($k.type -eq 'video') { $vid = $k.data } } } }
    if (-not $vid -and $r.output_video) { $vid = $r.output_video.data }
    if (-not $vid) { Write-Host '  no video in the answer:' ($r | ConvertTo-Json -Depth 3).Substring(0, 400) -ForegroundColor Red; continue }
    [IO.File]::WriteAllBytes((Join-Path (Get-Location) $dst), [Convert]::FromBase64String($vid)); $n++
    Write-Host ("  saved $dst  ({0:N0} s)" -f ((Get-Date) - $t1).TotalSeconds) -ForegroundColor Green
  } catch { Write-Host "  failed: $($_.Exception.Message)" -ForegroundColor Red; if ($_.Exception.Response) { try { $rd = New-Object IO.StreamReader($_.Exception.Response.GetResponseStream()); Write-Host ('  ' + $rd.ReadToEnd()) } catch {} } }
}
Write-Host ("Done: {0} new clips in {1:N0} min. Tell Claude: the title clips are in sprites\frames_pilot\out\title\." -f $n, ((Get-Date) - $t0).TotalMinutes) -ForegroundColor Green
