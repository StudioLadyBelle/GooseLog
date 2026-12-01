// Goose Log 🪿💗 – Dankbarkeits-Widget für Scriptable (iPhone)
// Jeden Tag eine Erinnerung -> ein Herz ins Glas. Jeden Monat ein neues Glas.
//
// Anleitung & neueste Version: siehe README.md im GitHub-Repository.
// Lizenz: MIT (gilt für den Code, nicht für die Illustrationen im Ordner assets/)
//
// WICHTIG: Das Skript muss in Scriptable "Goose Log" heißen,
// und der Kurzbefehl ebenfalls "Goose Log" (siehe KURZBEFEHL unten).
//
// Eigene Illustration: Lege ein Bild "glas.png" (300 x 360 px, transparenter
// Hintergrund) in iCloud Drive > Scriptable > Goose Log.
// Dann wird dein Glas statt des gezeichneten verwendet.

const ORDNER = "Goose Log"
const ALTER_ORDNER = "Dankbarkeitsglas" // frühere Versionen – wird automatisch übernommen
// Herzfarben: Rosa, Orange, Off-White
const FARBEN = [
  "#FF6B8B", "#FF8FA3", "#F7A1C4", "#E85D75", "#FFB3C1", "#FF7AA2", "#F48FB1", "#FFC2D1", // Rosa
  "#FB6000", "#FF8A3D", "#FFB27A",                                                       // Orange
  "#FFF8EE"                                                                              // Off-White
]
const HELLE_FARBEN = ["#FFF8EE"] // bekommen einen zarten Rand, damit man sie im Glas sieht
const TEXTFARBE = new Color("#2E4A66")

// Push-Erinnerungen
const PUSH_TITEL = "Goose Log"
const PUSH_TEXT = "💗🪿💗 Hey du! Schlaue Gänse halten fest, wofür sie dankbar sind 💗🪿💗"
const PUSH_ZEITEN = [[9, 0], [21, 0]] // 9:00 und 21:00 Uhr
const KURZBEFEHL = "Goose Log" // Name deines Kurzbefehls – Tippen auf die Mitteilung startet ihn

const fm = FileManager.iCloud()
const dir = fm.joinPath(fm.documentsDirectory(), ORDNER)
const bilderDir = fm.joinPath(dir, "bilder")
const dataPath = fm.joinPath(dir, "erinnerungen.json")
const glasPath = fm.joinPath(dir, "glas.png")

// Umzug: Einträge aus dem alten Ordner "Dankbarkeitsglas" übernehmen
const alterDir = fm.joinPath(fm.documentsDirectory(), ALTER_ORDNER)
if (!fm.fileExists(dir) && fm.fileExists(alterDir)) fm.move(alterDir, dir)

if (!fm.fileExists(dir)) fm.createDirectory(dir)
if (!fm.fileExists(bilderDir)) fm.createDirectory(bilderDir)

const datumFmt = new DateFormatter()
datumFmt.locale = "de_DE"
datumFmt.dateFormat = "d. MMMM yyyy"

const monatFmt = new DateFormatter()
monatFmt.locale = "de_DE"
monatFmt.dateFormat = "MMMM yyyy"

// ---------- Daten ----------

async function laden() {
  if (!fm.fileExists(dataPath)) return []
  await fm.downloadFileFromiCloud(dataPath)
  try {
    return JSON.parse(fm.readString(dataPath))
  } catch (e) {
    return []
  }
}

function speichern(liste) {
  fm.writeString(dataPath, JSON.stringify(liste, null, 2))
}

function monatsKey(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0")
}

function tagesKey(d) {
  return monatsKey(d) + "-" + String(d.getDate()).padStart(2, "0")
}

// ---------- Zeichnen ----------

function zufall(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 10000
  return x - Math.floor(x)
}

