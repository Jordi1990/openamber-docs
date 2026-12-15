---
title: Was du brauchst
---

# Was du brauchst

Diese Seite zeigt, was du vor dem Start anschaffen musst. Zuerst das Board, dann was du sonst brauchst, und zum Schluss die optionalen Erweiterungen.

## 1. Wähle dein Board

**Empfohlen: Waveshare ESP32-S3 Touch LCD 5 Zoll (1024x600)**. Dieses Board wird mit einer Halterung an der Stelle des originalen Bildschirms montiert, bekommt seine Versorgung aus denselben 24 V wie der alte Controller und hat RS485 an Bord.

| Board | Wann wählen | Firmware-Variante | Details | Eindruck |
| --- | --- | --- | --- | --- |
| Waveshare ESP32-S3 Touch LCD 5 Zoll (empfohlen) | Vollständiger Ersatz des originalen Bildschirms, mit Touchscreen. Nur die **1024x600**-Variante (ESP32-S3-Touch-LCD-5-1024X600) funktioniert; das ältere 800x480-Modell nicht. | `openamber-esp32s3` | [Waveshare 5 Zoll](../waveshare-5-inch.html) (Niederländisch) | <img src="/images/Bracket-Assembly-Front.jpeg" alt="Waveshare 5 Zoll Halterung vorne" width="180"> |
| Waveshare ESP32-P4 WIFI6 Touch LCD 7 Zoll | Größerer 7-Zoll-Touchscreen mit kabelgebundenem Ethernet (W5500). Für dieses Board gibt es noch keine Halterung und keine eigene Montageanleitung. | `openamber-esp32p4` | - | - |
| Amber Control Module (Electropaultje / leejoow) | Wenn du dieses Modul schon hast oder keinen Bildschirm willst und alles über Home Assistant machst. | `openamber-esp32` | [Amber Control Module](../leejoow.html) (Niederländisch) | <img src="/images/itho-module-install.png" alt="Amber Control Module Installation" width="180"> |

Mehr zu den Boards steht unter [Hardware](./hardware.html).

## 2. Was du sonst brauchst

Für den Waveshare 5 Zoll:

- **Halterung**: zwei 3D-gedruckte Teile. Die STL-Dateien liegen auf [GitHub](https://github.com/Jordi1990/openamber/tree/main/docs). Kannst du nicht selbst drucken, kannst du die Halterung bei [Laser & Layers](https://www.laserandlayers.nl/product/openamber-waveshare-bracket/) bestellen.
- **Die 4 originalen Bildschirmklemmen** der Amber (die nimmst du vom alten Bildschirm ab).
- Optional: 4x M2,5x10-mm-Schrauben.

Für jedes Board:

- Ein **USB-C-Kabel** und ein Computer mit Chrome oder Edge, um die Firmware beim ersten Mal zu flashen.
- Kleines Werkzeug (Schraubendreher), um das Regelmodul zu öffnen und die Drähte umzusetzen.

Ein Netzwerk (WLAN, oder Ethernet beim P4-Board) ist für die Regelung selbst nicht nötig, wohl aber für Updates, Home Assistant und die Uhrzeit.

## 3. Optional

| Erweiterung | Wofür | Mehr Informationen |
| :-- | :-- | :-- |
| **Home Assistant** | Verlauf, Diagramme und Automatisierungen. Für den Grundbetrieb nicht nötig, aber sehr empfohlen. | [Home-Assistant-Integration](../home-assistant.html) (Niederländisch) |
| **Bluetooth-Sensor außen** (Temperatur und Feuchte) | Gibt dem [OpenAmber-Abtauen](../defrost.html) die Außenluftfeuchte, damit es berechnen kann, wie viel Eis wächst. Funktioniert mit Sensoren, die ATC-, BTHome- oder SwitchBot-Nachrichten senden. Ein Außensensor, den du schon in Home Assistant hast, geht auch. Beides nur bei den Bildschirm-Boards, nicht beim Amber Control Module. | [Abtauen](../defrost.html#vochtigheidssensor-toevoegen) (Niederländisch) |
| **Bluetooth-Sensor innen** | Raumtemperatur für das interne Thermostat, wenn das Display nicht im Wohnzimmer hängt. Ein Sensor aus Home Assistant geht auch (nur bei den Bildschirm-Boards). | [Thermostat](../configuratie-thermostaat.html) (Niederländisch) |
| **Durchflusssensor** | Genauer Durchfluss, thermische Leistung und COP. Ohne Durchflusssensor kann die Durchflusskalibrierung eine Pumpenkurve erstellen. | [Durchflussquelle](../configuratie-algemeen.html#debietbron-kiezen) (Niederländisch) |
| **Energiemanagementsystem** (EEBUS) | Zum Beispiel evcc die Wärmepumpe bei Solarüberschuss Wärme puffern lassen oder sie drosseln. | [Energiemanagement](../configuratie-smartgrid.html) (Niederländisch) |

## Nächster Schritt

Alles da? Weiter mit der [Installation](../installatie.html) (Niederländisch).
