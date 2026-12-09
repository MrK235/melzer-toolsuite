# MELZER ToolSuite

Zentrale MELZER-Startseite für eigenständige Browser-Anwendungen. Der Hub verlinkt auf die GitHub-Pages-Seite jedes Werkzeugs und lässt sich selbst als PWA installieren.

## Struktur

- `index.html` – ToolSuite-Startseite
- `tools.json` – Titel, Kurzbeschreibung und Ziel-URL jeder Anwendung
- `shared/` – Logo, Gestaltung, Theme- und PWA-Code
- `icons/` – Installationssymbole der ToolSuite
- `scripts/build-site.mjs` – erstellt das auf Web-Dateien begrenzte Pages-Paket
- `.github/workflows/pages.yml` – Deployment nach GitHub Pages

## Neues Werkzeug ergänzen

1. Eigenes Repository für das neue Werkzeug anlegen und dort eine eigene Pages-Veröffentlichung einrichten.
2. Die Anwendung unabhängig versionieren und deployen.
3. Einen Eintrag mit `id`, `name`, `category`, `description`, `href` und `symbol` in `tools.json` ergänzen.
4. Den Hub veröffentlichen. Er verlinkt anschließend auf die eigenständige Anwendung.

Die Startseite erzeugt ihre Karten aus `tools.json`. Änderungen an einem Werkzeug müssen dadurch nicht den Hub deployen. Für frühere URLs unter `/tools/<id>/` erzeugt der Build Weiterleitungen.

## Lokal ansehen

Im Repository-Stamm starten:

```powershell
node serve.mjs
```

Danach `http://localhost:8080` öffnen. Die ToolSuite-PWA benötigt HTTP oder HTTPS für Installations- und Offline-Funktionen.

## GitHub Pages aktivieren

Repository-Einstellungen unter **Settings → Pages → Build and deployment** auf **GitHub Actions** stellen. Pushes auf `main` und manuelle Workflow-Aufrufe erstellen und veröffentlichen das Pages-Artefakt.

Der Workflow veröffentlicht den Hub aus `dist-site/`. Arbeitsregeln und Desktop-Build-Dateien werden nicht als Pages-Artefakt aufgenommen.

## Eigenständige Werkzeug-Repositories

- RohrRunner: `https://github.com/MrK235/RohrRunner`
- F-Gase Navigator: `https://github.com/MrK235/f-gas-navigator`
- PDF Plan-Messwerkzeug: `https://github.com/MrK235/pdf-plan-messwerkzeug`

Jedes Werkzeug wird aus seinem eigenen Repository veröffentlicht. Der Hub enthält keine App-Kopien; neue Änderungen am Tool erscheinen über dessen eigene Pages-Veröffentlichung.
