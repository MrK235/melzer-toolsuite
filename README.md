# MELZER ToolSuite

Gemeinsame MELZER-Startseite für RohrRunner, F-Gase Navigator und PDF Plan-Messwerkzeug. Die Tools bleiben eigenständige Browser-Anwendungen und liegen unter stabilen Unterpfaden.

## Struktur

- `index.html` – ToolSuite-Startseite
- `tools.json` – Einträge für die Werkzeugkarten
- `shared/` – MELZER-Logo und gemeinsame Gestaltung der Startseite und Navigation
- `tools/rohr-runner/` – RohrRunner-Webanwendung und Desktop-Quellprojekt
- `tools/f-gase-navigator/` – F-Gase Navigator
- `tools/pdf-plan-messwerkzeug/` – PDF-/DXF-Messwerkzeug
- `scripts/build-site.mjs` – erstellt das auf Web-Dateien begrenzte Pages-Paket
- `.github/workflows/pages.yml` – Deployment nach GitHub Pages
- `.github/workflows/legal-monitor.yml` – EUR-Lex-Prüfstatus des Navigators aktuell halten

## Neues Werkzeug ergänzen

1. Eigenständige Anwendung unter `tools/<kurzer-name>/` ablegen.
2. Einstiegspunkt, Ressourcen und Installationspfade relativ zum Werkzeugordner halten.
3. Veröffentlichungsdateien in `scripts/build-site.mjs` ergänzen.
4. Einen Eintrag mit `id`, `name`, `category`, `description`, `href` und `symbol` in `tools.json` aufnehmen.
5. Den Pages-Build ausführen und die App unter ihrem Unterpfad prüfen.

Die Startseite erzeugt ihre Karten aus `tools.json`. So bleiben Navigation und Inhalte einfach erweiterbar.

## Lokal ansehen

Im Repository-Stamm starten:

```powershell
node serve.mjs
```

Danach `http://localhost:8080` öffnen. Die Anwendungen benötigen HTTP/HTTPS für ihre Module und PWA-Funktionen.

## GitHub Pages aktivieren

Repository-Einstellungen unter **Settings → Pages → Build and deployment** auf **GitHub Actions** stellen. Pushes auf `main` und manuelle Workflow-Aufrufe erstellen und veröffentlichen das Pages-Artefakt.

Der Workflow veröffentlicht nur die Website und die zur Laufzeit benötigten Tool-Dateien aus `dist-site/`; Arbeitsregeln, Tests und Desktop-Build-Dateien werden nicht als Pages-Artefakt aufgenommen.

## Plan-Messwerkzeug

PDF.js und `dxf-parser` werden aktuell von CDNs geladen. Messungen und geladene Pläne werden durch das Tool im Browser verarbeitet; vor einer späteren Offline-Freigabe sollten die Bibliotheken lokal ausgeliefert und der Offline-Ablauf geprüft werden.

## Ursprungsprojekte

Die Werkzeugordner wurden aus den MELZER-Arbeitsständen übernommen. Änderungen in diesem Suite-Repository werden nicht automatisch in die bisherigen separaten Repository-Kopien zurückgespielt.