function herzPfad(cx, cy, s) {
  const P = (x, y) => new Point(x, y)
  const p = new Path()
  p.move(P(cx, cy - 0.15 * s))
  p.addCurve(P(cx - 0.5 * s, cy - 0.1 * s), P(cx - 0.1 * s, cy - 0.5 * s), P(cx - 0.5 * s, cy - 0.45 * s))
  p.addCurve(P(cx, cy + 0.45 * s), P(cx - 0.5 * s, cy + 0.2 * s), P(cx - 0.15 * s, cy + 0.3 * s))
  p.addCurve(P(cx + 0.5 * s, cy - 0.1 * s), P(cx + 0.15 * s, cy + 0.3 * s), P(cx + 0.5 * s, cy + 0.2 * s))
  p.addCurve(P(cx, cy - 0.15 * s), P(cx + 0.5 * s, cy - 0.45 * s), P(cx + 0.1 * s, cy - 0.5 * s))
  p.closeSubpath()
  return p
}

// Standard-Anordnung für das gezeichnete Glas (300 x 360)
const STANDARD_LAYOUT = { startX: 66, startY: 312, abstand: 28, reihenAbstand: 26, groesse: 30, oben: 95, proReihe: 6 }

// Anordnung für eine eigene glas.png – Anteile der Bildgröße (0 = links/oben, 1 = rechts/unten).
// Passt das nicht zu deiner Illustration, hier die Werte anpassen.
const EIGENES_GLAS = { links: 0.12, rechts: 0.88, boden: 0.93, oben: 0.36, proReihe: 7 }

function eigenesLayout(breite, hoehe) {
  const x0 = EIGENES_GLAS.links * breite
  const boxBreite = (EIGENES_GLAS.rechts - EIGENES_GLAS.links) * breite
  const n = EIGENES_GLAS.proReihe
  const groesse = boxBreite / (n + 0.5)
  const abstand = (boxBreite - groesse) / (n - 0.5)
  return {
    startX: x0 + groesse / 2,
    startY: EIGENES_GLAS.boden * hoehe - groesse / 2,
    abstand,
    reihenAbstand: groesse * 0.85,
    groesse,
    oben: EIGENES_GLAS.oben * hoehe + groesse / 2,
    proReihe: n
  }
}

function herzenZeichnen(dc, eintraege, L = STANDARD_LAYOUT) {
  const groesse = L.groesse
  const k = groesse / 30 // Skalierung für Wackeln und Glanzpunkt
  eintraege.forEach((e, i) => {
    const reihe = Math.floor(i / L.proReihe)
    const spalte = i % L.proReihe
    const seed = Number(e.id) || i + 1
    const x = L.startX + spalte * L.abstand + (reihe % 2) * (L.abstand / 2) + (zufall(seed) - 0.5) * 8 * k
    const y = L.startY - reihe * L.reihenAbstand + (zufall(seed + 1) - 0.5) * 6 * k
    if (y < L.oben) return // Glas ist voll :)
    const farbe = FARBEN[e.farbe % FARBEN.length]
    dc.addPath(herzPfad(x, y, groesse))
    dc.setFillColor(new Color(farbe))
    dc.fillPath()
    if (HELLE_FARBEN.includes(farbe)) {
      dc.addPath(herzPfad(x, y, groesse))
      dc.setStrokeColor(new Color("#E3C9B0"))
      dc.setLineWidth(2)
      dc.strokePath()
    }
    // kleiner Glanzpunkt
    dc.setFillColor(new Color("#FFFFFF", 0.5))
    dc.fillEllipse(new Rect(x - 9 * k, y - 8 * k, 5 * k, 5 * k))
  })
}

function glasZeichnenStandard(dc) {
  // Deckel
  dc.setFillColor(new Color("#C9867A"))
  const deckel = new Path()
  deckel.addRoundedRect(new Rect(90, 18, 120, 30), 8, 8)
  dc.addPath(deckel)
  dc.fillPath()
  // Hals
  dc.setFillColor(new Color("#FFFFFF", 0.25))
  const hals = new Path()
  hals.addRoundedRect(new Rect(100, 46, 100, 30), 6, 6)
  dc.addPath(hals)
  dc.fillPath()
}

