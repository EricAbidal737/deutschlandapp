# Testprotokoll · v0.1

Automatisiert: 11 Tests bestanden (Node.js-integrierter Test Runner).

- Sieben eindeutige Profile, Hauptprofil lediger Ingenieur
- Kontostand = frei verfügbares Geld + Bezahlkartengeld bei allen Profilen
- Korrekte Beispielsummen für zwei Profile
- Profilwechsel aktualisiert Konto und Vermögen
- Immobilienregistrierung bleibt beim ausgewählten Profil
- Fahrzeugregistrierung sowie Validierung negativer/ungültiger Eingaben
- Datenschutz-Einstellungen sind profilbezogen
- Postfach-Gelesenstatus ist profilbezogen
- Serialisierung und Wiederherstellung des Datensatzes
- Deaktivierte Steuerplatzhalter und keine externen Integrationsaufrufe

Zusätzlich im interaktiven Chrome-Browser überprüft:
- Startansicht und alle sieben auswählbaren Profile
- Ingenieur: 4.682,40 € Gesamtguthaben, davon 0,00 € Bezahlkarte
- Zahlungsfilter Staat und Details der Steuererstattung
- Patrick Lange: 1.120,00 € gesamt, 120,00 € Bezahlkarte, 1.000,00 € frei verfügbar
- Fahrzeug über Formular mit 2.500 € registriert; danach direkt angezeigt
- Postfach-Nachricht geöffnet
- Freigabe des Berufsstands deaktiviert und im Profil als nicht freigegeben angezeigt
- Nach Neuladen: Profil und registriertes Fahrzeug weiterhin vorhanden
- Wechsel zum Ingenieur: Testfahrzeug dort nicht sichtbar
- Beide Steuererklärungen sichtbar und nicht anklickbar
- Desktopansicht visuell geprüft; responsive CSS vorhanden. Kein Gerätetest auf einem physischen iPhone durchgeführt.

Testdaten der Browsersitzung werden nicht mitgeliefert: Das Projekt startet mit den sieben ursprünglichen Beispielprofilen. GitHub-Pages-Veröffentlichung / produktive Behörden-, Steuer- und Zahlungsfunktionen nicht getestet, weil nicht Teil der Demo.
