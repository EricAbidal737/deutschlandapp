# Testprotokoll · v0.2

**17 automatisierte Tests bestanden.** Ausgeführt mit Node.js Test Runner; JavaScript-Syntax zusätzlich geprüft.

- Acht eindeutige Profile, einschließlich Vermögensprofil ohne Einkünfte
- Guthaben und Zwischenstände konsistent und nicht negativ
- Jede Bezahlkartenabbuchung vollständig einer staatlichen Gutschrift zugeordnet
- Staatliche Verwendungsnachweise stimmen bis auf den Cent
- Alle sieben Einkunftsarten im Beispieldatensatz
- Manuelle Einkommensbuchung profilbezogen
- Freie Überweisung belastet ausschließlich das freie Konto; Überziehung abgelehnt
- Kartenbuchung belastet ausschließlich die Karte; Mittelherkunft nachvollziehbar
- 2,75 % p.a.; Verzinsung nur für freie Mittel, 30-Tage-Simulation
- Alle sechs Vermögenskategorien einschließlich Verbindlichkeiten
- Nettovermögen korrekt einschließlich freiem Deutschland-Konto
- Bund-AI-Schätzband, Nominalwerte, keine Wiederholungsspirale
- Vermögensdaten und Schätzungen profilbezogen
- Grundsteuer/Verwarnung und lokal simulierter Behördenkontakt
- Datenschutz- und Lesestatus profilbezogen
- Migration von v0.1 (zusätzliche Werte, Profilwahl, Freigaben, Lesestatus)
- Steuerfelder deaktiviert, keine realen Netzwerkoperationen

## Interaktive Chrome-Browsertests

- Name und Flagge vorhanden; Kontoansicht beim Ingenieur mit freiem Guthaben 4.111,64 €, Kartenguthaben 46 € und Zinsstand 2,75 % eröffnet.
- Fiktive 20-€-Überweisung: nur das frei verfügbare Konto belastet; Kartenbetrag unverändert.
- 5,50-€-Lebensmittelzahlung über Bezahlkarte: neuer Kartenstand 40,50 €; Mittelherkunft und zugehöriger Verwendungsnachweis in der Zahlungshistorie nachvollziehbar.
- 30-Tage-Zinssimulation: 9,25 € wurden dem freien Guthaben gutgeschrieben, während das Kartenkonto unverändert blieb.
- Immobilienuntermenü mit Herkunft, fiktives Grundbuch und Bund-AI-Schätzung geöffnet. Schätzwert nach Übernahme im Vermögensbereich angezeigt.
- Schenkung von 500 € Test-Aktien registriert; Herkunft in Detailansicht angezeigt.
- Grundsteuerbescheid und Verwarnung im Postfach angezeigt; Demo-Nachricht und Eingangsbestätigung im Postfach geprüft.
- Acht Profile sichtbar; Clara ohne Einkünfte, aber 1.114.000 € simuliertes Nettovermögen.
- Neuladen erhält ausgewähltes Profil; Gesamtschätzung zeigt bisherigen und geschätzten Nettowert samt Differenz.
- Keine echte Zahlung, Veröffentlichung oder Behördenkommunikation getestet. Kein physischer iPhone-Gerätetest.

Die Browser-Testbuchungen sind nur in der internen Testbrowser-Sitzung entstanden und nicht Bestandteil des gelieferten Beispieldatensatzes.
