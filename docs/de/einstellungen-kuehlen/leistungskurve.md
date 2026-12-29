---
title: Leistungskurve
---

# Leistungskurve

Am Display: **Einstellungen › Kühlen › Leistungskurve**

![Einstellungen › Kühlen › Leistungskurve](/images/instellingen/de/cooling_vermogenscurve.jpg)

Die Leistungskurve für das Kühlen begrenzt den Kompressor je Außentemperatur, zum Beispiel sanft kühlen bei 22 °C und mehr Leistung bei einer Hitzewelle. Sie funktioniert wie die [Leistungskurve für das Heizen](../einstellungen-heizen/leistungskurve.html): fünf Punkte, gerade Linien dazwischen, 1 °C Hysterese. Tippe auf einen Punkt, um ihn zu ändern.

Die Kurve ersetzt die frühere Einstellung *Kühlleistung*; beim ersten Start nach dem Update erhält die Kurve die Frequenz deiner früheren Wahl.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Außentemperatur** (Punkt 1 bis 5) | -25 bis 50 °C (Schritt 1) | 20 / 25 / 30 / 35 / 40 °C | `Vermogenscurve koelen punt 1 buitentemperatuur` bis `punt 5` | Außentemperatur des Punkts. |
| **Max. Frequenz** (Punkt 1 bis 5) | 20 bis 82 Hz (Schritt 1) | 55 Hz | `Vermogenscurve koelen punt 1 max frequentie` bis `punt 5` | Höchste Kompressorfrequenz bei dieser Außentemperatur. |

Das Kühlen verwendet die Kühltabelle der Außeneinheit: 20, 26, 30, 36, 43, 48, 55, 69, 74 und 82 Hz. Der Standard von 55 Hz entspricht der früheren Stufe *Maximal* für das Kühlen (Stufe 7). Eine zu hohe Grenze kann schnell unter den Taupunkt kühlen und kurze Zyklen verursachen; eine zu niedrige Grenze kühlt langsam.