function glasUmriss(dc) {
  const koerper = new Path()
  koerper.addRoundedRect(new Rect(40, 70, 220, 275), 50, 50)
  dc.addPath(koerper)
  dc.setStrokeColor(new Color("#FFFFFF", 0.9))
  dc.setLineWidth(6)
  dc.strokePath()
  // Glanzstreifen
  const glanz = new Path()
  glanz.move(new Point(62, 130))
  glanz.addLine(new Point(62, 260))
  dc.addPath(glanz)
  dc.setStrokeColor(new Color("#FFFFFF", 0.6))
  dc.setLineWidth(5)
  dc.strokePath()
}

async function glasBild(eintraege) {
  const dc = new DrawContext()
  dc.opaque = false
  dc.respectScreenScale = true

  if (fm.fileExists(glasPath)) {
    await fm.downloadFileFromiCloud(glasPath)
    const glas = fm.readImage(glasPath)
    // Seitenverhältnis deiner Illustration beibehalten
    const breite = 300
    const hoehe = Math.round(300 * glas.size.height / glas.size.width)
    dc.size = new Size(breite, hoehe)
    herzenZeichnen(dc, eintraege, eigenesLayout(breite, hoehe)) // Herzen zuerst ...
    dc.drawImageInRect(glas, new Rect(0, 0, breite, hoehe))     // ... dann das Glas darüber
  } else {
    dc.size = new Size(300, 360)
    glasZeichnenStandard(dc)
    // Glasfüllung
    const koerper = new Path()
    koerper.addRoundedRect(new Rect(40, 70, 220, 275), 50, 50)
    dc.addPath(koerper)
    dc.setFillColor(new Color("#FFFFFF", 0.25))
    dc.fillPath()
    herzenZeichnen(dc, eintraege)
    glasUmriss(dc)
  }
  return dc.getImage()
}

// ---------- Mini-Glas für den Sperrbildschirm (einfarbig weiß, iOS färbt selbst) ----------

function miniGlasBild(eintraege) {
  const dc = new DrawContext()
  dc.size = new Size(300, 360)
  dc.opaque = false
  dc.respectScreenScale = true
  const weiss = new Color("#FFFFFF")

  // Deckel
  const deckel = new Path()
  deckel.addRoundedRect(new Rect(85, 10, 130, 42), 12, 12)
  dc.addPath(deckel)
  dc.setFillColor(weiss)
  dc.fillPath()

  // Glaskörper (Umriss)
  const koerper = new Path()
  koerper.addRoundedRect(new Rect(36, 66, 228, 284), 56, 56)
  dc.addPath(koerper)
  dc.setFillColor(new Color("#FFFFFF", 0.18))
  dc.fillPath()
  dc.addPath(koerper)
  dc.setStrokeColor(weiss)
  dc.setLineWidth(16)
  dc.strokePath()

  // Herzen
  const proReihe = 6
  eintraege.forEach((e, i) => {
    const reihe = Math.floor(i / proReihe)
    const spalte = i % proReihe
    const seed = Number(e.id) || i + 1
    const x = 66 + spalte * 28 + (reihe % 2) * 14 + (zufall(seed) - 0.5) * 8
    const y = 312 - reihe * 26 + (zufall(seed + 1) - 0.5) * 6
    if (y < 95) return
    dc.addPath(herzPfad(x, y, 30))
    dc.setFillColor(weiss)
    dc.fillPath()
  })
  return dc.getImage()
}

