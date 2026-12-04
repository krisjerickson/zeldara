# Zeldara: THE MORE-FRAMES PILOT (round 155). Kris ✓ "more frames", only through services with an API.
#   cd C:\Claude\games\Zeldara-v4
#   python tools\sprites\frames_prep.py                     (once: the start pictures in sprites\frames_pilot\in\)
#   .\tools\sprites\frames_pilot.ps1 -Service gemini         Google's Gemini Omni Flash (gemini-omni-1.2-flash), image to video
#   .\tools\sprites\frames_pilot.ps1 -Service ludo           Ludo.ai's sprite animator (needs a Pro or Studio plan for the API)
# Each character gets two movements: an idle (breathing, small sway) and a walk (in place, side view). Results land in sprites\frames_pilot\out\.
# Keys are read from this window and never written to disk. Safe to stop and run again: what is already in out\ is not asked for again.
param([ValidateSet('gemini','ludo')][string]$Service = 'gemini', [string]$Only = '', [switch]$NewKey)
Set-Location (Join-Path $PSScriptRoot '..\..')
$in = 'sprites\frames_pilot\in'; $out = 'sprites\frames_pilot\out'; New-Item -ItemType Directory -Force -Path $out | Out-Null
$ids = (Get-Content "$in\pilot.json" | ConvertFrom-Json); if ($Only) { $ids = $Only.Split(',') }
$MOVES = @{
  idle = 'The character breathes slowly while standing still: a gentle rise and fall of the chest and shoulders, a small blink, hair and cloth stirring slightly. The character stays exactly the same size and in exactly the same place; the camera is locked and does not move or zoom. Keep the flat plain background exactly as it is, the same colour everywhere, no shadows on it, no other objects.';
  walk = 'The character walks in place facing the viewer, one full smooth walk cycle repeating: legs stepping, arms swinging gently, the head bobbing slightly. The character does not move across the frame, stays exactly the same size and in the same place; the camera is locked. Keep the flat plain background exactly as it is, the same colour everywhere, no shadows, no other objects.' }
$LUDO = @{ idle = 'idle breathing, standing still, subtle sway, loop'; walk = 'walk cycle in place facing the viewer, loop' }
if ($Service -eq 'gemini') { $envName = 'GEMINI_API_KEY'; $ask = 'Paste your Gemini API key (it stays in this window only)' } else { $envName = 'LUDO_API_KEY'; $ask = 'Paste your Ludo.ai API key (it stays in this window only)' }
$key = [Environment]::GetEnvironmentVariable($envName); if ($NewKey -or -not $key) { $key = (Read-Host $ask).Trim(); if (-not $key) { Write-Host 'No key given - stopping.'; exit 1 }; [Environment]::SetEnvironmentVariable($envName, $key, 'Process') }
foreach ($id in $ids) { foreach ($mv in 'idle','walk') {
  $dst = if ($Service -eq 'gemini') { "$out\${id}_${mv}_gemini.mp4" } else { "$out\${id}_${mv}_ludo.webp" }
  if (Test-Path $dst) { Write-Host "already in: $dst"; continue }
  Write-Host "asking $Service for $id / $mv ..." -ForegroundColor Cyan
  try {
    if ($Service -eq 'gemini') {
      $b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-Path "$in\${id}_key.png")))
      $body = @{ model = 'gemini-omni-1.2-flash'; input = @(@{ type = 'image'; mime_type = 'image/png'; data = $b64 }, @{ type = 'text'; text = $MOVES[$mv] }); response_format = @{ type = 'video'; duration = '4s'; resolution = '720p'; aspect_ratio = '16:9' } } | ConvertTo-Json -Depth 6
      $r = Invoke-RestMethod -Method Post -Uri 'https://generativelanguage.googleapis.com/v1beta/interactions' -Headers @{ 'x-goog-api-key' = $key } -ContentType 'application/json' -Body $body -TimeoutSec 900
      $vid = $null; foreach ($s in $r.steps) { if ($s.type -eq 'model_output') { foreach ($c in $s.content) { if ($c.type -eq 'video') { $vid = $c.data } } } }
      if (-not $vid -and $r.output_video) { $vid = $r.output_video.data }
      if (-not $vid) { Write-Host '  no video in the answer:' ($r | ConvertTo-Json -Depth 3).Substring(0, 400) -ForegroundColor Red; continue }
      [IO.File]::WriteAllBytes((Join-Path (Get-Location) $dst), [Convert]::FromBase64String($vid))
    } else {
      $b64 = 'data:image/png;base64,' + [Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-Path "$in\${id}_clear.png")))
      $body = @{ initial_image = $b64; motion_prompt = $LUDO[$mv]; image_type = 'sprite'; frames = 16; frame_size = 256; loop = $true; individual_frames = $true } | ConvertTo-Json -Depth 4
      $r = Invoke-RestMethod -Method Post -Uri 'https://api.ludo.ai/api/sprites/animate' -Headers @{ 'Authentication' = "ApiKey $key" } -ContentType 'application/json' -Body $body -TimeoutSec 600
      if (-not $r.spritesheet_url) { Write-Host '  no sprite sheet in the answer:' ($r | ConvertTo-Json -Depth 3) -ForegroundColor Red; continue }
      Invoke-WebRequest -Uri $r.spritesheet_url -OutFile $dst
      ($r | ConvertTo-Json -Depth 4) | Set-Content "$out\${id}_${mv}_ludo.json"
    }
    Write-Host "  saved $dst" -ForegroundColor Green
  } catch { Write-Host "  failed: $($_.Exception.Message)" -ForegroundColor Red; if ($_.Exception.Response) { try { $rd = New-Object IO.StreamReader($_.Exception.Response.GetResponseStream()); Write-Host ('  ' + $rd.ReadToEnd()) } catch {} } }
} }
Write-Host 'Done. Tell Claude: the results are in sprites\frames_pilot\out\.' -ForegroundColor Green
