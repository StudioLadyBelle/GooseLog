<p align="center">
  <img src="assets/icon-rund.png" width="120" alt="Goose-Log-Icon">
</p>

<h1 align="center">Goose Log 🪿💗</h1>

**Ein Dankbarkeitsglas für deinen iPhone-Homescreen.**
Schreib jeden Tag auf, wofür du dankbar bist – auf Wunsch mit Foto – und dein Glas füllt sich Herz für Herz. Jeden Monat beginnt ein neues Glas.

<p align="center">
  <img src="assets/beispiel-glas.png" width="220" alt="Goose-Log-Widget">
</p>

## Was Goose Log kann

- 🫙 **Homescreen-Widget:** ein Glas, das sich mit bunten Herzen füllt (bis zu 60 pro Monat)
- ✍️ **Schnelle Eingabe:** ein Tipp aufs Icon, die Frage „Wofür bist du dankbar?“ erscheint direkt über dem Homescreen
- 📷 **Fotos:** aus der Mediathek wählen oder direkt mit der Kamera aufnehmen
- 🔔 **Erinnerungen:** jeden Tag um 9:00 und 21:00 Uhr
- 🔒 **Sperrbildschirm:** Mini-Glas als Widget und ein Knopf für neue Einträge
- 📖 **Rückblick:** alle Erinnerungen nach Monaten sortiert, mit Fotos
- 🛡️ **Privat:** alles bleibt in deiner iCloud, es wird nichts irgendwohin gesendet

<p align="center">
  <img src="assets/popup-text.png" width="260" alt="Wofür bist du dankbar?">
  <img src="assets/popup-foto.png" width="260" alt="Foto dazu?">
</p>

## Was du brauchst

