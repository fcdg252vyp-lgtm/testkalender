# Grafikkalender Team

Diese Version enthält:

- zusammenhängende Projektblöcke mit einheitlicher Balkenbreite
- automatisch breitere Monate bei vielen parallelen Projekten
- Projekte per Drag-and-drop verschieben
- Projektende mit dem unteren Griff verändern
- Projektauswahl als Mehrfachfilter
- Statuskennzeichnung in den Projektbalken
- Verantwortliche Person und Kategorie
- Rückgängig-Funktion
- österreichische Feiertage
- bereits eingetragene Projekte aus dem PDF
- optionale gemeinsame Datenspeicherung über Supabase
- Live-Aktualisierung für mehrere Teammitglieder

## Lokal testen

`index.html` öffnen. Ohne Supabase werden die Daten im Browser gespeichert.

## Als Team verwenden

1. Kostenloses Supabase-Projekt erstellen.
2. Den Inhalt von `supabase.sql` im Supabase SQL Editor ausführen.
3. In Supabase unter Project Settings → API die Project URL und den anon/public Key kopieren.
4. Beide Werte in `config.js` eintragen.
5. Den gesamten Ordner bei Vercel, Netlify oder auf einem Firmenserver veröffentlichen.
6. Den Link an das Team senden.

Beispiel in `config.js`:

```js
window.GRAFIKKALENDER_CONFIG = {
  supabaseUrl: "https://DEIN-PROJEKT.supabase.co",
  supabaseAnonKey: "DEIN-ANON-KEY",
  tableName: "projects"
};
```

## Sicherheit

Die mitgelieferte SQL-Datei ist für eine einfache interne Teamfreigabe gedacht. Jeder, der die Website kennt, kann Projekte bearbeiten. Für vertrauliche Daten sollte später eine Benutzeranmeldung mit Rollen ergänzt werden.


## Projektfilter

Die Liste wird automatisch aus den Projektkürzeln aufgebaut. Wird ein neues Projekt mit einem neuen Kürzel gespeichert, erscheint es automatisch in der Auswahl. Ohne Kürzel wird der Projektname verwendet.


## Filterlegende

Die Legende unter dem Kalender dient gleichzeitig als Filter. Einzelne Projektarten können ein- und ausgeblendet werden. „Alle“ und „Keine“ steuern die Gesamtauswahl. Neue Projektkürzel erscheinen automatisch.


## Modernisierte Raster-Version
Diese Variante behält Drag & Drop, Größenänderung, Filter, Bearbeitung, lokale Speicherung und Supabase-Synchronisierung. Projektkarten zeigen Kürzel, Zeitraum und Projektname.


## Änderungen in dieser Version

- Projektblöcke ohne abgerundete Ecken
- Monatsbezeichnungen am oberen Rand des Kalenders
- Projektzahlen in der Legende zählen monatsübergreifende, direkt anschließende PDF-Segmente nur einmal


## Originalabgleich PDF v30

- Fortlaufende Projekte über Monatsgrenzen sind als ein Projekt gespeichert.
- Industriemagazin-Ausgaben mit Bundesland-Beilage sind gekoppelt, z. B. `IM + Stmk.`.
- Der irrtümlich doppelte Kärnten-Eintrag am 1.-2. Oktober wurde entfernt.
- Die Legendenanzahl zählt echte Projekte und keine Monatssegmente.
