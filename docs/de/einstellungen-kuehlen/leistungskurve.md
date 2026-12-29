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

## Feste Grenze

Mit der Kurve kann der Kompressor nicht schneller laufen als die feste Grenze (die orange Linie) je Außentemperatur:

| Außentemperatur | Feste Grenze |
| :-- | :-- |
| 0 bis 12 °C | 36 Hz |
| 12 bis 18 °C | 42 Hz |
| 18 bis 24 °C | 56 Hz |
| 24 bis 41 °C | 79 Hz |
| 41 bis 45 °C | 61 Hz |
| 45 bis 51 °C | 47 Hz |
| 51 bis 65 °C | 30 Hz |

Außerhalb dieses Bereichs läuft der Kompressor auf der niedrigsten Stufe. Um jeden Übergang liegt eine Toleranz von 1 bis 2 °C, damit die Grenze nicht hin und her springt.
