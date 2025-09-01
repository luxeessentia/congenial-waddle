# run-site.ps1 - launches cmd to run npx http-server (avoids powershell npx.ps1 ExecutionPolicy)
if ($PSScriptRoot) { Set-Location $PSScriptRoot } else { Set-Location (Split-Path -Parent $MyInvocation.MyCommand.Definition) }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "Node.js not found. Please install Node.js from https://nodejs.org/"
  exit 1
}
Start-Process -FilePath "cmd.exe" -ArgumentList "/k","npx http-server -c-1 . -p 8080" -WorkingDirectory $PWD
Start-Sleep -Seconds 1
Start-Process "http://localhost:8080"