function sperrbildschirmWidget(familie, diesen, heuteSchon, jetzt) {
  const monat = monatFmt.string(jetzt).split(" ")[0]
  const w = new ListWidget()
  w.url = "scriptable:///run/" + encodeURIComponent(Script.name()) + "?ansehen=1"
  const morgen = new Date()
  morgen.setHours(24, 0, 5, 0)
  w.refreshAfterDate = morgen

  if (familie === "accessoryInline") {
    w.addText(`♥ ${diesen.length} im ${monat}`)
    return w
  }

  if (familie === "accessoryCircular") {
    w.addAccessoryWidgetBackground = true
    w.setPadding(4, 4, 4, 4)
    const bild = w.addImage(miniGlasBild(diesen))
    bild.imageSize = new Size(26, 31)
    bild.centerAlignImage()
    w.addSpacer(1)
    const t = w.addText(String(diesen.length))
    t.font = Font.boldRoundedSystemFont(12)
    t.centerAlignText()
    return w
  }

  // accessoryRectangular
  w.setPadding(0, 0, 0, 0)
  const zeile = w.addStack()
  zeile.layoutHorizontally()
  zeile.centerAlignContent()
  const bild = zeile.addImage(miniGlasBild(diesen))
  bild.imageSize = new Size(40, 48)
  zeile.addSpacer(8)
  const spalte = zeile.addStack()
  spalte.layoutVertically()
  const t1 = spalte.addText(`${diesen.length} Herzen`)
  t1.font = Font.boldRoundedSystemFont(15)
  const t2 = spalte.addText(`im ${monat}`)
  t2.font = Font.roundedSystemFont(12)
  if (!heuteSchon) {
    const t3 = spalte.addText("Heute schon dankbar?")
    t3.font = Font.roundedSystemFont(11)
    t3.textOpacity = 0.8
  }
  zeile.addSpacer()
  return w
}

// ---------- Widget ----------

async function widgetBauen(liste, familie) {
  const jetzt = new Date()
  const diesen = liste.filter(e => e.monat === monatsKey(jetzt))
  const heuteSchon = liste.some(e => e.erstellt === tagesKey(jetzt))

  familie = familie || config.widgetFamily
  if (familie && familie.startsWith("accessory")) {
    return sperrbildschirmWidget(familie, diesen, heuteSchon, jetzt)
  }

  const w = new ListWidget()
  const g = new LinearGradient()
  g.colors = [new Color("#D6E1EC"), new Color("#A1B7CC")]
  g.locations = [0, 1]
  w.backgroundGradient = g
  w.setPadding(10, 10, 8, 10)

  const bild = w.addImage(await glasBild(diesen))
  bild.centerAlignImage()

  w.addSpacer(2)
  const t = w.addText(heuteSchon ? `${diesen.length} ♥ im ${monatFmt.string(jetzt).split(" ")[0]}` : "Wofür bist du dankbar?")
  t.font = Font.semiboldRoundedSystemFont(11)
  t.textColor = TEXTFARBE
  t.centerAlignText()
  t.minimumScaleFactor = 0.7

  // Antippen öffnet deine gesammelten Erinnerungen
  w.url = "scriptable:///run/" + encodeURIComponent(Script.name()) + "?ansehen=1"

  // Um Mitternacht neu laden, damit der Hinweis wieder erscheint
  const morgen = new Date()
  morgen.setHours(24, 0, 5, 0)
  w.refreshAfterDate = morgen
  return w
}

// ---------- Neue Erinnerung ----------

function verkleinern(img, max) {
  const s = img.size
  const f = Math.min(1, max / Math.max(s.width, s.height))
  if (f === 1) return img
  const dc = new DrawContext()
  dc.size = new Size(Math.round(s.width * f), Math.round(s.height * f))
  dc.drawImageInRect(img, new Rect(0, 0, dc.size.width, dc.size.height))
  return dc.getImage()
}

// Speichert einen Eintrag. fotoData ist optional (Data-Objekt, JPEG).
function eintragSpeichern(liste, text, fotoData) {
  const jetzt = new Date()
  const id = String(Date.now())
  const eintrag = {
    id,
    text,
    fuer: datumFmt.string(jetzt),
    erstellt: tagesKey(jetzt),
    monat: monatsKey(jetzt),
    farbe: Math.floor(Math.random() * FARBEN.length)
  }
  if (fotoData) {
    const name = id + ".jpg"
    fm.write(fm.joinPath(bilderDir, name), fotoData)
    eintrag.bild = name
  }
  liste.push(eintrag)
  speichern(liste)
  return liste.filter(e => e.monat === monatsKey(jetzt)).length
}

