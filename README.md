# Bürger. – Demo (Version 0.1)

Ein fiktiver, mobiler Bürgerportal-Prototyp im schlichten, iOS-inspirierten Design. Keine echte staatliche App, keinerlei Ausweis-, Bank- oder Behördenanbindung. Sämtliche Personen, Leistungen und Beträge sind frei erfunden; die Beispielzahlungen stellen insbesondere keine Aussage über aktuell geltendes Leistungs- oder Steuerrecht dar.

## Auf dem Mac ausprobieren

ZIP entpacken und `index.html` doppelklicken. Ein Server ist für die Demo nicht erforderlich. Änderungen an Profilen werden im lokalen Browserspeicher abgelegt, soweit der Browser lokalen Speicher unterstützt.

## Mit GitHub Pages veröffentlichen

1. Ein neues, leeres Repository in GitHub anlegen.
2. Alle Dateien aus diesem Paket entpackt in das Hauptverzeichnis des Repositorys laden (nicht die ZIP allein).
3. In **Settings → Pages** als Quelle „Deploy from a branch“ wählen, Branch `main` und Ordner `/ (root)`, speichern.
4. Sobald der Pages-Link bereit ist, die App mobil oder am Desktop öffnen.

Alle Pfade sind relativ, daher funktioniert die App auch unter dem üblichen Repository-Pfad. Keine npm-Installation, keine Zugangsdaten, kein Backend und kein GitHub-Token in der Konfiguration. Die Veröffentlichung wurde noch nicht vorgenommen.

## Funktionsumfang

- Personalausweis als fiktives Account-Profil mit Führerscheinklassen, freiwilligen Angaben und Datenschutzschaltern.
- Sieben getrennte Demo-Profile: Ingenieur, Studentin, Pflegefachkraft, Rentner, Arbeitssuchender, Architektin und Auszubildender.
- Deutschland-Konto: gesamtes Guthaben, Bezahlkartenanteil und frei verfügbares Geld, Filter und Zahlungsdetails; fiktive staatliche Zahlungseingänge und private Einkünfte.
- Vermögen: Immobilien und Fahrzeuge ansehen oder fiktiv registrieren (Bruttowerte, keine Schulden); nur beim aktiven Profil.
- Behördenpostfach: erfundene Bescheide und Nachrichten mit Gelesen-Status.
- Einkommensteuererklärung und Vermögensteuererklärung sind nur deaktivierte Platzhalter.

Alle Daten und gespeicherten Änderungen verbleiben lokal im jeweiligen Browser. Nicht als echte Identitäts- oder Finanzsoftware verwenden. Keine echten personenbezogenen Daten eingeben.

## Tests

`node --test test.cjs` (Node.js 18 oder aktueller, keine Pakete nötig). Siehe `TESTS.md`.

## Dateien

- index.html: Einstieg
- style.css: Responsive Gestaltung
- data.js: Fiktive Profile und Anwendungslogik
- app.js: Oberfläche und Interaktion
- test.cjs: Automatisierte Funktionstests
- .nojekyll: Statische Veröffentlichung auf GitHub Pages
