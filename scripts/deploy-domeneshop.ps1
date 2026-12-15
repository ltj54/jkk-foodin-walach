[CmdletBinding()]
param([switch]$PrepareOnly)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$siteUrl = 'https://jkkfoodin.no/'
$settingsPath = Join-Path $projectRoot 'private/domeneshop-deploy.psd1'
$previousSiteAtRoot = $env:SITE_AT_ROOT
$previousSiteUrl = $env:SITE_URL
$previousDomeneshopBuild = $env:JKK_DOMENESHOP_BUILD
$transferDirectory = $null

Push-Location -LiteralPath $projectRoot
try {
    $env:SITE_AT_ROOT = '1'
    $env:SITE_URL = $siteUrl
    $env:JKK_DOMENESHOP_BUILD = '1'

    & npm.cmd run lint
    if ($LASTEXITCODE -ne 0) { throw 'ESLint feilet.' }
    & npm.cmd run build
    if ($LASTEXITCODE -ne 0) { throw 'Driftsbygget feilet.' }

    $output = (Resolve-Path -LiteralPath 'private/domeneshop-out').Path
    $pages = @{ 'index.html' = 'foresporsel-sendt/'; 'en/index.html' = 'en/request-sent/' }
    foreach ($page in $pages.GetEnumerator()) {
        $html = Get-Content -LiteralPath (Join-Path $output $page.Key) -Raw -Encoding utf8
        $formIds = @([regex]::Matches($html, '\\"formId\\":\\"([a-zA-Z0-9]+)\\"') |
            ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique)
        if ($formIds.Count -ne 2 -or -not $html.Contains('action="https://formspree.io/f/')) {
            throw "Legg inn to ulike Formspree-ID-er i .env.local. Skjemakontrollen feilet for $($page.Key)."
        }
        if (-not (Test-Path -LiteralPath (Join-Path $output ($page.Value + 'index.html')) -PathType Leaf)) {
            throw "Bekreftelsessiden mangler for $($page.Key)."
        }
    }

    $directories = @(Get-ChildItem -LiteralPath $output -Directory -Recurse -Force |
        Sort-Object @{ Expression = { $_.FullName.Length } }, FullName)
    # Publish assets and navigation data before any HTML references them.
    $files = @(Get-ChildItem -LiteralPath $output -File -Recurse -Force |
        Sort-Object @{ Expression = { $_.Extension -eq '.html' } }, FullName)
    Write-Host "Driftsbygg klart for $siteUrl ($($files.Count) filer)."
    if ($PrepareOnly) { return }

    if (-not (Test-Path -LiteralPath $settingsPath -PathType Leaf)) {
        throw 'Lokal SFTP-konfigurasjon mangler. Se README.md.'
    }
    $settings = Import-PowerShellDataFile -LiteralPath $settingsPath
    $transferDirectory = (New-Item -ItemType Directory -Path (Join-Path ([IO.Path]::GetTempPath()) ('jkk-deploy-' + [guid]::NewGuid()))).FullName
    $batchPath = Join-Path $transferDirectory 'upload.sftp'
    $commands = [Collections.Generic.List[string]]::new()
    $commands.Add('cd "' + $settings.RemoteDirectory + '"')
    $commands.Add('pwd')
    $commands.Add('lcd "' + $output.Replace('\', '/') + '"')

    foreach ($directory in $directories) {
        $relative = $directory.FullName.Substring($output.Length + 1).Replace('\', '/')
        $commands.Add('-mkdir "' + $relative + '"')
    }
    foreach ($file in $files) {
        $relative = $file.FullName.Substring($output.Length + 1).Replace('\', '/')
        $commands.Add('put "' + $relative + '" "' + $relative + '"')
    }
    for ($i = 0; $i -lt $files.Count; $i++) {
        $relative = $files[$i].FullName.Substring($output.Length + 1).Replace('\', '/')
        $download = (Join-Path $transferDirectory "remote-$i").Replace('\', '/')
        $commands.Add('get "' + $relative + '" "' + $download + '"')
    }
    [IO.File]::WriteAllLines($batchPath, $commands, [Text.UTF8Encoding]::new($false))

    $destination = '{0}@{1}' -f $settings.UserName, $settings.HostName
    Write-Host 'Skriv SFTP-passordet når du får passordprompten.'
    & sftp.exe -oBatchMode=no -oStrictHostKeyChecking=yes -P $settings.Port -b $batchPath $destination
    if ($LASTEXITCODE -ne 0) { throw "SFTP stoppet med feilkode $LASTEXITCODE." }

    for ($i = 0; $i -lt $files.Count; $i++) {
        $localHash = (Get-FileHash -LiteralPath $files[$i].FullName -Algorithm SHA256).Hash
        $remoteHash = (Get-FileHash -LiteralPath (Join-Path $transferDirectory "remote-$i") -Algorithm SHA256).Hash
        if ($localHash -ne $remoteHash) { throw "Kontrollsummen stemmer ikke for $($files[$i].Name)." }
    }
    Write-Host "Alle $($files.Count) filer er lastet opp og verifisert." -ForegroundColor Green
} finally {
    $env:SITE_AT_ROOT = $previousSiteAtRoot
    $env:SITE_URL = $previousSiteUrl
    $env:JKK_DOMENESHOP_BUILD = $previousDomeneshopBuild
    Pop-Location

    if ($transferDirectory) {
        Get-ChildItem -LiteralPath $transferDirectory -File -Force | ForEach-Object {
            Remove-Item -LiteralPath $_.FullName -ErrorAction SilentlyContinue
        }
        Remove-Item -LiteralPath $transferDirectory -ErrorAction SilentlyContinue
    }
}
