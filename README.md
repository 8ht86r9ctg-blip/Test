# Schweden-Quest 🇸🇪🚐

Eine spielerische (gamifizierte) Web-App, die dir hilft, deinen **Wohnmobil-Camping-Urlaub in Schweden** vorzubereiten.

Statt einer langweiligen Checkliste sammelst du **XP**, steigst im **Level** auf, schaltest **Abzeichen** frei und testest dein Wissen im **Schweden-Quiz**.

## Funktionen

- **🎯 Missionen** – Interaktive Vorbereitungs-Checklisten in 4 Kategorien (Dokumente, Wohnmobil-Check, Packen, Route). Jede erledigte Aufgabe gibt XP.
- **🧠 Wissensquiz** – Teste dein Wissen über schwedische Verkehrsregeln, das Jedermannsrecht (Allemansrätten), Bezahlen u. v. m.
- **🗣️ Schwedisch** – Lernkarten mit nützlichen Reise-Vokabeln und Aussprache.
- **🏅 Abzeichen** – Schalte 8 Erfolge frei, indem du Kategorien abschließt und das Quiz meisterst.
- **💡 Tipps** – Kompakte Reise-Infos für Schweden.
- **💾 Auto-Speichern** – Dein Fortschritt wird lokal im Browser (localStorage) gespeichert.

## Starten

Keine Installation nötig – einfach `index.html` im Browser öffnen:

```bash
# Direkt öffnen
xdg-open index.html      # Linux
open index.html          # macOS

# Oder mit lokalem Server
python3 -m http.server 8000
# dann http://localhost:8000 aufrufen
```

## Aufbau

| Datei | Inhalt |
|-------|--------|
| `index.html` | Struktur & Tabs |
| `style.css`  | Design (Schweden-Farben Blau/Gelb) |
| `data.js`    | Spieldaten: Missionen, Quizfragen, Phrasen, Abzeichen, Tipps |
| `app.js`     | Spiel-Logik: XP, Level, Speichern, Quiz |

> Hinweis: Die Inhalte (Verkehrsregeln, Promillegrenzen etc.) dienen der Orientierung. Prüfe vor der Reise aktuelle offizielle Quellen.

God resa! 🌲