// Aufruf aus der Kurzbefehle-App (läuft im Hintergrund, ohne Scriptable zu öffnen)
function ausKurzbefehl(liste, param) {
  let text = ""
  let foto = null
  // neue Run-Script-Aktion liefert das Wörterbuch evtl. als JSON-Text
  if (typeof param === "string" && param.trim().startsWith("{")) {
    try { param = JSON.parse(param) } catch (e) {}
  }
  if (typeof param === "string") {
    text = param
  } else if (param && typeof param === "object") {
    text = String(param.text || "")
    const b64 = String(param.foto || "").replace(/\s/g, "")
    if (b64.length > 100) {
      try { foto = Data.fromBase64String(b64) } catch (e) { foto = null }
    }
  }
  text = text.trim()
  if (!text) return "Keine Erinnerung eingegeben – das Glas bleibt, wie es ist."
  const n = eintragSpeichern(liste, text, foto)
  return `Herz ins Glas gelegt 💗${foto ? " (mit Foto 📷)" : ""} Das ist dein ${n}. Herz in diesem Monat.`
}

async function neuerEintrag(liste) {
  const a = new Alert()
  a.title = "Wofür bist du dankbar? 🧡"
  a.addTextField("Eine kleine Erinnerung …")
  a.addAction("Mit Foto")
  a.addAction("Ohne Foto")
  a.addCancelAction("Abbrechen")
  const wahl = await a.presentAlert()
  if (wahl === -1) return

  const text = a.textFieldValue(0).trim()
  if (!text) return

  let fotoData = null
  if (wahl === 0) {
    try {
      fotoData = Data.fromJPEG(verkleinern(await Photos.fromLibrary(), 1200))
    } catch (e) {
      // Fotoauswahl abgebrochen – dann eben ohne Foto
    }
  }

  const n = eintragSpeichern(liste, text, fotoData)
  const ok = new Alert()
  ok.title = "Herz ins Glas gelegt 💗"
  ok.message = `Das ist dein ${n}. Herz in diesem Monat.`
  ok.addAction("Schön!")
  await ok.presentAlert()
}

// ---------- Erinnerungen ansehen ----------

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

async function ansehen(liste) {
  const nachMonat = {}
  for (const e of liste) (nachMonat[e.monat] = nachMonat[e.monat] || []).push(e)
  const monate = Object.keys(nachMonat).sort().reverse()

  let html = `<html><head><meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body{font-family:-apple-system,ui-rounded,sans-serif;background:#FFF3EA;color:#5A2600;margin:0;padding:16px}
    h2{margin:24px 0 8px;font-size:20px}
    .k{background:#fff;border-radius:16px;padding:12px 14px;margin:10px 0;box-shadow:0 2px 6px rgba(251,96,0,.12)}
    .d{font-size:12px;color:#C25A12;margin-bottom:4px}
    img{width:100%;border-radius:12px;margin-top:8px}
    .leer{text-align:center;margin-top:40vh;color:#C25A12}
  </style></head><body>`

  if (!monate.length) html += `<div class="leer">Noch keine Herzen im Glas 💗</div>`

  for (const m of monate) {
    const [j, mo] = m.split("-").map(Number)
    html += `<h2>${monatFmt.string(new Date(j, mo - 1, 1))} · ${nachMonat[m].length} ♥</h2>`
    for (const e of nachMonat[m].slice().reverse()) {
      let img = ""
      if (e.bild) {
        const p = fm.joinPath(bilderDir, e.bild)
        if (fm.fileExists(p)) {
          await fm.downloadFileFromiCloud(p)
          img = `<img src="data:image/jpeg;base64,${fm.read(p).toBase64String()}">`
        }
      }
      html += `<div class="k"><div class="d">${esc(e.fuer)}</div>${esc(e.text)}${img}</div>`
    }
  }
  html += "</body></html>"

  const wv = new WebView()
  await wv.loadHTML(html)
  await wv.present(true)
}

// ---------- Push-Erinnerungen ----------

