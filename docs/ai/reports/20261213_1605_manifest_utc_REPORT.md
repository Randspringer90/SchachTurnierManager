# UTC-Zeit im Update-Manifest

Die Prüfung der Release-Artefakte lehnte am 13. Dezember 2026 unter deutscher Windows-Kultur einen gültigen UTC-Zeitstempel ab. Auf dem Entwicklungsstand und dem geprüften Sicherheitszweig war der Fehler reproduzierbar.

PowerShell konvertiert JSON-Datumsangaben beim Einlesen in Datumsobjekte. Bei der anschließenden Umwandlung in einen String entstand ein amerikanisches Kurzdatum. Der lokale Datumsparser konnte den Wert mit dem Tag 13 nicht lesen.

Die Prüfung liest den Zeitstempel jetzt direkt aus dem JSON-Dokument. Sie verlangt eine Zeichenkette mit UTC-Kennung, gültigem Kalendertag und Uhrzeit. Der Manifestgenerator bleibt unverändert. Die Regression prüft eine gültige Angabe am 13. Dezember sowie einen unmöglichen Kalendertag, eine lokal formatierte Zeichenkette und null.

Der gezielte Lauf von Test-ReleaseTrustReadiness.ps1 war erfolgreich. Die Signaturprüfung umfasste 59 synthetische Prüfungen. Eine reale Signierung und eine offizielle Auslieferung bleiben gesonderte Schritte.
