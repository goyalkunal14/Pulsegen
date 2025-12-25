function Write-Info($msg) { Write-Host "[INFO] $msg" -ForegroundColor Cyan }
function Write-ErrorAndExit($msg) { Write-Host "[ERROR] $msg" -ForegroundColor Red; exit 1 }

if ($PSVersionTable.PSVersion.Major -lt 5) {
  Write-ErrorAndExit "PowerShell 5+ is required. Please upgrade your PowerShell."
}

Write-Info "Installing all workspace dependencies (this uses npm workspaces)..."
npm install
if ($LASTEXITCODE -ne 0) { Write-ErrorAndExit "npm install failed" }

Write-Info "Starting development servers (frontend + backend)..."
npm run dev
