# Bürgerportal Deutschland – Demo v0.2

Fiktiver, mobiler Bürgerportal-Prototyp im schlichten, iOS-inspirierten Design. Keine echte staatliche App, keinerlei Ausweis-, Bank-, Grundbuch-, KI- oder Behördenanbindung. Sämtliche Personen, Leistungen, Bescheide und Beträge sind frei erfunden. Die Demo stellt keine Aussage über aktuell geltendes Leistungs-, Steuer- oder Bezahlkartenrecht dar.

## Update von v0.1 in deinem bestehenden GitHub-Repository

1. ZIP entpacken.
2. In deinem bestehenden Repository `buerger-app` unter **Code → Add file → Upload files** die vier Dateien `index.html`, `style.css`, `data.js` und `app.js` aus diesem Paket hochladen. Alternativ alle Dateien inklusive README und Tests aktualisieren. Die ZIP-Datei selbst nicht hochladen.
3. Bestehende gleichnamige Dateien ersetzen (Commit changes). Falls GitHub einen neuen Branch anbietet, direkt auf `main` committen, sofern die Einstellungen es erlauben.
4. GitHub Pages ist bereits eingerichtet; es veröffentlicht nach dem Commit erneut. Nach erfolgreicher Bereitstellung Seite neu laden (bei älterem Stand am Mac z. B. Shift + Neu laden).

Die App enthält eine lokale Migration von v0.1: zusätzlich registrierte Vermögenswerte, aktive Profilauswahl, freiwillige Freigaben und Gelesen-Status bleiben erhalten. Die ursprünglichen Demo-Bewegungen werden um die neuen Beispiele erweitert. Gleicher Browser und gleiche Website-Adresse erforderlich; keine geräteübergreifende Synchronisation.

## Neu in v0.2

- **Bürgerportal Deutschland** mit deutscher Flagge; klar als nicht amtliche Demo markiert.
- **Deutschland-Konto:** staatliche Erstattungen und Zuschüsse, Einkünfte nach allen sieben Einkommensteuer-Kategorien, separate frei verfügbare und zweckgebundene Guthaben, Ausgänge und Belege. Fiktive manuelle Überweisungen, Kartenkäufe und Einkommensbuchungen können erfasst werden.
- **Verwendungsnachweise:** Zuordnung der Ausgänge innerhalb desselben Guthabens zunächst zu ältesten verfügbaren staatlichen Zuflüssen. Bei Karte nachvollziehbarer Beleg; bei freien Überweisungen nur Nachweis des Zieles/Zwecks, keine Information zur Weiterverwendung auf einem externen Konto. Kategorien sind reine Simulation, keine Durchsetzung rechtlicher Einkaufsregeln.
- **Zinsen:** nur freies Guthaben, 2,75 % p.a. als fester Demo-Referenzzins der EZB-Einlagefazilität (gültig ab 23.12.2026). Kein separater deutscher Zinssatz und kein Live-Abruf. Beispiel-Zinsgutschrift für vier Tage und optional 30 Tage mit unverändertem Guthaben simulieren. Quelle: https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html.
- **Vermögen:** Immobilien, Fahrzeuge und weitere Mobilien, Finanzvermögen (Aktien, Fonds, Bankguthaben, Bargeld usw.), Unternehmensbeteiligungen, sonstige Vermögenswerte sowie Verbindlichkeiten. Detailansichten mit optionaler Herkunft, Erwerbsdaten, Zustand und Beschreibung; Immobilien mit fiktivem Grundbuch. Werte beziehen sich auf den eigenen Anteil; freies Deutschland-Konto fließt automatisch ins Nettovermögen ein. Bezahlkartengeld bleibt separat; keine automatische Synchronisation externer Vermögensbestände.
- **Bund-AI:** simulierte Einzelschätzung und Gesamtschätzung mit Unsicherheitsband, erklärter Methodik und optionaler Übernahme. Kein echter KI-Dienst, keine amtliche Bewertung, keine Marktpreise. Wiederholte Schätzung mit gleichen Eingaben führt nicht zu kumulativer Wertsteigerung.
- **Behördenpostfach:** weitere fiktive Bescheide, Strafzettel, Grundsteuer und Nachrichten je Profil. Schreiben und Antworten an Demo-Behörden erzeugen lokale gesendete Nachrichten und simulierte Eingangsbestätigungen. Es werden keine echten Kontakte hergestellt.
- **Acht Profile:** ein zusätzlicher vermögender Charakter ohne laufendes Einkommen. Individuelle Konten und Vermögenswerte. Die beiden Steuererklärungen bleiben ausgegraut.

## Lokal auf dem Mac

`index.html` öffnen. Keine Installation oder Zugangsdaten erforderlich. Beim Öffnen als Datei kann der lokale Speicher je nach Browser eingeschränkt sein. Alle Demo-Daten im jeweiligen Browserspeicher; keine externen Integrationen.

## Tests

`node --test test.cjs` (Node.js 18+, keine zusätzlichen Pakete). Das ausführliche Prüfergebnis steht in TESTS.md.
