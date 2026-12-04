# Free-LLM Router installer for Windows — https://free-llm.com/router
#   irm https://free-llm.com/install.ps1 | iex
# Installs into %USERPROFILE%\.free-llm\app and adds `free-llm` to your user PATH. No admin rights.
$ErrorActionPreference = 'Stop'
# Windows PowerShell 5.1 may default to TLS 1.0/1.1, which GitHub refuses.
try { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 } catch {}
$url = if ($env:FREE_LLM_TARBALL) { $env:FREE_LLM_TARBALL } else { 'https://github.com/nejib1/Free-LLM/releases/latest/download/free-llm.tgz' }
$home_ = if ($env:FREE_LLM_HOME) { $env:FREE_LLM_HOME } else { Join-Path $env:USERPROFILE '.free-llm' }
$app = Join-Path $home_ 'app'
$bin = Join-Path $home_ 'bin'

$node = Get-Command node -ErrorAction SilentlyContinue
if (-not $node) {
  Write-Host 'Free-LLM Router needs Node.js 18 or newer. Install it with:  winget install OpenJS.NodeJS.LTS   (or https://nodejs.org)' -ForegroundColor Yellow
  Write-Host 'Then open a new PowerShell window and run this installer again.'
  return
}
# Parse `node -v` (e.g. v24.14.0) instead of `node -p '...'`: Windows PowerShell 5.1
# strips inner double quotes from native arguments, which broke the old check.
$nodeVersion = (& node -v | Out-String).Trim()
$major = 0
if ($nodeVersion -match '^v?(\d+)\.') { $major = [int]$Matches[1] }
if ($major -lt 18) { Write-Host "Your Node.js is too old ($nodeVersion); version 18+ is needed: https://nodejs.org" -ForegroundColor Yellow; return }

Write-Host 'Installing Free-LLM Router...' -ForegroundColor Cyan
$tmp = Join-Path ([System.IO.Path]::GetTempPath()) ('free-llm-' + [guid]::NewGuid())
New-Item -ItemType Directory -Path $tmp | Out-Null
Invoke-WebRequest -Uri $url -OutFile (Join-Path $tmp 'r.tgz') -UseBasicParsing
tar -xzf (Join-Path $tmp 'r.tgz') -C $tmp
if ($LASTEXITCODE -ne 0 -or -not (Test-Path (Join-Path $tmp 'package'))) {
  Write-Host 'Could not extract the download (tar.exe needs Windows 10 1803 or newer).' -ForegroundColor Yellow
  Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
  return
}
if (Test-Path $app) { Remove-Item -Recurse -Force $app }
New-Item -ItemType Directory -Force -Path $home_, $bin | Out-Null
Move-Item (Join-Path $tmp 'package') $app
Remove-Item -Recurse -Force $tmp
Set-Content -Path (Join-Path $bin 'free-llm.cmd') -Value "@echo off`r`nnode `"$app\router\bin\free-llm.js`" %*" -Encoding ASCII

$userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
if (-not $userPath) { $userPath = '' }
if (-not ($userPath -split ';' | Where-Object { $_ -eq $bin })) {
  [Environment]::SetEnvironmentVariable('Path', ($userPath.TrimEnd(';') + ';' + $bin), 'User')
}
$env:Path = $env:Path + ';' + $bin
Write-Host "Installed: $bin\free-llm.cmd" -ForegroundColor Green
Write-Host 'Starting the guided setup...'
& (Join-Path $bin 'free-llm.cmd')
