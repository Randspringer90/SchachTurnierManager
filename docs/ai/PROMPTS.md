- 2026-07-09: ChatGPT RUN-11 Knowledge-Base-Readiness Parser-Hotfix (`scripts/Invoke-KnowledgeBaseReadiness.ps1`) -> 0.48.1.
# KI-Prompt-Log — SchachTurnierManager

- 2026-10-08: Abschlussintegration, identische Regex-Prüfung kompilieren;
  [Prompt](prompts/20261008_1455_compiled_scanner.md),
  [Bericht](reports/20261008_1455_compiled_scanner_REPORT.md).
- 2026-10-08: Exakter Kontextnachweis für die erhöhte Scannerfrist;
  [Prompt](prompts/20261008_1523_timeout_pattern_context.md),
  [Bericht](reports/20261008_1523_timeout_pattern_context_REPORT.md).

Jeder relevante KI-Lauf (Claude Code, Codex, andere) traegt sich hier ein.
Volle Prompts liegen unter `prompts\`, Abschlussberichte unter `reports\`.

> **2026-10-05 (Codex / Sol-Profil):** Owner-Nachtrag zur bestehenden PR-Integration:
> `main` ausdruecklich als zusaetzliches Integrationsziel freigegeben. Auftrag:
> [all-prs-model-catalog](prompts/20261004_1854_all-prs-model-catalog.md);
> [Fortsetzungsbericht](reports/20261005_2004_main-integration_REPORT.md).
> Main-/development-Historien ohne Rewrite erhalten; alte externe Fleet-Pflicht
> aus dem aktiven Instruktionsstand entfernt, kanonischer Backlog bleibt erhalten.

> **2026-07-16 (Claude / Fabel-Profil):** Owner-Masterlauf – Marcels Work-Queue
> (Issues #3/#4 präzisiert+zugewiesen, #22–#25 neu, `MARCEL_WORK_QUEUE.md`),
> STM-AI-005 Routed Execution (PR #29, Merge `8305814`, Live-Smoke Anthropic),
> STM-AI-006 Nightly-Ausführungsebene (PR #32, Merge `c1a2d4c`) und zentrale
> Nightly-Aktivierung (Registrierung ACTIVE, nächster Lauf 2026-07-17 00:00);
> Marcels neue PRs #30/#31 ausschließlich statisch geprüft. Bericht:
> `reports/2026-07-16-fabel5-routed-execution-nightly-v1-progress.md`.

> **2026-07-12 (Claude / Opus-Profil):** Kollaborations-Bootstrap – `development`-Branch als Standard,
> Merge des lokalen v0.41-Stands, kanonischer Backlog, GitHub-Rulesets/Templates/CI.
> Abschlussbericht: `reports/2026-07-12-claude-collaboration-development-branch.md`.
>
> **2026-07-12 (Claude / Opus-Profil):** Codex-Contributor-Starterpaket (Anleitung, Promptvorlage
> `templates/CODEX_CHESS_FEATURE.md`, Generator `New-ContributorTaskPrompt.ps1`, Tests).
> Abschlussbericht: `reports/2026-07-12-claude-contributor-kickoff-pack.md`.
>
> **2026-07-12 (Claude / Opus-Profil):** STM-AI-001 Agenten-/Skill-/Security-Grundlage (`agents/**`,
> Manifeste, Trust-Policies, Guards+Tests, Wissensmanagement `docs/knowledge/**`). Prompt:
> `prompts/20260712_2007_claude-agent-skill-security-foundation.md`. Bericht:
> `reports/2026-07-12-claude-agent-skill-security-foundation.md`.
>
> **2026-07-12 (Claude / Opus-Profil):** STM-INT-001 v0.41-Reconcile – kanonische KI-Hilfe = Frontend,
> totes `Application.Ai`-Backend-Modul entfernt. Bericht:
> `reports/2026-07-12-claude-stm-int-001-reconciliation.md`.
>
> **2026-07-15/16 (Codex / Sol-Profil):** Owner-PR #8 unabhängig gehärtet und integriert;
> STM-SEC-005 für Base-SHA-gebundene statische PR-Prüfung, kontrollierte Adoption,
> Dependency-/Malware-Risiko, redigiertes Feedback und CI-Gate. Prompts:
> `prompts/20260715_1756_codex-sol-v1-completion-run.md` und
> `prompts/20260716_0638_codex-safe-pr-adoption-resume.md`. Bericht:
> `reports/2026-07-16-codex-safe-pr-adoption-and-v1-progress.md`.

| Datum | Tool/Modell | Kurzbeschreibung | Prompt | Report |
|---|---|---|---|---|
| 2026-10-07 | Codex / Sol | STM-INT-002: Review, adaptation and consolidation of all open PRs; AI harness refresh; no release/artifact publication. | [Prompt](prompts/20261007_0926_codex-main-integration.md) | [Report](reports/20261007_0926_codex-main-integration_REPORT.md) |
| 2026-10-07 | Codex / Sol-Profil | STM-SEC-005: SHA-verifizierter Textpatch-Nachweis fuer grosse PRs; unveraenderte Sicherheitsgrenzen | [Prompt](prompts/20261007_1400_codex-pr-text-evidence.md) | [Report](reports/20261007_1400_codex-pr-text-evidence_REPORT.md) |
| 2026-10-04 | Codex / Sol-Profil, unabhaengiges Security-Review | Bestehende PRs integrieren; aktuelle Modelle zentral und versionsneutral pflegen | [Prompt](prompts/20261004_1854_all-prs-model-catalog.md) | [Modellkatalog-Zwischenabschluss](reports/20261004_1854_model-catalog_REPORT.md) |
| 2026-07-19 | Claude Code / Opus | Finaler Integrationslauf (unterstützend): Firefox-Fix für Zurücksetzen/Löschen, Frontend-Modularisierung (`main.tsx` 4550 → 23 Zeilen), Turnierpaket-Endpunkte, Repository-/Adapter-Layout; ohne Netzwerk, daher kein Push/Merge; [Run-Metadaten](run-metadata/20260719_1648_claude-final-completion.json) | [prompts/20260719_1648_claude-final-completion.md](prompts/20260719_1648_claude-final-completion.md) | [reports/2026-07-19-final-completion-architecture-firefox-build-week.md](reports/2026-07-19-final-completion-architecture-firefox-build-week.md) |
| 2026-07-19 | Codex CLI / OpenAI-Modell | Finale Hook-/PR-Integration, Architektur, UX, Candidate-Builds und vollständiger Git-Abschluss; [Run-Metadaten](run-metadata/20260719_1122_codex-final-build-week-integration.json) | [prompts/20260719_1122_codex-final-build-week-integration.md](prompts/20260719_1122_codex-final-build-week-integration.md) | [reports/20260719_1122_codex-final-build-week-integration_REPORT.md](reports/20260719_1122_codex-final-build-week-integration_REPORT.md) |
| 2026-07-18 | Codex CLI / OpenAI-Modell | Build-Week-Integration, Repository-Hygiene, exakte Owner-PR-Reihenfolge und Jury-Readiness; [Run-Metadaten](run-metadata/20260718_2309_codex-build-week-integration.json) | [prompts/20260718_2309_codex-build-week-integration.md](prompts/20260718_2309_codex-build-week-integration.md) | [reports/20260718_2309_codex-build-week-integration_REPORT.md](reports/20260718_2309_codex-build-week-integration_REPORT.md) |
| 2026-07-18 | Codex CLI / OpenAI-Modell | OpenAI Build Week: sicherer Finalisierungslauf für Competition-Audit, PR #49/STM-INFRA-008, UX/Demo, Submission-Doku und exakten Windows-/Android-Candidate; [Run-Metadaten](run-metadata/20260718_1815_codex-build-week-finalization.json) | [prompts/20260718_1815_codex-build-week-finalization.md](prompts/20260718_1815_codex-build-week-finalization.md) | [reports/20260718_1815_codex-build-week-finalization_REPORT.md](reports/20260718_1815_codex-build-week-finalization_REPORT.md) |
| 2026-07-16 | Codex | Usage-Limit-Resume: lokalen PR-10-Zwischenstand rekonstruieren, fünffach prüfen und STM-FACH-001 sicher fertigstellen | [prompts/20260716_1415_codex-pr10-safe-adoption-resume.md](prompts/20260716_1415_codex-pr10-safe-adoption-resume.md) | [reports/2026-07-16-codex-pr10-safe-adoption.md](reports/2026-07-16-codex-pr10-safe-adoption.md) |
| 2026-07-16 | Codex / Sol-Profil | Sichere Adoption der Contributor-PRs #9/#10, dynamisches Modellrouting, Wissensmanagement und Nightly-/Resume-Unterbau | [prompts/20260716_1128_codex-marcel-pr-adoption-routing-nightly.md](prompts/20260716_1128_codex-marcel-pr-adoption-routing-nightly.md) | [reports/2026-07-16-codex-marcel-pr-adoption-routing-nightly.md](reports/2026-07-16-codex-marcel-pr-adoption-routing-nightly.md) |
| 2026-07-10 | Codex | Stabilisierung nach RUN-54: manuelle Aenderungen reviewen, Public-/Secret-Gates haerten, Runtime-Logging-Fixes, synthetische Fixtures, Reports, Commit/Push | [prompts/20260710_0604_codex-stabilisation-public-gate.md](prompts/20260710_0604_codex-stabilisation-public-gate.md) | [reports/20260710_0604_codex-stabilisation-public-gate_REPORT.md](reports/20260710_0604_codex-stabilisation-public-gate_REPORT.md) |
| 2026-07-10 | ChatGPT / Reasoning-Profil | RUN-54: Runtime-Logging mit logs-Verzeichnis, File-Logger, Health-Ausgabe, Starter-Anbindung, Readiness-Test und Guard-Tests | [prompts/2026-07-10-chatgpt-run54-runtime-logging.md](prompts/2026-07-10-chatgpt-run54-runtime-logging.md) | [reports/2026-07-10-chatgpt-run54-runtime-logging.md](reports/2026-07-10-chatgpt-run54-runtime-logging.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | Hotfix RUN-51: Kollegeninstallationslauf ohne `System.Object[]`-RunDirectory/UploadZip, deterministische RunBundle-Pfade, Version 0.51.1 | [prompts/2026-07-09-chatgpt-run51-colleague-install-rundir-hotfix.md](prompts/2026-07-09-chatgpt-run51-colleague-install-rundir-hotfix.md) | [reports/2026-07-09-chatgpt-run51-colleague-install-rundir-hotfix.md](reports/2026-07-09-chatgpt-run51-colleague-install-rundir-hotfix.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | RUN-51: Kollegeninstallationspaket mit Desktop-ZIP, Portable-ZIP, optionaler Setup-EXE, Manifest, Checksums und Readiness-Lauf | [prompts/2026-07-09-chatgpt-run51-colleague-install-kit.md](prompts/2026-07-09-chatgpt-run51-colleague-install-kit.md) | [reports/2026-07-09-chatgpt-run51-colleague-install-kit.md](reports/2026-07-09-chatgpt-run51-colleague-install-kit.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | Hotfix RUN-50: DPAPI-Pfadtrim in Get-LocalSecret.ps1 plattformrobust, SecretSafety-Roundtrip stabilisieren, Version 0.50.4 | [prompts/2026-07-09-chatgpt-run50-dpapi-path-trim-hotfix.md](prompts/2026-07-09-chatgpt-run50-dpapi-path-trim-hotfix.md) | [reports/2026-07-09-chatgpt-run50-dpapi-path-trim-hotfix.md](reports/2026-07-09-chatgpt-run50-dpapi-path-trim-hotfix.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | Hotfix RUN-50: DPAPI-Blob robust lesen/schreiben, SecretSafety-Roundtrip stabilisieren, Version 0.50.3 | [prompts/2026-07-09-chatgpt-run50-dpapi-blob-trim-hotfix.md](prompts/2026-07-09-chatgpt-run50-dpapi-blob-trim-hotfix.md) | [reports/2026-07-09-chatgpt-run50-dpapi-blob-trim-hotfix.md](reports/2026-07-09-chatgpt-run50-dpapi-blob-trim-hotfix.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | Hotfix RUN-50: SecretSafety-RunDirectory, maschinenlesbares New-RunLogBundle und nicht-leeres UPLOAD_ZIP, Version 0.50.2 | [prompts/2026-07-09-chatgpt-run50-secret-safety-rundir-hotfix.md](prompts/2026-07-09-chatgpt-run50-secret-safety-rundir-hotfix.md) | [reports/2026-07-09-chatgpt-run50-secret-safety-rundir-hotfix.md](reports/2026-07-09-chatgpt-run50-secret-safety-rundir-hotfix.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | Hotfix ReleaseCandidateReadiness: RunDirectory wird direkt im Skript erstellt, FAILED/Manifest/UPLOAD_ZIP robust, Version 0.50.1 | [prompts/2026-07-09-chatgpt-run50-release-candidate-rundir-hotfix.md](prompts/2026-07-09-chatgpt-run50-release-candidate-rundir-hotfix.md) | [reports/2026-07-09-chatgpt-run50-release-candidate-rundir-hotfix.md](reports/2026-07-09-chatgpt-run50-release-candidate-rundir-hotfix.md) |
| 2026-07-06 | Claude Code / Fabel-Profil | Desktop-Installation (self-contained + Klick-Start), Installer-Vorbereitung (Inno Setup), i18n-Fundament 18 Sprachen, Codex-Roadmap RUN-01…21 | [prompts/2026-07-06-fable-installation-i18n.md](prompts/2026-07-06-fable-installation-i18n.md) | [reports/2026-07-06-fable-installation-i18n.md](reports/2026-07-06-fable-installation-i18n.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | Build-Fix nach Pull auf 0.42.0: Legacy-obj/bin aus MSBuild-Globs ausschließen, Clean-Generated erweitern, Version 0.42.1 | [prompts/2026-07-09-chatgpt-buildfix-legacy-obj.md](prompts/2026-07-09-chatgpt-buildfix-legacy-obj.md) | [reports/2026-07-09-chatgpt-buildfix-legacy-obj.md](reports/2026-07-09-chatgpt-buildfix-legacy-obj.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | Lokale Secret-/npm-Auth-Härtung: `.secrets/local`, DPAPI-Helfer, isolierter npm-Safe-Runner, Release-/Paketierungsskripte verdrahtet, Version 0.42.2 | [prompts/2026-07-09-chatgpt-secrets-npm-auth.md](prompts/2026-07-09-chatgpt-secrets-npm-auth.md) | [reports/2026-07-09-chatgpt-secrets-npm-auth.md](reports/2026-07-09-chatgpt-secrets-npm-auth.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | Hotfix npm-Safe-Runner: Argumentbindung fuer `npm run build` korrigiert, Release-/Paketierungsskripte angepasst, Version 0.42.3 | [prompts/2026-07-09-chatgpt-npmsafe-argumentbinding.md](prompts/2026-07-09-chatgpt-npmsafe-argumentbinding.md) | [reports/2026-07-09-chatgpt-npmsafe-argumentbinding.md](reports/2026-07-09-chatgpt-npmsafe-argumentbinding.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | Hotfix: ReleaseGate/Paketierung nutzen bei Lockfile `npm ci` statt `npm install`, um Windows-Fehler durch erneute `latest`-Aufloesung zu vermeiden | [prompts/2026-07-09-chatgpt-npm-ci-lockfile.md](prompts/2026-07-09-chatgpt-npm-ci-lockfile.md) | [reports/2026-07-09-chatgpt-npm-ci-lockfile.md](reports/2026-07-09-chatgpt-npm-ci-lockfile.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | Hotfix: npm-Dependencies exakt gepinnt, ReleaseGate zurueck auf `npm install` ueber NpmSafe, Run-Log-Bundler fuer ruhige Terminalausgaben ergaenzt | [prompts/2026-07-09-chatgpt-npm-pinning-runlogs.md](prompts/2026-07-09-chatgpt-npm-pinning-runlogs.md) | [reports/2026-07-09-chatgpt-npm-pinning-runlogs.md](reports/2026-07-09-chatgpt-npm-pinning-runlogs.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | Hotfix: NpmSafe-Schalter `-NoAudit`/`-NoFund` statt dash-beginnender `-NpmArguments`; Release-/Paketierungsskripte angepasst, Run-Log-Bundle-Standard beibehalten | [prompts/2026-07-09-chatgpt-npmsafe-flags.md](prompts/2026-07-09-chatgpt-npmsafe-flags.md) | [reports/2026-07-09-chatgpt-npmsafe-flags.md](reports/2026-07-09-chatgpt-npmsafe-flags.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | RUN-05: Installer-Readiness, Desktop-/Installer-Manifeste, Inno-Setup-Testcheckliste, Build-Installer-Pfadoption, Version 0.43.0 | [prompts/2026-07-09-chatgpt-run05-installer-readiness.md](prompts/2026-07-09-chatgpt-run05-installer-readiness.md) | [reports/2026-07-09-chatgpt-run05-installer-readiness.md](reports/2026-07-09-chatgpt-run05-installer-readiness.md) |
| 2026-07-09 | ChatGPT | CommitGuard-Hotfix: NEXT_PROMPT.md lokal-only, bessere GitSafety-Trefferdiagnose | [prompts/2026-07-09-chatgpt-commitguard-next-prompt-local-only.md](prompts/2026-07-09-chatgpt-commitguard-next-prompt-local-only.md) | [reports/2026-07-09-chatgpt-commitguard-next-prompt-local-only.md](reports/2026-07-09-chatgpt-commitguard-next-prompt-local-only.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | RUN-03: Portable-ZIP-Frischordner-Test mit self-contained Paket, Manifest, Health/Dashboard/API-Smoke und Run-ZIP | [prompts/2026-07-09-chatgpt-run03-portable-fresh-folder.md](prompts/2026-07-09-chatgpt-run03-portable-fresh-folder.md) | [reports/2026-07-09-chatgpt-run03-portable-fresh-folder.md](reports/2026-07-09-chatgpt-run03-portable-fresh-folder.md) |
| 2026-10-08 | Codex | STM-INT-002: tatsächliche Main-/PR-Proofs, objektiver Fortschritt, transparente Aufruffehler und Transportbranch-Statusausnahme; Doku-Main noch ausstehend | [Prompt](prompts/20261008_1639_codex-final-documentation.md) | [Report](reports/20261008_1639_codex-final-documentation_REPORT.md) |

- 2026-07-09 ChatGPT: RUN-03 Hotfix 0.44.1 fuer Portable-Fresh-Folder-Test; leerer data-Ordner ist optional, Manifest/Root-Erkennung robuster.
| 2026-07-09 | ChatGPT / Reasoning-Profil | RUN-03-Hotfix: Portable-Manifest verwendet robuste char[]-Trim-/Pfadsegmentlogik statt fehleranfaelligem TrimStart-Aufruf, Version 0.44.2 | [prompts/2026-07-09-chatgpt-run03-portable-trimstart-hotfix.md](prompts/2026-07-09-chatgpt-run03-portable-trimstart-hotfix.md) | [reports/2026-07-09-chatgpt-run03-portable-trimstart-hotfix.md](reports/2026-07-09-chatgpt-run03-portable-trimstart-hotfix.md) |
- 2026-07-09: RUN-08 PWA-Readiness via ChatGPT-Patch `docs/ai/prompts/2026-07-09-chatgpt-run08-pwa-readiness.md`.
| 2026-07-09 | ChatGPT / Reasoning-Profil | RUN-17: lokaler Turnierassistent im UI mit Format-/Runden-/Zeit-/Brett-Empfehlung, Checklisten, Exportplan und Readiness-Skript, Version 0.46.0 | [prompts/2026-07-09-chatgpt-run17-turnierassistent-ui.md](prompts/2026-07-09-chatgpt-run17-turnierassistent-ui.md) | [reports/2026-07-09-chatgpt-run17-turnierassistent-ui.md](reports/2026-07-09-chatgpt-run17-turnierassistent-ui.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | RUN-10/11: lokale Chat-Hilfe/Wissensbasis im Assistenten, Schnellfragen, Kontextantworten, Chat-Export, keine externe KI/API, Version 0.47.0 | [prompts/2026-07-09-chatgpt-run10-11-local-knowledge-chat.md](prompts/2026-07-09-chatgpt-run10-11-local-knowledge-chat.md) | [reports/2026-07-09-chatgpt-run10-11-local-knowledge-chat.md](reports/2026-07-09-chatgpt-run10-11-local-knowledge-chat.md) |
| 2026-07-09 | ChatGPT / Reasoning-Profil | RUN-11: lokale Wissensbasis als JSON/README aus UI-Code ausgelagert, Struktur-/Privacy-Readiness-Skript, Version 0.48.0 | [prompts/2026-07-09-chatgpt-run11-knowledge-base-externalized.md](prompts/2026-07-09-chatgpt-run11-knowledge-base-externalized.md) | [reports/2026-07-09-chatgpt-run11-knowledge-base-externalized.md](reports/2026-07-09-chatgpt-run11-knowledge-base-externalized.md) |

- 2026-07-09: RUN-15 Exportmanifest (`docs/ai/prompts/2026-07-09-chatgpt-run15-exportmanifest.md`)

- 2026-07-09 ChatGPT RUN-50: Release-/Betriebsunterbau mit Logging-Leveln, DPAPI-Secret-Selftest, ReleaseCandidateReadiness, Agenten-Skills und Unit-/Contract-Tests.

| 2026-07-09 | ChatGPT / Reasoning-Profil | RUN-52: Kollegenpaket-Frischlauf-Test mit Checksums, Desktop-ZIP-Entpackung, Auto-Port, Health/Dashboard/API-Smoke und isoliertem Datenpfad, Version 0.52.0 | [prompts/2026-07-09-chatgpt-run52-colleague-fresh-run-test.md](prompts/2026-07-09-chatgpt-run52-colleague-fresh-run-test.md) | [reports/2026-07-09-chatgpt-run52-colleague-fresh-run-test.md](reports/2026-07-09-chatgpt-run52-colleague-fresh-run-test.md) |
| 2026-07-09 | ChatGPT Thinking | RUN-52: Kollegenpaket-Frischlauf-Test mit Checksums, Desktop-ZIP-Entpackung, Auto-Port, Health/Dashboard/API-Smoke und isoliertem Datenpfad, Version 0.52.0 | [prompts/2026-07-09-chatgpt-run52-colleague-fresh-run-test.md](prompts/2026-07-09-chatgpt-run52-colleague-fresh-run-test.md) | [reports/2026-07-09-chatgpt-run52-colleague-fresh-run-test.md](reports/2026-07-09-chatgpt-run52-colleague-fresh-run-test.md) |
| 2026-07-15 | Codex | KFM-FLEET-CORRECTION-CODEX-SOL-FINALIZE-20260715 - BAT/CMD-Gate dokumentieren; bekannten Public-History-Blocker respektieren. | [Prompt](prompts/20260715_1236_kfm_fleet_correction_codex_sol_finalize.md) | [Report](reports/20260715_1236_kfm_fleet_correction_codex_sol_finalize_REPORT.md) |

## 2026-07-09 RUN-53 Klick-Installation

Kollegenpaket nach RUN-52 um einen Doppelklick-Installationspfad, Uninstall, Shortcut-Erzeugung, Frischinstallations-Smoke-Test, Doku, Skill und Guard-Test erweitern. Keine Secrets oder externen Projektabhaengigkeiten in das Paket aufnehmen.

> **2026-10-08 (Codex / Sol-Profil):** [Owner-Masterprompt, security-redigiert](prompts/20261008_1030_final-integration.md); [Laufbericht](reports/20261008_1030_final-integration_REPORT.md). CSV-Preview-Race, Scanner-/Integrations-PRs, SHA-gebundene KI-/CI-Freigabe, Main-Proof und Fortschrittsaudit.
| 2026-10-08 | Codex | Finalintegration: fokussierter Scanner-Tree-Binding-Folgefix | [Prompt](prompts/20261008_1030_final-integration.md) | [Report](reports/20261008_1030_scanner_tree_binding_REPORT.md) |
| 2026-10-08 | Codex | Finalintegration: exakte gepruefte Scanner-Kontexte | [Prompt](prompts/20261008_1120_scanner_context.md) | [Report](reports/20261008_1120_scanner_context_REPORT.md) |
| 2026-10-08 | Codex | Finalintegration: native Scannergrenze und begrenzte Enumeration | [Prompt](prompts/20261008_1350_scanner_budget.md) | [Report](reports/20261008_1350_scanner_budget_REPORT.md) |
| 2026-10-08 | Codex | Finalintegration: native Windows-Wurzelidentität | [Prompt](prompts/20261008_1425_windows_root_case.md) | [Report](reports/20261008_1425_windows_root_case_REPORT.md) |

- 2026-12-12: Sicherheitsaktualisierung .NET und Web-Build; [Auftrag](prompts/20261212_1900_dotnet_security.md), [Bericht](reports/20261212_1900_dotnet_security_REPORT.md).

- 13. Dezember 2026 · Codex · UTC-Zeit im Update-Manifest · [Auftrag](prompts/20261213_1605_manifest_utc.md) · [Bericht](reports/20261213_1605_manifest_utc_REPORT.md)
