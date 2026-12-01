$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$electron = Join-Path $PSScriptRoot 'node_modules\electron\dist\electron.exe'
if (-not (Test-Path -LiteralPath $electron)) {
  throw 'Electron is missing. Run: npm install --prefix desktop'
}
if (-not (Test-Path -LiteralPath (Join-Path $projectRoot 'dist-desktop\index.html'))) {
  Push-Location $projectRoot
  try {
    & npm.cmd run desktop:build
    if ($LASTEXITCODE -ne 0) { throw 'Desktop build failed.' }
  } finally { Pop-Location }
}
Start-Process -FilePath $electron -ArgumentList ('"' + $PSScriptRoot + '"') -WorkingDirectory $projectRoot -WindowStyle Hidden
