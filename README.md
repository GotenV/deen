# Deen — Islam App

Moderne Islam-Web-App für iPhone/Safari/GitHub Pages.

## Features
- Aktuelle Gebetszeiten für Zürich per Diyanet-Seite mit Browser-Proxy und Fallback
- Deutsch, Türkisch, Arabisch UI/Content
- Quran-Suren per API mit Arabisch + Übersetzung
- Audio-Rezitation
- Duas & Adhkar
- Hadith des Tages
- Tasbih-Counter mit Speicher
- Qibla-Berechnung per Standort
- Ramadan-Bereich
- PWA Manifest + Service Worker
- iPhone 16 Pro Max Glass Design

## GitHub Pages Hosting
1. ZIP entpacken.
2. Alles in ein GitHub Repository hochladen.
3. GitHub → Settings → Pages.
4. Source: Deploy from branch.
5. Branch: main, Folder: /root.
6. Speichern und Link öffnen.

## Dateien
- index.html
- style.css
- script.js
- manifest.json
- sw.js
- data/app-data.js
- assets/icon.svg

## Diyanet Quelle
Gebetszeiten werden primär von https://namazvakitleri.diyanet.gov.tr/tr-TR/14547/zurih-namaz-vakitleri geladen. Falls der Browser/Proxy blockiert, nutzt die App einen Fallback-Snapshot.

## Update
- Arabisches Alphabet mit lateinischer Aussprache hinzugefügt.
- Gebetszeiten nutzen zuerst eine lokale Diyanet-Zürich-Tabelle, damit keine falschen API-Zeiten angezeigt werden.

## Final Fix
- Entfernt alte falsche Fallback-Gebetszeiten vollständig.
- Quran Reader zeigt unter jedem arabischen Vers eine lateinische Umschrift.
- Service Worker Cache auf v3 gesetzt; nach Upload einmal Safari Cache löschen oder Seite neu installieren.
