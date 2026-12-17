---
title: Erste Schritte
next: /de/was-du-brauchst.md
---

# Erste Schritte mit OpenAmber

Diese Seite ist der Schritt-für-Schritt-Plan von null bis zu einer funktionierenden Wärmepumpe mit OpenAmber. Folge den Schritten in dieser Reihenfolge. Weißt du noch nicht genau, was OpenAmber ist, lies zuerst [Was ist OpenAmber?](./was-ist-openamber.html).

## Schritt 1: Anschaffen

Wähle dein Board und besorge die Teile. Für die meisten ist das der **Waveshare ESP32-S3 Touch LCD 5 Zoll (1024x600)** mit einer 3D-gedruckten Halterung, sodass der Bildschirm an die Stelle des originalen Bildschirms kommt.

Siehe [Was du brauchst](./was-du-brauchst.html) für die Einkaufsliste, die Wahl zwischen den Boards und die optionalen Sensoren.

## Schritt 2: Installieren

1. [Firmware flashen](./installation/firmware-flashen.html): die OpenAmber-Firmware auf das Board bringen, am besten bevor du es einbaust.
2. [Hardware anschließen](./installation/hardware-anschliessen.html): die 24-V-Versorgung und die Modbus-Drähte vom originalen Controller auf das neue Board umsetzen.
3. [Erster Start und Netzwerk](./installation/erster-start.html): mit dem WLAN verbinden und optional Home Assistant einbinden.
4. [Grundprüfung](./installation/grundpruefung.html): prüfen, dass die Kommunikation mit der Wärmepumpe funktioniert und die Sensoren plausibel sind.

## Schritt 3: Grundeinstellungen

Stelle danach ein, was jede Anlage braucht:

1. [Heizen](./installation/heizen.html): Thermostat, Heizkurve und Start-/Stopp-Delta.
2. [Warmwasser](./installation/warmwasser.html): nur wenn du einen Warmwasserspeicher hast.
3. [Kühlen](./installation/kuehlen.html): optional.
4. [Energiemanagement](./installation/energiemanagement.html): optional, für SG Ready, EEBUS oder dynamische Tarife.

## Schritt 4: Nach einer Woche

Prüfe nach etwa einer Woche mit der [Checkliste nach der ersten Woche](./installation/pruefung-nach-erster-woche.html), ob Komfort, Anzahl der Starts und Warmwasser passen, und stelle nach, wo nötig.

## Weiterführend

- [Konfiguration](./konfiguration.html): alle Einstellungen pro Reiter auf dem Display, mit Standardwerten und Tipps.
- [Abtauen](./abtauen.html): wie das OpenAmber-Abtauen funktioniert und wann ein Feuchtesensor hilft.
- [Home-Assistant-Integration](./home-assistant.html): Beispiele für eine dynamische Heizkurve, Nachtabsenkung, Wärme puffern, Kühlen nach Taupunkt und dynamische Tarife.
- [Probleme & FAQ](./fehlerbehebung.html): Fehlercodes und häufige Probleme.
