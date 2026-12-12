# Sicherheitsaktualisierung Dezember 2026

## Ergebnis

Der Quellstand verwendet .NET SDK 10.0.405 und verlangt für frameworkabhängige Ausgaben mindestens Runtime 10.0.16. Der Web-Build verwendet Vite 8.4.2 mit aktualisierter, festgeschriebener transitiver Auflösung. Der öffentliche npm-Audit meldet für diese Auflösung keine bekannten Schwachstellen.

## Begründung

Microsoft ordnet die SDK-Featurebänder 2xx bis 4xx dem Sicherheitsstand 10.0.405 zu; Runtime 10.0.16 ist der Dezember-Servicingstand. Vite veröffentlicht für exponierte Entwicklungsserver unter anderem CVE-2026-140097; der bisherige Vite-Stand 8.0.16 liegt im betroffenen Bereich. Das Update bleibt innerhalb der Hauptversion 8.

Offizielle Quellen:

- https://devblogs.microsoft.com/dotnet/dotnet-and-dotnet-framework-december-2026-servicing-updates/
- https://github.com/dotnet/announcements/issues/548
- https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7

## Verifikation

- .NET-Tests:848 bestanden, keine Fehler (Domain625, Application184, Golden13, Infrastructure26).
- Frontendtests und Produktionsbuild: erfolgreich.
- NuGet-Audit mit transitiven Paketen: keine gemeldeten Schwachstellen.
- npm-Audit nach Lockupdate: keine gemeldeten Schwachstellen.
- Unverändertes Invoke-ReleaseGate.ps1 -SkipPack: erfolgreich; Paketierung ist im Quellcode-Auftrag ausdrücklich nicht Teil dieses Gates.
- Dependency-Supply-Chain-Prüfung: Struktur erfolgreich; vorhandene Herkunftslücken werden als PARTIAL gemeldet (fünf Lockeinträge ohne vollständigen Provenienznachweis).

Die Prüfung erfolgte unter Linux mit den unveränderten Projektgates. PowerShell wurde aus dem offiziellen, hashgeprüften Archiv verwendet; der Name pwsh.exe verweist lokal auf diese ausführbare Datei. DOTNET_PROCESSOR_COUNT=1 begrenzt die Workerzahl, weil die Umgebung deren zusätzliche IPC-Sockets verweigert. SDK-, PowerShell- und Testtelemetrie sind deaktiviert. Ein vorheriger Lauf wurde wegen eines Telemetrieversuchs von der automatischen Sicherheitsprüfung beendet und zählt nicht als bestanden.

## Grenzen

Die erfolgreiche Quellprüfung bestätigt keine Installation auf einem Zielhost und keinen neuen Release. Serverseitige Branchregeln und CI müssen beim regulären Integrationsweg weiterhin erfolgreich sein. Keine EF-Migration wurde geändert.