async function pushEinrichten() {
  // alte Goose-Log-Mitteilungen entfernen, damit nichts doppelt kommt
  const alte = (await Notification.allPending())
    .map(n => n.identifier)
    .filter(id => id && id.startsWith("goose-log"))
  if (alte.length) await Notification.removePending(alte)

  for (const [h, m] of PUSH_ZEITEN) {
    const n = new Notification()
    n.identifier = `goose-log-${h}-${m}`
    n.title = PUSH_TITEL
    n.body = PUSH_TEXT
    n.sound = "default"
    n.openURL = "shortcuts://run-shortcut?name=" + encodeURIComponent(KURZBEFEHL)
    n.setDailyTrigger(h, m, true)
    await n.schedule()
  }
}

// ---------- Einträge verwalten (löschen) ----------

async function verwalten(liste) {
  const t = new UITable()
  t.showSeparators = true

  function aufbauen() {
    t.removeAllRows()
    const kopf = new UITableRow()
    kopf.isHeader = true
    kopf.height = 50
    kopf.addText(liste.length ? "Antippen zum Löschen" : "Noch keine Einträge")
    t.addRow(kopf)

    liste.slice().reverse().forEach(e => {
      const r = new UITableRow()
      r.height = 64
      r.dismissOnSelect = false
      r.addText(e.text, e.fuer + (e.bild ? "  · 📷" : ""))
      r.onSelect = async () => {
        const a = new Alert()
        a.title = "Eintrag löschen?"
        a.message = e.text
        a.addDestructiveAction("Löschen")
        a.addCancelAction("Abbrechen")
        if ((await a.presentAlert()) !== 0) return
        const i = liste.findIndex(x => x.id === e.id)
        if (i >= 0) liste.splice(i, 1)
        if (e.bild) {
          const p = fm.joinPath(bilderDir, e.bild)
          if (fm.fileExists(p)) fm.remove(p)
        }
        speichern(liste)
        aufbauen()
        t.reload()
      }
      t.addRow(r)
    })
  }

  aufbauen()
  await t.present()
}

// ---------- Start ----------

const liste = await laden()

const qp = args.queryParameters || {}

if (config.runsInWidget) {
  Script.setWidget(await widgetBauen(liste))
} else if (args.shortcutParameter) {
  Script.setShortcutOutput(ausKurzbefehl(liste, args.shortcutParameter))
  try { await pushEinrichten() } catch (e) {} // hält die Erinnerungen aktuell
} else if (qp.neu) {
  await neuerEintrag(liste)
} else if (qp.ansehen) {
  await ansehen(liste)
} else {
  const jetzt = new Date()
  const m = new Alert()
  m.title = "Goose Log 🧡"
  m.message = `${liste.filter(e => e.monat === monatsKey(jetzt)).length} Herzen im ${monatFmt.string(jetzt)}`
  m.addAction("Neue Erinnerung")
  m.addAction("Erinnerungen ansehen")
  m.addAction("Einträge verwalten")
  m.addAction("Widget-Vorschau")
  m.addAction("Push-Erinnerungen einrichten")
  m.addCancelAction("Schließen")
  const wahl = await m.presentAlert()
  if (wahl === 0) await neuerEintrag(liste)
  if (wahl === 1) await ansehen(liste)
  if (wahl === 2) await verwalten(liste)
  if (wahl === 4) {
    await pushEinrichten()
    const ok = new Alert()
    ok.title = "Erinnerungen eingerichtet 🪿"
    ok.message = "Du bekommst jetzt jeden Tag um 9:00 und 21:00 Uhr eine Mitteilung."
    ok.addAction("Super!")
    await ok.presentAlert()
  }
  if (wahl === 3) {
    const v = new Alert()
    v.title = "Welche Vorschau?"
    v.addAction("Homescreen")
    v.addAction("Sperrbildschirm rund")
    v.addAction("Sperrbildschirm breit")
    v.addCancelAction("Abbrechen")
    const art = await v.presentAlert()
    if (art === 0) await (await widgetBauen(liste, "small")).presentSmall()
    if (art === 1) await (await widgetBauen(liste, "accessoryCircular")).presentAccessoryCircular()
    if (art === 2) await (await widgetBauen(liste, "accessoryRectangular")).presentAccessoryRectangular()
  }
}

Script.complete()
