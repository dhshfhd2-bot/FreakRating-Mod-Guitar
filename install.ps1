param([string]$LauncherRepo = "..\FreakRating-Launcher")

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$launcher = (Resolve-Path (Join-Path $root $LauncherRepo)).Path
$preload = Join-Path $launcher 'src\preload\preload.ts'
$add = Join-Path $root 'mods\add.ts'
$hud = Join-Path $root 'mods\dj-hud.js'

$code = [System.IO.File]::ReadAllText($add, [System.Text.Encoding]::UTF8)
$cur = [System.IO.File]::ReadAllText($preload, [System.Text.Encoding]::UTF8)
if ($cur -notmatch [regex]::Escape('=== МОД: ГИТАРА')) {
  [System.IO.File]::AppendAllText($preload, "`n" + $code, (New-Object System.Text.UTF8Encoding($false)))
}
Copy-Item $hud (Join-Path $launcher 'dj\dj-hud.js') -Force
Copy-Item (Join-Path $root 'mods\guitar-player.js') (Join-Path $launcher 'dj\guitar-player.js') -Force

Push-Location $launcher
try { npm run dist:win } finally { Pop-Location }
Write-Host "Готово: $launcher\release\FreakRating-Setup-0.4.1.exe"
