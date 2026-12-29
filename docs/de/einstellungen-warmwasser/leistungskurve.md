---
title: Leistungskurve
---

# Leistungskurve

Am Display: **Einstellungen › Warmwasser › Leistungskurve**

![Einstellungen › Warmwasser › Leistungskurve](/images/instellingen/de/dhw_vermogenscurve.jpg)

Bei niedrigen Außentemperaturen dauert das Aufheizen des Warmwassers länger. Mit der Leistungskurve für Warmwasser legst du je Außentemperatur die maximale Kompressorfrequenz fest: sanft und sparsam aufheizen, wenn es mild ist, mehr Leistung bei Frost. Sie funktioniert wie die [Leistungskurve für das Heizen](../einstellungen-heizen/leistungskurve.html): fünf Punkte, gerade Linien dazwischen, 1 °C Hysterese. Tippe auf einen Punkt, um ihn zu ändern.

Die Kurve ersetzt *Grundleistung*, *Winterleistung* und die *Winter-Temperaturschwelle*. Beim ersten Start nach dem Update übernimmt OpenAmber deine früheren Einstellungen: die Winterleistung bis einschließlich der Schwelle, die Grundleistung ab 1 °C über der Schwelle. Mit den Standardwerten sind das 72 Hz bis einschließlich 5 °C und 43 Hz ab 6 °C (das Bildschirmfoto).

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Außentemperatur** (Punkt 1 bis 5) | -25 bis 50 °C (Schritt 1) | -10 / 0 / 5 / 6 / 15 °C | `Vermogenscurve tapwater punt 1 buitentemperatuur` bis `punt 5` | Außentemperatur des Punkts. |
| **Max. Frequenz** (Punkt 1 bis 5) | 20 bis 90 Hz (Schritt 1) | 72 / 72 / 72 / 43 / 43 Hz | `Vermogenscurve tapwater punt 1 max frequentie` bis `punt 5` | Höchste Kompressorfrequenz bei dieser Außentemperatur. |

Der [Flüstermodus](../einstellungen-allgemein/fluestermodus.html) begrenzt das Warmwasser weiterhin zusätzlich. Auch für Warmwasser gilt die [feste Grenze](../einstellungen-heizen/leistungskurve.html#feste-grenze) je Außentemperatur (die orange Linie).
