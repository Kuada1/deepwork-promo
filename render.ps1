param(
  [ValidateSet("vertical","horizontal")] [string]$Format = "vertical",
  [string]$Out = "",
  [int]$Fps = 30,
  [int]$Duration = 30,
  [int]$Crf = 18,
  [string]$Edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
  [string]$Node = "node",
  [string]$Ffmpeg = "ffmpeg"
)
$ErrorActionPreference = "Stop"
$base = Split-Path -Parent $MyInvocation.MyCommand.Path
if ([string]::IsNullOrEmpty($Out)) { $Out = Join-Path $base ("deepwork_" + $Format + ".mp4") }

if ($Format -eq "horizontal") { $win = "1920,1080"; $vw = 1920; $vh = 1080; $suffix = "&format=horizontal" } else { $win = "1080,1920"; $vw = 1080; $vh = 1920; $suffix = "" }
$frames = Join-Path $base ("frames_" + $Format)
if (Test-Path $frames) { Remove-Item $frames -Recurse -Force }
New-Item -ItemType Directory -Force -Path $frames | Out-Null

$port = Get-Random -Minimum 9300 -Maximum 9900
$ud = Join-Path $env:TEMP ("dwd_edge_" + $Format + "_" + $port)
$url = "file:///" + ($base -replace '\\','/') + "/index.html?still=1" + $suffix

Write-Host "Launching Edge (port $port) ..."
$proc = Start-Process -FilePath $Edge -ArgumentList @(
  "--headless=new","--disable-gpu","--hide-scrollbars","--force-device-scale-factor=1",
  "--window-size=$win","--remote-debugging-port=$port","--user-data-dir=$ud",
  "--no-first-run","--no-default-browser-check",$url
) -PassThru -WindowStyle Hidden

try {
  Start-Sleep -Seconds 3
  & $Node (Join-Path $base "tools\capture.mjs") $port $frames $Fps $Duration 0 ($Fps * $Duration) $vw $vh
  if ($LASTEXITCODE -ne 0) { throw "capture failed" }
} finally {
  taskkill /PID $proc.Id /T /F 2>$null | Out-Null
}

Write-Host "Encoding -> $Out"
& $Ffmpeg -y -framerate $Fps -i (Join-Path $frames "f%04d.png") -c:v libx264 -preset veryfast -crf $Crf -pix_fmt yuv420p $Out
Write-Host "Done: $Out"
