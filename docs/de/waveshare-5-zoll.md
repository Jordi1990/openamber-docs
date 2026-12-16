---
title: Waveshare ESP32-S3 Touch LCD 5''
---

# Waveshare ESP32-S3 Touch LCD 5'': Installation und Mods

Diese Anleitung beschreibt Anschluss, mechanische Montage und Erweiterungen für den Waveshare ESP32-S3 Touch LCD 5'' im Regelmodul der Itho Daalderop Amber.

## Überblick

- Produktseite: [Waveshare ESP32-S3 Touch LCD 5'' 1024X600 Wiki](https://www.waveshare.com/wiki/ESP32-S3-Touch-LCD-5-1024X600)
- Einsatz: empfohlene Lösung mit integriertem Touchscreen
- Firmware-Variante: `openamber-esp32s3`

::: warning Nur die 1024x600-Variante
Die Firmware nutzt das MIPI-RGB-Panelmodell `WAVESHARE-5-1024X600` und funktioniert nur auf dem ESP32-S3-Touch-LCD-5 mit **1024x600**-Bildschirm (Produktseite oben). Das ältere ESP32-S3-Touch-LCD-5-Modell mit 800x480-Panel wird nicht unterstützt.
:::

## Was du brauchst

- Waveshare ESP32-S3 Touch LCD 5'' 1024X600
- 3D-gedruckte Halterungsteile:
  - [OpenAmber Screen Bracket Part 1 v2.0 (STL)](https://github.com/Jordi1990/openamber/blob/main/docs/OpenAmber_Screen_Bracket_Part1-v2.0.stl)
  - [OpenAmber Screen Bracket Part 2 v2.0 (STL)](https://github.com/Jordi1990/openamber/blob/main/docs/OpenAmber_Screen_Bracket_Part2-v2.0.stl)
- 4x originale Amber-Displayklemmen (Tighteners)
- Optional: 4x Schrauben M2,5x10 mm
- Optional: Durchflusssensor (z. B. YF-DN50-S) und ein Widerstand von 4,7 kΩ, siehe [Durchflusssensor anschließen](#durchflusssensor-anschliessen-optional)

Tipp: Die STL-Modelle sind für den Druck ohne Stützen ausgelegt und für 0,2 mm Schichthöhe optimiert. Kannst du nicht selbst drucken, kannst du die Halterung bei [Laser & Layers](https://www.laserandlayers.nl/product/openamber-waveshare-bracket/) bestellen.

## Eindruck

<img src="/images/Bracket-Assembly-Front.jpeg" alt="Waveshare 5 Zoll im Regelmodul montiert" width="520">

## Waveshare anschließen (RS485 und Versorgung)

Das Waveshare-Modul ersetzt den Original-Bildschirm und übernimmt die Leitungen, die dort angeschlossen waren: die 24-V-Versorgung und die Modbus-Leitung (RS485) aus der Inneneinheit. Alles wird an der grünen 16-poligen Schraubklemme an der Unterseite der Platine angeschlossen. Optional kannst du an derselben Klemme einen Durchflusssensor anschließen.

::: warning Zuerst spannungsfrei schalten
Schalte die Wärmepumpe spannungsfrei, bevor du Leitungen abklemmst oder anschließt.
:::

### Verdrahtung im Überblick

Die Zeichnung unten zeigt die Platine von vorne. Du siehst die Leitungen aus der Inneneinheit (unten links), den Durchflusssensor (unten rechts) und den Backlight-Mod (violette Leitung).

![Verdrahtung Waveshare ESP32-S3 Touch LCD 5'' mit Versorgung, Modbus und Durchflusssensor YF-DN50-S](/images/Waveshare-bedrading-voeding-modbus-flowsensor.svg)

### Belegung der Schraubklemme

Pin 1 ist die linke Klemme (`VIN`), wenn du von vorne auf die Platine schaust. Prüfe auch den Aufdruck auf der Platine über der Klemme.

![Belegung der Schraubklemme Waveshare ESP32-S3 Touch LCD 5''](/images/Waveshare-pinbezetting-schroefklem.svg)

| Pin | Aufdruck | Anschließen an | Nötig für |
| --- | --- | --- | --- |
| 1 | `VIN` | +24 V aus der Inneneinheit | Versorgung (Pflicht) |
| 2 | `GND` | GND aus der Inneneinheit | Versorgung (Pflicht) |
| 7 | `CAN_L` | Daten vom Durchflusssensor + 4,7 kΩ nach `DI_COM` | Durchflusssensor (optional) |
| 8 | `CAN_H` | Leitung vom PWM-Lötpunkt | [Backlight-Mod](#optional-backlight-mod-uber-den-pwm-lotpunkt) (optional) |
| 9 | `485_B` | Modbus B aus der Inneneinheit | Kommunikation (Pflicht) |
| 10 | `485_A` | Modbus A aus der Inneneinheit | Kommunikation (Pflicht) |
| 13 | `DI_COM` | 5 V des Durchflusssensors + 4,7 kΩ nach `CAN_L` | Durchflusssensor (optional) |
| 14 | `GND` | GND des Durchflusssensors | Durchflusssensor (optional) |

Die übrigen Klemmen (`VOUT`, `GND` an Pin 4, `SDA`, `SCL`, `DO0`, `DO1`, `DI0`, `DI1`) bleiben frei.

### Versorgung und Modbus (Pflicht)

Die Inneneinheit hat zwei Klemmleisten: eine für die Versorgung (`+24V`, `GND`, `FG`) und eine für Modbus RS485 (`B`, `A`). Hier war vorher der Original-Bildschirm angeschlossen.

1. **Versorgung:** Schließe `+24V` an `VIN` (Pin 1) und `GND` an `GND` (Pin 2) an. Der Waveshare läuft direkt mit 24 V DC; du brauchst also kein separates Netzteil oder keinen Wandler. Prüfe die Polarität sorgfältig, bevor du einschaltest.
2. **Modbus:** Schließe `A` an `485_A` (Pin 10) und `B` an `485_B` (Pin 9) an. Vertauschst du A und B, geht nichts kaputt, aber es kommt keine Kommunikation zustande.
3. **FG-Leitung (gelb):** wird nicht benutzt. Isoliere das Ende, etwa mit einem Stück Schrumpfschlauch oder einer Aderendhülse mit Kappe, damit es nirgends Kontakt bekommt.

Die GND der Versorgung ist auch die Referenz für die RS485-Leitung. Eine separate Masseleitung für Modbus ist nicht nötig.

### Durchflusssensor anschließen (optional)

Mit einem Durchflusssensor misst OpenAmber den Durchfluss. Daraus berechnet es auch die abgegebene Wärmeleistung und den aktuellen COP. In der Zeichnung wird ein YF-DN50-S verwendet, ein Hall-Sensor mit drei Leitungen: rot (5 V), schwarz (GND) und gelb (Daten/Impuls).

| Leitung Durchflusssensor | Klemme | Pin |
| --- | --- | --- |
| Rot (5 V) | `DI_COM` | 13 |
| Schwarz (GND) | `GND` | 14 |
| Gelb (Daten) | `CAN_L` | 7 |

Setze außerdem einen **Widerstand von 4,7 kΩ zwischen `CAN_L` (Pin 7) und `DI_COM` (Pin 13)**. Die Beinchen des Widerstands klemmst du zusammen mit den Sensorleitungen in dieselben Klemmen. Es muss also nichts gelötet werden.

**Warum dieser Widerstand?** Die Datenleitung eines Hall-Durchflusssensors gibt selbst keine Spannung aus. Der Sensor zieht die Leitung bei jedem Impuls nur auf GND (Open Collector). Ohne Pull-up-Widerstand „schwebt“ die Leitung zwischen den Impulsen, und der Eingang zählt keine zuverlässigen Impulse. Die 4,7 kΩ ziehen die Leitung auf 5 V zurück, sobald der Sensor loslässt. So entsteht ein sauberes Rechtecksignal: ein Impuls pro Wassermenge, die durch den Sensor fließt.

Stelle nach dem Anschließen in den Einstellungen die **Durchflussquelle** auf `Externer Durchflusssensor (GPIO)` (in der stabilen Version 0.9.3: schalte *Flow sensor aanwezig* ein). Stelle dort auch unter **Kalibrierung externer Durchflusssensor** (in 0.9.3: *Flow sensor kalibratie*) die richtige Anzahl Impulse pro Liter ein. Der Standardwert von 476 p/l gehört zu einem anderen Sensortyp. Für den YF-DN50-S aus der Zeichnung sind es **12 Impulse pro Liter**. Die Werte der anderen YF-Sensoren stehen in der Tabelle [Impulse pro Liter von YF-Durchflusssensoren](./einstellungen-allgemein/optionen.html#impulse-pro-liter-von-yf-durchflusssensoren).

### Backlight-Leitung (optional)

Die violette Leitung in der Zeichnung ist der Backlight-Mod: eine Leitung vom PWM-Lötpunkt zur Rückseite der `CAN_H`-Klemme (Pin 8). Damit kann die Firmware die Hintergrundbeleuchtung wirklich ausschalten. Die Schritte stehen unten bei [Backlight-Mod über den PWM-Lötpunkt](#optional-backlight-mod-uber-den-pwm-lotpunkt).

### Testen

Starte und prüfe in den Logs, ob die Modbus-Kommunikation funktioniert, bevor du das Modul endgültig schließt. Hast du einen Durchflusssensor angeschlossen, prüfe, ob der Durchfluss steigt, sobald die Umwälzpumpe läuft. Verlege die Leitungen so, dass sie nicht an den Lüfter oder andere bewegliche Teile kommen.

## Bildschirm einbauen

Hier folgt die mechanische Montage des Waveshare ESP32-S3 Touch LCD 5'' im Regelmodul der Amber.

### Schritt 1: Hintere Halterung montieren

Entferne zuerst die Schutzfolie vom 3M-Klebeband auf dem Waveshare-Modul. Setze dann Halterungsteil 2 auf die Rückseite des Bildschirms und richte die Aussparung am Klemmenstecker aus.

![Schritt 1 Montage](/images/Bracket-Assembly-Step1.jpeg)

### Schritt 2: Vorderes Halterungsteil einsetzen

Richte Halterungsteil 1 von hinten an Bildschirm und hinterer Halterung aus. Achte auf die Aussparungen für USB-Port und Schalter. Schiebe Teil 1 über die hintere Halterung und drücke es auf das freigelegte 3M-Klebeband.

Das Glas des Waveshare-Bildschirms muss sauber in diesem Teil sitzen. Passt das nicht gut, hält die Halterung auch schlechter. Dieser Schritt sichert die hintere Halterung mechanisch.

![Schritt 2 Montage](/images/Bracket-Assembly-Step2.jpeg)

### Schritt 3: Im Regelmodul einsetzen

Montiere das Waveshare-Modul mit Halterung im Regelmodul der Amber. Befestige das Modul mit den originalen Displayklemmen. Nicht zu fest anziehen, die Halterung ist 3D-gedruckt.

Optional kannst du 4 Schrauben für zusätzliche Sicherheit hinzufügen, falls das 3M-Klebeband nach langer Zeit schlechter hält.

![Schritt 3 Montage](/images/Bracket-Assembly-Step3.jpeg)

### Endergebnis

![Endergebnis Halterung](/images/Bracket-Assembly-Front.jpeg)

## Checkliste Verkabelung

- +24 V an `VIN` (Pin 1) und GND an `GND` (Pin 2), Polarität geprüft
- Modbus A an `485_A` (Pin 10) und B an `485_B` (Pin 9), nicht vertauscht
- Gelbe FG-Leitung isoliert
- Durchflusssensor (optional): 4,7 kΩ zwischen `CAN_L` und `DI_COM`, Impulse pro Liter eingestellt
- Halterungsteile sitzen fest am Modul
- Bildschirm und Verkabelung sind mechanisch gesichert
- Kommunikation nach dem Start getestet

## Mods

### Optional: Backlight-Mod über den PWM-Lötpunkt

Ohne Änderung kann die Firmware die Hintergrundbeleuchtung des Bildschirms nicht richtig ausschalten. Mit diesem Mod geht die Hintergrundbeleuchtung wirklich aus, wenn der Bildschirm ausgeht.

So führst du den Mod aus (die violette Leitung in der [Verdrahtungszeichnung](#verdrahtung-im-uberblick)):

1. Suche auf der Platine den Aufdruck **PWM GND**, knapp über der linken Seite des weißen 40-poligen Bildschirmsteckers. Der runde Lötpunkt links ist PWM. Der Punkt rechts daneben ist GND, den brauchst du nicht.
2. Löte eine dünne Leitung an den PWM-Lötpunkt.
3. Führe die Leitung zur Schraubklemme und löte das andere Ende an die Rückseite der `CAN_H`-Klemme (Pin 8). Vorne an dieser Klemme kommt sonst nichts an.
4. Lege die Leitung flach und fixiere sie bei Bedarf mit einem Tropfen Kleber oder einem Stück Kaptonband, damit sie beim Montieren der Halterung nicht abreißt.

Das wird von der Firmware ab Version 0.1.2 unterstützt. Ohne den Mod funktioniert der Rest von OpenAmber ganz normal.

![Backlight-PWM-Mod](/images/Backlight-solder-mod-PWM.jpeg)