- ein iPhone mit iOS 18 oder neuer
- die kostenlose App [Scriptable](https://apps.apple.com/app/scriptable/id1405459188)
- die App **Kurzbefehle** (ist auf jedem iPhone vorinstalliert)

---

## Einrichtung

Die Reihenfolge ist wichtig. Plane etwa 10 Minuten ein.

### 1. Scriptable installieren
Lade Scriptable aus dem App Store und öffne es einmal. Dabei legt die App in iCloud Drive den Ordner **Scriptable** an.

### 2. Das Skript installieren
1. Öffne die Datei [`Goose Log.js`](Goose%20Log.js) hier auf GitHub und tippe auf **Download** (Pfeil-Symbol oben rechts).
2. Öffne die Datei in der **Dateien**-App, tippe auf **Teilen** → **In Dateien sichern** → **iCloud Drive** → **Scriptable**.
3. In Scriptable erscheint jetzt das Skript **Goose Log**.

> ⚠️ Benenne das Skript nicht um. Der Kurzbefehl sucht genau nach dem Namen „Goose Log“.

### 3. Fotoalbum anlegen (optional)
Wenn du mit der Kamera ein Foto aufnimmst, speichert der Kurzbefehl es auch in deiner Mediathek. Möchtest du diese Fotos gesammelt haben, lege vorher in der **Fotos**-App ein Album an:
**Fotos** → **Alben** → **+** → **Neues Album** → z. B. „Goose Log“.

### 4. Den Kurzbefehl hinzufügen
1. Öffne diesen Link auf deinem iPhone: **👉 [Kurzbefehl „Goose Log“ laden](https://www.icloud.com/shortcuts/1dd93f3afe5f47cab9bf79f70f58afe5)**
2. Tippe auf **Kurzbefehl hinzufügen**.
3. Du wirst gefragt, in welches Album Kamera-Fotos gespeichert werden sollen. Wähle dein Album aus Schritt 3 oder „Letzte“.
4. Lass den Namen **Goose Log** unverändert. Die Push-Mitteilungen starten den Kurzbefehl über diesen Namen.
5. Tippe einmal auf den Kurzbefehl, um ihn zu testen, und erlaube alle Abfragen (Scriptable, Fotos, Kamera).

Erscheint die Mitteilung „Herz ins Glas gelegt 💗“, hat alles geklappt.

<img src="assets/mitteilung.png" width="400" alt="Herz ins Glas gelegt">

> Der Link funktioniert nicht? Unten unter [Kurzbefehl selbst bauen](#kurzbefehl-selbst-bauen) steht, wie du ihn von Hand baust.

### 5. Push-Erinnerungen einschalten
1. Öffne **Scriptable** und tippe auf **Goose Log**.
2. Wähle im Menü **Push-Erinnerungen einrichten**.
3. Erlaube Mitteilungen, wenn Scriptable danach fragt.

Ab jetzt bekommst du jeden Tag um 9:00 und 21:00 Uhr eine Erinnerung. Tippst du darauf, startet direkt der Kurzbefehl.

Kommt nichts an? Prüfe unter **Einstellungen → Mitteilungen → Scriptable**, ob Mitteilungen erlaubt sind, und ob ein Fokus (z. B. „Schlafen“) Scriptable stummschaltet.

### 6. Das Glas-Widget auf den Homescreen legen
1. Halte eine freie Stelle auf dem Homescreen gedrückt → **Bearbeiten** → **Widget hinzufügen**.
2. Suche **Scriptable**, wähle die **kleine** Größe und tippe auf **Widget hinzufügen**.
3. Halte das neue Widget gedrückt → **Widget bearbeiten** → bei **Script** „Goose Log“ wählen.

### 7. Den Kurzbefehl als App-Icon auf den Homescreen legen
So öffnet sich die Frage mit einem Tipp, direkt über deinem Homescreen:
1. Kurzbefehle-App → Kachel **Goose Log** gedrückt halten → **Teilen** → **Zum Home-Bildschirm**.
2. Tippe auf das kleine Icon → **Foto auswählen** und nimm das Goose-Log-Icon aus dem Ordner [`assets/`](assets/) (vorher in deine Fotos speichern).
3. Name „Goose Log“ lassen → **Hinzufügen**.

### 8. Sperrbildschirm (optional)
- **Knopf für neue Einträge:** Sperrbildschirm gedrückt halten → **Anpassen** → **Sperrbildschirm** → Taschenlampe oder Kamera mit **–** entfernen → **+** → **Kurzbefehl** → „Goose Log“.
- **Mini-Glas:** Im gleichen Bearbeitungsmodus auf den Bereich unter der Uhr tippen → **Scriptable** → rund oder breit → Widget antippen → Script „Goose Log“.

<img src="assets/sperrbildschirm.png" width="400" alt="Goose-Log-Knopf auf dem Sperrbildschirm">

---

## So benutzt du Goose Log

| Was du tun möchtest | So geht's |
|---|---|
| Neue Erinnerung | Goose-Log-Icon antippen (oder auf die Push-Mitteilung) |
| Alle Erinnerungen ansehen | Auf das Glas-Widget tippen |
| Eintrag löschen | Scriptable → Goose Log → **Einträge verwalten** → Eintrag antippen |
| Widget-Vorschau | Scriptable → Goose Log → **Widget-Vorschau** |

<p align="center">
  <img src="assets/menue.png" width="200" alt="Menü">
  <img src="assets/erinnerungen-ansehen.png" width="200" alt="Rückblick">
  <img src="assets/erinnerungen-verwalten.png" width="200" alt="Einträge verwalten">
</p>

**Gut zu wissen:**
- Jeden Monat beginnt ein leeres Glas. Alte Monate siehst du im Rückblick.
- iOS entscheidet selbst, wann sich Widgets aktualisieren. Ein neues Herz kann deshalb ein paar Minuten brauchen.
- In ein Glas passen 54 Herzen. Mehr Einträge werden gespeichert, aber nicht mehr gezeichnet.

---

## Anpassen

Alle Einstellungen stehen oben im Skript. Öffne es in Scriptable und ändere die Werte:

| Einstellung | Wo im Skript |
|---|---|
| Herzfarben | `FARBEN` |
| Text der Push-Mitteilung | `PUSH_TEXT` |
| Uhrzeiten der Erinnerungen | `PUSH_ZEITEN`, z. B. `[[8, 30], [20, 0]]` für 8:30 und 20:00 Uhr |
| Name des Kurzbefehls | `KURZBEFEHL` |

Nach Änderungen an Text oder Uhrzeiten im Menü erneut **Push-Erinnerungen einrichten** tippen.

**Eigene Glas-Illustration:** Speichere ein Bild namens `glas.png` (300 × 360 px, transparenter Hintergrund) in **iCloud Drive → Scriptable → Goose Log**. Das Widget nutzt dann dein Glas und legt die Herzen in den unteren Bereich.

---

## Deine Daten

Alles liegt in **iCloud Drive → Scriptable → Goose Log**:
- `erinnerungen.json`: deine Einträge
- `bilder/`: deine Fotos

Goose Log sendet nichts ins Internet. Für ein Backup kopierst du einfach diesen Ordner.

---

## Hilfe bei Problemen

| Problem | Lösung |
|---|---|
| Mitteilung sagt „Keine Erinnerung eingegeben“ | Im Kurzbefehl beim **Wörterbuch** prüfen: Die Schlüssel müssen klein `text` und `foto` heißen, `text` braucht den Wert „Bereitgestellte Eingabe“. |
| Pop-up „Welche Option meinst du?“ | Bei **Run Script** → **Input Type** auf „Dictionary or List (JSON)“ stellen und das Wörterbuch ins Eingabefeld setzen. |
| Scriptable-App öffnet sich bei jedem Eintrag | Bei **Run Script** „Beim Ausführen öffnen“ ausschalten. |
| Foto fehlt im Rückblick | Bei **Bildgröße ändern** muss das Menüergebnis vom Menü „Woher?“ stehen. Bei großen Fotos zusätzlich „Allow Long Running“ einschalten. |
| Widget zeigt das neue Herz nicht | Etwas warten. iOS aktualisiert Widgets nicht sofort. |
| Keine Push-Mitteilungen | Siehe [Schritt 5](#5-push-erinnerungen-einschalten). |

---

## Kurzbefehl selbst bauen

Falls der Link nicht funktioniert, baue den Kurzbefehl **Goose Log** von Hand. So sieht er von oben nach unten aus:

```
Nach Text fragen          Aufforderung: Wofür bist du dankbar?
Aus Menü auswählen        Aufforderung: Foto dazu?
  Mit Foto
    Aus Menü auswählen    Aufforderung: Woher?
      Kamera
        Foto aufnehmen
        In Fotoalbum sichern
      Mediathek
        Fotos auswählen
    Ende Menü
    Bildgröße ändern      Menüergebnis (von „Woher?“), Breite 1200
    Bild konvertieren     JPEG
    Mit Base64 codieren
  Ohne Foto
Ende Menü
Wörterbuch                text = Bereitgestellte Eingabe
                          foto = Menüergebnis (von „Foto dazu?“)
Run Script (Scriptable)   Script: Goose Log
                          Input Type: Dictionary or List (JSON)
                          Eingabe: Wörterbuch
                          Beim Ausführen öffnen: aus
Mitteilung anzeigen       Script Result
```

Tipps:
- Neue Aktionen landen ganz unten. Halte sie in der Suchliste gedrückt und zieh sie direkt an die richtige Stelle.
- Variablen wählst du in der Leiste über der Tastatur oder über **Variable auswählen** aus.

---

## Unterstützen

Goose Log ist kostenlos. Wenn es dir Freude macht, freue ich mich über einen Stern ⭐ hier auf GitHub oder über einen Kaffee:

<a href="https://buymeacoffee.com/ladybelle"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-FB6000?style=for-the-badge&logo=buymeacoffee&logoColor=white" alt="Buy me a coffee"></a>

## Lizenz

- **Code** (`Goose Log.js`): [MIT-Lizenz](LICENSE). Du darfst ihn frei nutzen, verändern und weitergeben.
- **Illustrationen und Logo** (Ordner `assets/`): © LadyBelle . Nur für die private Nutzung von Goose Log, nicht zur Weiterverwendung.

