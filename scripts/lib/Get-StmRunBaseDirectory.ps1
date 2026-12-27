# Liefert den Basisordner fuer Run-Ordner und Upload-ZIPs (STM-INFRA-005).
# Reihenfolge: STM_RUN_BASE_DIRECTORY -> vorhandenes D:\Temp -> D:\Temp auf einem
# festen Laufwerk D: -> %TEMP%\SchachTurnierManager. So bleibt die Konvention auf
# Rechnern mit Datenpartition erhalten, ohne frische/andere Maschinen zu brechen.
[CmdletBinding()]
param(
    [string]$PreferredDirectory = 'D:\Temp',
    [string]$FallbackDirectory = (Join-Path ([IO.Path]::GetTempPath()) 'SchachTurnierManager')
)

Set-StrictMode -Version Latest

function Test-StmLocalRunPath([string]$Path) {
    if ([Environment]::OSVersion.Platform -eq [PlatformID]::Win32NT) {
        if ($Path -notmatch '^[A-Za-z]:[\\/]') { return $false }
        $drive = [IO.DriveInfo]::new([IO.Path]::GetPathRoot($Path))
        if (-not $drive.IsReady -or $drive.DriveType -ne [IO.DriveType]::Fixed) { return $false }
    } elseif (-not $Path.StartsWith('/', [StringComparison]::Ordinal)) { return $false }
    # Check ancestors first. Do not follow a junction to a different target.
    $directory = [IO.DirectoryInfo]::new($Path)
    $parents = [Collections.Generic.Stack[IO.DirectoryInfo]]::new()
    while ($null -ne $directory) { $parents.Push($directory); $directory = $directory.Parent }
    foreach ($item in $parents) {
        if ([IO.File]::Exists($item.FullName)) { return $false }
        if ($item.Exists -and ($item.Attributes -band [IO.FileAttributes]::ReparsePoint)) { return $false }
    }
    return $true
}

$override = [Environment]::GetEnvironmentVariable('STM_RUN_BASE_DIRECTORY')
if (-not [string]::IsNullOrWhiteSpace($override)) {
    # Nur absolute Pfade: ein relativer Wert haenge sonst vom aktuellen Verzeichnis ab.
    # Unter Windows sind D:Ordner und \Ordner laufwerksrelativ. Kein Netzwerkziel
    # fuer Protokolle oder Artefakte aus einer Umgebungsvariable ableiten.
    $localAbsolute = if ([Environment]::OSVersion.Platform -eq [PlatformID]::Win32NT) {
        $override -match '^[A-Za-z]:[\\/]'
    } else {
        $override.StartsWith('/', [StringComparison]::Ordinal)
    }
    if (-not $localAbsolute) { throw 'STM_RUN_BASE_DIRECTORY muss ein lokaler absoluter Pfad sein.' }
    $resolved = [IO.Path]::GetFullPath($override)
    if (-not (Test-StmLocalRunPath $resolved)) { throw 'STM_RUN_BASE_DIRECTORY muss auf ein lokales Verzeichnis ohne Umleitung zeigen.' }
    return $resolved
}

if (Test-StmLocalRunPath $PreferredDirectory) { return $PreferredDirectory }
if (-not (Test-StmLocalRunPath $FallbackDirectory)) { throw 'Kein lokales Run-Verzeichnis verfügbar.' }
return $FallbackDirectory
